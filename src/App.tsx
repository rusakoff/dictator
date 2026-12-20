import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { ChatComposer, type AudioClip } from "@/components/chat-composer"
import type { Attempt, Turn } from "@/components/chat-turn"
import { trackAnalytics } from "@/lib/analytics"
import { audioDuration, audioDurationError, audioFileError, MAX_BYTES } from "@/lib/audio"
import { t } from "@/lib/i18n"
import type { SpeechLanguage } from "@/lib/languages"
import type { ModelId } from "@/lib/models"
import { chatFor, persistRecords, readRecords, summarizeChats, type VoiceRecord } from "@/lib/records"
import { TranscriptionClient } from "@/lib/transcription-client"
import { useRecorder, type RecorderError } from "@/lib/use-recorder"

type Props = { home?: { site: HTMLElement; composerSlot: HTMLElement } }
type StudioComponent = (typeof import("@/components/studio-chat"))["default"]

function failureReason(message: string) {
  if (message === t.errors.fileTooLong) return "file_too_long"
  if (message === t.errors.fileTooLarge) return "file_too_large"
  if (message === t.errors.openAudio || message === t.errors.couldNotOpenAudio) return "file_open"
  if (message === t.errors.noSpeech) return "no_speech"
  if (message === t.errors.unavailable) return "browser_unsupported"
  if (message === t.errors.engineBusy) return "engine_busy"
  if (message === t.errors.workerModelLoad) return "model_load"
  if (message === t.errors.workerTranscribe || message === t.errors.workerTranscribeAuto) return "processing"
  return "other"
}

export default function App({ home }: Props) {
  const [records, setRecords] = useState(readRecords)
  const [chatId, setChatId] = useState(() => (!home && summarizeChats(records)[0]?.id) || crypto.randomUUID())
  const [chatOpen, setChatOpen] = useState(!home)
  const [model, setModel] = useState<ModelId>("tiny")
  const [language, setLanguage] = useState<SpeechLanguage>("auto")
  const [attachments, setAttachments] = useState<Record<string, AudioClip & { date: number }>>({})
  const [attempts, setAttempts] = useState<Attempt[]>([])
  const [replay, setReplay] = useState<Record<string, Blob>>({})
  const [error, setError] = useState<RecorderError>("")
  const [loadedModel, setLoadedModel] = useState<ModelId>()
  const [preload, setPreload] = useState<{ model: ModelId; progress?: number }>()
  const [preloadError, setPreloadError] = useState<{ model: ModelId; message: string }>()
  const [sampleLoading, setSampleLoading] = useState(false)
  const [arming, setArming] = useState(false)
  const [StudioChat, setStudioChat] = useState<StudioComponent | null>(null)
  const [studioFailed, setStudioFailed] = useState(false)
  const [client] = useState(() => new TranscriptionClient(setLoadedModel))
  const pending = useRef<Attempt | null>(null)
  const preloadTask = useRef<Promise<void> | null>(null)
  const launch = useRef<{ bounds?: DOMRect; restoreFocus: boolean } | null>(null)
  const lastSaved = useRef(records)
  const probe = useRef(0)
  const studioRef = useRef<StudioComponent | null>(null)
  const studioTask = useRef<Promise<boolean> | null>(null)

  const busy = attempts.some((attempt) => attempt.status !== "failed")
  const recorder = useRecorder((blob, seconds) => {
    void submit({ blob, seconds, name: t.app.voiceRecordingName })
  }, setError)
  const navigationDisabled = recorder.recording || recorder.requesting || arming
  const attachment = attachments[chatId]
  const allTurns: Turn[] = [...records, ...attempts]
  const draftChats = Object.entries(attachments).map(([id, clip]) => ({ chatId: id, date: clip.date, title: clip.name }))
  const chats = summarizeChats([...allTurns, ...draftChats])
  const turns = allTurns.filter((turn) => chatFor(turn) === chatId).sort((a, b) => a.date - b.date)

  useEffect(() => {
    if (lastSaved.current === records) return
    try {
      persistRecords(records)
      lastSaved.current = records
    }
    catch { setError(t.errors.saveChats) }
  }, [records])

  useEffect(() => () => {
    probe.current += 1
    pending.current = null
    preloadTask.current = null
    client.close()
  }, [client])

  const ensureStudio = useCallback(() => {
    if (studioRef.current) return Promise.resolve(true)
    setStudioFailed(false)
    if (!studioTask.current) {
      studioTask.current = import("@/components/studio-chat")
        .then((module) => {
          studioRef.current = module.default
          setStudioChat(() => module.default)
          return true
        })
        .catch(() => {
          launch.current = null
          setStudioFailed(true)
          return false
        })
        .finally(() => { studioTask.current = null })
    }
    return studioTask.current
  }, [])

  useLayoutEffect(() => {
    if (!home || !chatOpen) return
    home.site.hidden = true
    window.scrollTo({ top: 0, behavior: "instant" })
    return () => { home.site.hidden = false }
  }, [chatOpen, home])

  useEffect(() => {
    if (!home || chatOpen) return
    const prefetch = () => { void ensureStudio() }
    const slot = home.composerSlot
    slot.addEventListener("pointerenter", prefetch, { once: true })
    slot.addEventListener("focusin", prefetch, { once: true })
    return () => {
      slot.removeEventListener("pointerenter", prefetch)
      slot.removeEventListener("focusin", prefetch)
    }
  }, [chatOpen, ensureStudio, home])

  useEffect(() => {
    if ((!home || chatOpen) && !StudioChat) void ensureStudio()
  }, [chatOpen, ensureStudio, home, StudioChat])

  function enterChat(restoreFocus = home ? home.composerSlot.contains(document.activeElement) : false) {
    if (!home || chatOpen) return
    launch.current = {
      bounds: home.composerSlot.querySelector(".chat-composer")?.getBoundingClientRect(),
      restoreFocus,
    }
    void ensureStudio()
    setChatOpen(true)
  }

  function updateAttempt(changes: Partial<Attempt>) {
    if (!pending.current) return
    const updated = { ...pending.current, ...changes }
    pending.current = updated
    setAttempts((items) => items.map((item) => item.id === updated.id ? updated : item))
  }

  function failAttempt(message: string) {
    const job = pending.current
    updateAttempt({ status: "failed", error: message })
    pending.current = null
    trackAnalytics("transcription_failed", { reason: failureReason(message), model: job?.model ?? "unknown" })
  }

  async function preloadModel() {
    if (preloadTask.current || pending.current || navigationDisabled || loadedModel === model) return

    setPreloadError(undefined)
    setPreload({ model })
    const task = client.preload(model, (progress) => setPreload({ model, progress }))
    preloadTask.current = task

    try {
      await task
    } catch (failure) {
      if (preloadTask.current === task) {
        const message = failure instanceof Error ? failure.message : t.errors.modelStart
        setPreloadError({ model, message })
      }
    } finally {
      if (preloadTask.current === task) {
        preloadTask.current = null
        setPreload(undefined)
      }
    }
  }

  async function startRecording() {
    if (pending.current || sampleLoading || arming || recorder.recording || recorder.requesting) return
    const restoreFocus = home ? home.composerSlot.contains(document.activeElement) : false
    probe.current += 1
    setError("")
    setArming(true)
    const ready = await ensureStudio()
    setArming(false)
    if (!ready) {
      setError(t.app.workspaceLoadError)
      return
    }
    enterChat(restoreFocus)
    const started = await recorder.start()
    if (started) trackAnalytics("recording_started")
  }

  async function submit(clip: AudioClip, options: { retry?: Attempt; model?: ModelId; language?: SpeechLanguage } = {}) {
    if (pending.current) return
    const { retry, model: jobModel = model, language: jobLanguage = language } = options
    const job: Attempt = {
      id: retry?.id ?? crypto.randomUUID(),
      chatId: retry?.chatId ?? chatId,
      date: retry?.date ?? Date.now(),
      title: clip.name,
      clip,
      model: jobModel,
      status: "preparing",
    }
    setError("")
    pending.current = job
    setAttempts((items) => retry ? items.map((item) => item.id === retry.id ? job : item) : [...items, job])
    trackAnalytics("transcription_started", { model: jobModel })
    try {
      // Recording and attachments can proceed during preload, but the worker runs one request at a time.
      if (preloadTask.current) {
        await preloadTask.current.catch(() => undefined)
        if (pending.current?.id !== job.id) return
      }
      setPreloadError(undefined)
      const result = await client.transcribe(clip.blob, { language: jobLanguage, model: jobModel }, (update) => {
        if (pending.current?.id !== job.id) return
        updateAttempt({
          status: update.phase,
          progress: update.progress,
          clip: { ...clip, seconds: clip.seconds ?? update.seconds },
        })
      })
      if (pending.current?.id !== job.id) return
      const { id, title, date, chatId: jobChat } = job
      const record = { id, title, date, chatId: jobChat, model: jobModel, ...result, seconds: clip.seconds ?? result.seconds }
      pending.current = null
      setReplay((items) => retainAudio(items, id, clip.blob))
      setRecords((items) => [record, ...items])
      setAttempts((items) => items.filter((item) => item.id !== id))
      trackAnalytics("transcription_completed", { model: jobModel })
    } catch (failure) {
      if (pending.current?.id !== job.id) return
      failAttempt(failure instanceof Error && failure.name === "Error" ? failure.message : t.errors.couldNotOpenAudio)
    }
  }

  async function attach(file: File) {
    if (pending.current || navigationDisabled || sampleLoading) return
    const token = ++probe.current
    const error = audioFileError(file)
    if (error) {
      setError(error)
      return
    }
    setError("")
    const seconds = await audioDuration(file)
    if (token !== probe.current || pending.current) return
    const durationError = audioDurationError(seconds)
    if (durationError) {
      setError(durationError)
      return
    }
    setAttachments((items) => ({
      ...items,
      [chatId]: { name: file.name, blob: file, date: Date.now(), ...(seconds !== undefined ? { seconds } : {}) },
    }))
    trackAnalytics("audio_file_added")
  }

  function clearAttachment() {
    probe.current += 1
    setAttachments((items) => {
      const next = { ...items }
      delete next[chatId]
      return next
    })
  }

  async function useSample() {
    if (sampleLoading || pending.current || navigationDisabled || attachment) return
    const restoreFocus = home ? home.composerSlot.contains(document.activeElement) : false
    probe.current += 1
    setSampleLoading(true)
    setError("")
    trackAnalytics("sample_clicked")
    try {
      const response = await fetch("/sample-note.wav")
      if (!response.ok) throw new Error("sample")
      const blob = await response.blob()
      enterChat(restoreFocus)
      setSampleLoading(false)
      void submit({ blob, name: t.app.sampleName })
    } catch {
      setSampleLoading(false)
      setError(t.errors.sampleLoad)
    }
  }

  function openChat(id: string) {
    probe.current += 1
    setChatId(id)
    setError("")
  }

  function deleteRecord(id: string) {
    setRecords((items) => items.filter((item) => item.id !== id))
    setReplay((items) => {
      const next = { ...items }
      delete next[id]
      return next
    })
  }

  const composer = (
    <ChatComposer model={model}
      onModel={(next) => {
        setModel(next)
        if (next !== model) trackAnalytics("model_selected", { model: next })
      }}
      language={language} onLanguage={setLanguage}
      attachment={attachment} onFile={(file) => void attach(file)} onClear={clearAttachment}
      modelReady={loadedModel === model} preload={preload}
      onPreload={() => { trackAnalytics("preload_clicked", { model }); void preloadModel() }}
      preloadError={preloadError?.model === model && loadedModel !== model ? preloadError.message : undefined}
      onSample={() => void useSample()} sampleLoading={sampleLoading}
      onRecord={() => {
        if (recorder.recording) recorder.stop()
        else void startRecording()
      }}
      onSend={() => {
        if (!attachment || pending.current || sampleLoading || arming) return
        enterChat()
        clearAttachment()
        void submit(attachment)
      }}
      recording={recorder.recording} requesting={recorder.requesting || arming} elapsed={recorder.elapsed} level={recorder.level} busy={busy} error={error} />
  )

  if (!chatOpen && home) return createPortal(composer, home.composerSlot)

  if (!StudioChat) {
    return (
      <div className="studio-loading" role="status">
        {studioFailed ? (
          <div className="studio-loading-error">
            <p role="alert">{t.app.workspaceLoadError}</p>
            <button type="button" className="studio-retry" onClick={() => { void ensureStudio() }}>{t.app.retry}</button>
          </div>
        ) : <span>{t.app.loadingWorkspace}</span>}
      </div>
    )
  }

  return (
    <StudioChat chats={chats} chatId={chatId} turns={turns} replay={replay} busy={busy}
      navigationDisabled={navigationDisabled} composer={composer} launch={launch}
      onNewChat={() => openChat(crypto.randomUUID())} onOpenChat={openChat}
      onCompare={(clip, target) => void submit(clip, { model: target, language: "auto" })}
      onRetry={(attempt) => void submit(attempt.clip, { retry: attempt })}
      onDismiss={(id) => setAttempts((items) => items.filter((item) => item.id !== id))}
      onEdit={(id, text) => setRecords((items) => items.map((item) => item.id === id ? { ...item, text } : item))}
      onDelete={deleteRecord} onNotice={setError} />
  )
}

function retainAudio(previous: Record<string, Blob>, id: string, audio: Blob) {
  let remaining = MAX_BYTES - audio.size
  const kept = new Set([audio])
  const entries = Object.entries(previous).reverse().filter(([, blob]) => {
    if (kept.has(blob)) return true
    if (blob.size > remaining) return false
    kept.add(blob)
    remaining -= blob.size
    return true
  })
  return Object.fromEntries([...entries.reverse(), [id, audio]])
}
