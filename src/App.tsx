import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Button, Modal } from "@heroui/react"
import { AudioLines, Cpu, LockKeyhole, Mic } from "lucide-react"
import { ChatComposer, type AudioClip } from "@/components/chat-composer"
import { ChatTurn, type Attempt, type Turn } from "@/components/chat-turn"
import { DeskShell } from "@/components/desk-shell"
import { trackAnalytics } from "@/lib/analytics"
import { audioFileError, MAX_BYTES } from "@/lib/audio"
import type { SpeechLanguage } from "@/lib/languages"
import type { ModelId } from "@/lib/models"
import { chatFor, persistRecords, readRecords, summarizeChats, type VoiceRecord } from "@/lib/records"
import { TranscriptionClient } from "@/lib/transcription-client"
import { useRecorder, type RecorderError } from "@/lib/use-recorder"

type Props = { home?: { site: HTMLElement; composerSlot: HTMLElement } }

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
  const [helpOpen, setHelpOpen] = useState(false)
  const [toDelete, setToDelete] = useState<VoiceRecord | null>(null)
  const [client] = useState(() => new TranscriptionClient(setLoadedModel))
  const pending = useRef<Attempt | null>(null)
  const preloadTask = useRef<Promise<void> | null>(null)
  const stream = useRef<HTMLDivElement>(null)
  const launch = useRef<{ bounds?: DOMRect; restoreFocus: boolean } | null>(null)
  const lastSaved = useRef(records)

  const busy = attempts.some((attempt) => attempt.status !== "failed")
  const recorder = useRecorder((blob, seconds) => {
    void submit({ blob, seconds, name: "Voice recording" })
  }, setError)
  const navigationDisabled = recorder.recording || recorder.requesting
  const attachment = attachments[chatId]
  const allTurns: Turn[] = [...records, ...attempts]
  const draftChats = Object.entries(attachments).map(([id, clip]) => ({ chatId: id, date: clip.date, title: clip.name }))
  const chats = summarizeChats([...allTurns, ...draftChats])
  const turns = allTurns.filter((turn) => chatFor(turn) === chatId).sort((a, b) => a.date - b.date)
  const lastTurn = turns.at(-1)
  const lastStatus = lastTurn && "status" in lastTurn ? lastTurn.status : "done"
  const previousView = useRef<{ id: string; last?: string } | null>(null)

  useEffect(() => {
    if (lastSaved.current === records) return
    try {
      persistRecords(records)
      lastSaved.current = records
    }
    catch { setError("Your browser couldn't save your chats. Download any transcripts you want to keep.") }
  }, [records])

  useEffect(() => () => {
    pending.current = null
    preloadTask.current = null
    client.close()
  }, [client])

  useLayoutEffect(() => {
    if (!home || !chatOpen) return
    home.site.hidden = true
    window.scrollTo({ top: 0, behavior: "instant" })
    const composer = document.querySelector<HTMLElement>(".chat-surface .chat-composer")
    const transition = launch.current
    launch.current = null
    let animation: Animation | undefined
    if (transition?.bounds && composer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const target = composer.getBoundingClientRect()
      const dx = transition.bounds.left - target.left
      const dy = transition.bounds.top - target.top
      animation = composer.animate?.(
        [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0, 0)" }],
        { duration: 230, easing: "cubic-bezier(.2,.8,.2,1)" },
      )
    }
    if (transition?.restoreFocus) {
      const action = composer?.querySelector<HTMLButtonElement>(".send-button")
      const target = action && !action.disabled ? action : stream.current
      target?.focus({ preventScroll: true })
    }
    return () => {
      animation?.cancel()
      home.site.hidden = false
    }
  }, [chatOpen, home])

  useLayoutEffect(() => {
    const pane = stream.current
    if (!pane) return
    const changed = previousView.current?.id !== chatId || previousView.current?.last !== lastTurn?.id
    const nearEnd = pane.scrollHeight - pane.scrollTop - pane.clientHeight < 120
    if (changed || nearEnd) pane.scrollTop = pane.scrollHeight
    previousView.current = { id: chatId, last: lastTurn?.id }
  }, [chatOpen, chatId, lastTurn?.id, lastStatus])

  function enterChat() {
    if (!home || chatOpen) return
    launch.current = {
      bounds: home.composerSlot.querySelector(".chat-composer")?.getBoundingClientRect(),
      restoreFocus: home.composerSlot.contains(document.activeElement),
    }
    setChatOpen(true)
  }

  function updateAttempt(changes: Partial<Attempt>) {
    if (!pending.current) return
    const updated = { ...pending.current, ...changes }
    pending.current = updated
    setAttempts((items) => items.map((item) => item.id === updated.id ? updated : item))
  }

  function failAttempt(message: string) {
    updateAttempt({ status: "failed", error: message })
    pending.current = null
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
        const message = failure instanceof Error ? failure.message : "Couldn't load the model. Try again."
        setPreloadError({ model, message })
      }
    } finally {
      if (preloadTask.current === task) {
        preloadTask.current = null
        setPreload(undefined)
      }
    }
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
    trackAnalytics("transcription_started")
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
      trackAnalytics("transcription_completed")
    } catch (failure) {
      if (pending.current?.id !== job.id) return
      failAttempt(failure instanceof Error && failure.name === "Error" ? failure.message : "Couldn't open this audio file.")
    }
  }

  function attach(file: File) {
    if (pending.current || navigationDisabled) return
    const error = audioFileError(file)
    if (error) {
      setError(error)
      return
    }
    setError("")
    setAttachments((items) => ({ ...items, [chatId]: { name: file.name, blob: file, date: Date.now() } }))
    trackAnalytics("audio_file_added")
  }

  function clearAttachment() {
    setAttachments((items) => {
      const next = { ...items }
      delete next[chatId]
      return next
    })
  }

  function openChat(id: string) {
    setChatId(id)
    setError("")
  }

  function removeRecord() {
    if (!toDelete) return
    setRecords((items) => items.filter((item) => item.id !== toDelete.id))
    setReplay((items) => {
      const next = { ...items }
      delete next[toDelete.id]
      return next
    })
    setToDelete(null)
  }

  const composer = (
    <ChatComposer model={model} onModel={setModel} language={language} onLanguage={setLanguage}
      attachment={attachment} onFile={attach} onClear={clearAttachment}
      modelReady={loadedModel === model} preload={preload} onPreload={() => void preloadModel()}
      preloadError={preloadError?.model === model && loadedModel !== model ? preloadError.message : undefined}
      onRecord={() => {
        if (recorder.recording) recorder.stop()
        else if (!pending.current) {
          setError("")
          enterChat()
          void recorder.start().then((started) => {
            if (started) trackAnalytics("recording_started")
          })
        }
      }}
      onSend={() => {
        if (!attachment || pending.current) return
        enterChat()
        clearAttachment()
        void submit(attachment)
      }}
      recording={recorder.recording} requesting={recorder.requesting} elapsed={recorder.elapsed} level={recorder.level} busy={busy} error={error} />
  )

  if (!chatOpen && home) return createPortal(composer, home.composerSlot)

  return (
    <>
      <DeskShell chats={chats} activeId={chatId} navigationDisabled={navigationDisabled}
        onNewChat={() => openChat(crypto.randomUUID())} onOpenChat={openChat} onHelp={() => setHelpOpen(true)}>
        <header className="conversation-bar">
          <div className="conversation-title" dir="auto">{chats.find((chat) => chat.id === chatId)?.title ?? "New chat"}</div>
          <span className="local-status"><LockKeyhole /> On-device</span>
        </header>
        <div className="chat-stream" ref={stream} tabIndex={0} aria-label="Conversation">
          {turns.length ? (
            <section className="chat-history" aria-label="Messages">
              {turns.map((turn) => <ChatTurn key={turn.id} turn={turn} replay={replay[turn.id]} busy={busy || navigationDisabled}
                onCompare={(clip, target) => void submit(clip, { model: target, language: "auto" })}
                onRetry={(attempt) => void submit(attempt.clip, { retry: attempt })}
                onDismiss={(id) => setAttempts((items) => items.filter((item) => item.id !== id))}
                onEdit={(id, text) => setRecords((items) => items.map((item) => item.id === id ? { ...item, text } : item))}
                onDelete={setToDelete} onNotice={setError} />)}
            </section>
          ) : (
            <div className="chat-welcome">
              <span className="welcome-icon" aria-hidden="true"><span className="brand-mark" /></span>
              <h1>Transcribe audio</h1>
              <p>Record your voice or attach an audio file.<br />Your transcript will appear here.</p>
            </div>
          )}
        </div>
        {composer}
      </DeskShell>

      <Modal>
        <Modal.Backdrop isOpen={helpOpen} onOpenChange={setHelpOpen}>
          <Modal.Container size="sm" placement="center">
            <Modal.Dialog>
              <Modal.CloseTrigger aria-label="Close" />
              <Modal.Header><Modal.Heading>How it works</Modal.Heading></Modal.Header>
              <Modal.Body>
                <ol className="help-steps">
                  <li><Cpu />Choose a model and spoken language. The first use of each model downloads its weights.</li>
                  <li><Mic />Record for up to 10 minutes or attach an audio file. Stopping a recording sends it for transcription.</li>
                  <li><AudioLines />Read, edit, or export each transcript. Audio stays on your device.</li>
                </ol>
              </Modal.Body>
              <Modal.Footer><Button slot="close">Got it</Button></Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
      <Modal>
        <Modal.Backdrop isOpen={toDelete !== null} onOpenChange={(open) => { if (!open) setToDelete(null) }}>
          <Modal.Container size="sm" placement="center">
            <Modal.Dialog>
              <Modal.Header><Modal.Heading>Delete transcript?</Modal.Heading></Modal.Header>
              <Modal.Body><p>This audio message and transcript will be removed from the chat.</p></Modal.Body>
              <Modal.Footer><Button variant="outline" slot="close">Cancel</Button><Button variant="danger" onPress={removeRecord}>Delete</Button></Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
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
