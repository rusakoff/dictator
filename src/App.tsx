import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Button, Modal } from "@heroui/react"
import { AudioLines, Cpu, LockKeyhole, Mic } from "lucide-react"
import { ChatComposer, type AudioClip } from "@/components/chat-composer"
import { ChatTurn, type Attempt, type Turn } from "@/components/chat-turn"
import { DeskShell } from "@/components/desk-shell"
import { decodeAudio, MAX_BYTES, SAMPLE_RATE } from "@/lib/audio"
import type { SpeechLanguage } from "@/lib/languages"
import type { ModelId } from "@/lib/models"
import { chatFor, persistRecords, readRecords, summarizeChats, type VoiceRecord } from "@/lib/records"
import type { WorkerRequest, WorkerResponse } from "@/lib/transcription"
import { useRecorder } from "@/lib/use-recorder"

export default function App() {
  const [records, setRecords] = useState(readRecords)
  const [chatId, setChatId] = useState(() => summarizeChats(records)[0]?.id ?? crypto.randomUUID())
  const [model, setModel] = useState<ModelId>("tiny")
  const [language, setLanguage] = useState<SpeechLanguage>("auto")
  const [attachments, setAttachments] = useState<Record<string, AudioClip & { date: number }>>({})
  const [attempts, setAttempts] = useState<Attempt[]>([])
  const [replay, setReplay] = useState<Record<string, Blob>>({})
  const [error, setError] = useState("")
  const [helpOpen, setHelpOpen] = useState(false)
  const [toDelete, setToDelete] = useState<VoiceRecord | null>(null)
  const worker = useRef<Worker | null>(null)
  const pending = useRef<Attempt | null>(null)
  const stream = useRef<HTMLDivElement>(null)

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
    try { persistRecords(records) }
    catch { setError("Your browser couldn't save your chats. Download any transcripts you want to keep.") }
  }, [records])

  useEffect(() => () => {
    worker.current?.terminate()
    worker.current = null
    pending.current = null
  }, [])

  useLayoutEffect(() => {
    const pane = stream.current
    if (!pane) return
    const changed = previousView.current?.id !== chatId || previousView.current?.last !== lastTurn?.id
    const nearEnd = pane.scrollHeight - pane.scrollTop - pane.clientHeight < 120
    if (changed || nearEnd) pane.scrollTop = pane.scrollHeight
    previousView.current = { id: chatId, last: lastTurn?.id }
  }, [chatId, lastTurn?.id, lastStatus])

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

  function receive({ data }: MessageEvent<WorkerResponse>) {
    const job = pending.current
    if (!job) return
    switch (data.type) {
      case "progress":
        updateAttempt({ progress: Math.max(job.progress ?? 0, data.progress) })
        break
      case "ready":
        updateAttempt({ status: "transcribing" })
        break
      case "error":
        failAttempt(data.message)
        break
      case "result": {
        if (!data.text) {
          failAttempt("No speech was recognized. Try a recording with clearer speech.")
          return
        }
        const { id, chatId: jobChat, title, date, model: jobModel, clip } = job
        const record = { id, chatId: jobChat, title, date, model: jobModel, seconds: clip.seconds, text: data.text, language: data.language }
        pending.current = null
        setReplay((items) => retainAudio(items, id, clip.blob))
        setRecords((items) => [record, ...items])
        setAttempts((items) => items.filter((item) => item.id !== id))
        break
      }
    }
  }

  function sendToWorker(request: WorkerRequest) {
    if (!worker.current) {
      const instance = new Worker(new URL("./lib/transcribe.worker.ts", import.meta.url), { type: "module" })
      instance.onmessage = receive
      instance.onerror = () => {
        instance.terminate()
        worker.current = null
        failAttempt("Local transcription is unavailable in this browser.")
      }
      worker.current = instance
    }
    worker.current.postMessage(request, [request.audio.buffer])
  }

  async function submit(clip: AudioClip, retry?: Attempt) {
    if (pending.current) return
    const job: Attempt = {
      id: retry?.id ?? crypto.randomUUID(),
      chatId: retry?.chatId ?? chatId,
      date: retry?.date ?? Date.now(),
      title: clip.name,
      clip,
      model,
      status: "preparing",
    }
    setError("")
    pending.current = job
    setAttempts((items) => retry ? items.map((item) => item.id === retry.id ? job : item) : [...items, job])
    try {
      const audio = await decodeAudio(clip.blob)
      if (pending.current?.id !== job.id) return
      updateAttempt({ clip: { ...clip, seconds: clip.seconds ?? audio.length / SAMPLE_RATE }, status: "loading" })
      sendToWorker({ audio, language, model })
    } catch (failure) {
      if (pending.current?.id !== job.id) return
      failAttempt(failure instanceof Error && failure.name === "Error" ? failure.message : "Couldn't open this audio file.")
    }
  }

  function attach(file: File) {
    if (pending.current || navigationDisabled) return
    if ((!file.type.startsWith("audio/") && !/\.(mp3|wav|m4a|webm|ogg|flac|aac)$/i.test(file.name)) || !file.size) {
      setError("Choose a non-empty audio file.")
      return
    }
    if (file.size > MAX_BYTES) {
      setError("The file is larger than 64 MB.")
      return
    }
    setError("")
    setAttachments((items) => ({ ...items, [chatId]: { name: file.name, blob: file, date: Date.now() } }))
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
                onRetry={(attempt) => void submit(attempt.clip, attempt)}
                onDismiss={(id) => setAttempts((items) => items.filter((item) => item.id !== id))}
                onEdit={(id, text) => setRecords((items) => items.map((item) => item.id === id ? { ...item, text } : item))}
                onDelete={setToDelete} onNotice={setError} />)}
            </section>
          ) : (
            <div className="chat-welcome">
              <span className="welcome-icon"><AudioLines aria-hidden="true" /></span>
              <h1>Transcribe audio</h1>
              <p>Record your voice or attach an audio file.<br />Your transcript will appear here.</p>
            </div>
          )}
        </div>
        <ChatComposer model={model} onModel={setModel} language={language} onLanguage={setLanguage}
          attachment={attachment} onFile={attach} onClear={clearAttachment}
          onRecord={() => {
            if (recorder.recording) recorder.stop()
            else if (!pending.current) { setError(""); void recorder.start() }
          }} onSend={() => { if (attachment && !pending.current) { clearAttachment(); void submit(attachment) } }}
          recording={recorder.recording} requesting={recorder.requesting} elapsed={recorder.elapsed} level={recorder.level} busy={busy} error={error} />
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
  const entries = Object.entries(previous).reverse().filter(([, blob]) => {
    if (blob.size > remaining) return false
    remaining -= blob.size
    return true
  })
  return Object.fromEntries([...entries.reverse(), [id, audio]])
}
