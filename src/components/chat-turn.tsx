import { useEffect, useState } from "react"
import { Button, Spinner, TextArea } from "@heroui/react"
import { ArrowDownToLine, Check, Copy, FileAudio, Pencil, RotateCcw, Trash2, X } from "lucide-react"
import { ModelPicker } from "@/components/model-picker"
import { format, getLocale, t } from "@/lib/i18n"
import { timecode } from "@/lib/audio"
import { speechLanguageName } from "@/lib/languages"
import { models, type ModelId } from "@/lib/models"
import type { VoiceRecord } from "@/lib/records"
import type { AudioClip } from "./chat-composer"

export type Attempt = Pick<VoiceRecord, "id" | "title" | "date"> & {
  chatId: string
  clip: AudioClip
  model: ModelId
  status: "preparing" | "loading" | "transcribing" | "failed"
  progress?: number
  error?: string
}

export type Turn = VoiceRecord | Attempt

type Props = {
  turn: Turn
  replay?: Blob
  busy: boolean
  onCompare: (clip: AudioClip, model: ModelId) => void
  onRetry: (attempt: Attempt) => void
  onDismiss: (id: string) => void
  onEdit: (id: string, value: string) => void
  onDelete: (record: VoiceRecord) => void
  onNotice: (message: string) => void
}

export function ChatTurn({ turn, replay, busy, onCompare, onRetry, onDismiss, onEdit, onDelete, onNotice }: Props) {
  const record = "text" in turn ? turn : undefined
  const attempt = "status" in turn ? turn : undefined
  const audio = attempt?.clip.blob ?? replay
  const seconds = attempt?.clip.seconds ?? record?.seconds
  const [url, setUrl] = useState("")
  const [draft, setDraft] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const model = turn.model ? models[turn.model]?.label ?? t.turn.transcript : t.turn.transcript
  const language = speechLanguageName(record?.language)
  const processingSeconds = record?.processingMs !== undefined
    ? new Intl.NumberFormat(getLocale(), { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(record.processingMs / 1000)
    : ""

  useEffect(() => {
    const objectUrl = audio ? URL.createObjectURL(audio) : ""
    setUrl(objectUrl)
    return () => { if (objectUrl) URL.revokeObjectURL(objectUrl) }
  }, [audio])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy(record: VoiceRecord) {
    try {
      await navigator.clipboard.writeText(record.text)
      setCopied(true)
    } catch {
      onNotice(t.errors.copyFailed)
    }
  }

  function download(record: VoiceRecord) {
    const objectUrl = URL.createObjectURL(new Blob([record.text], { type: "text/plain;charset=utf-8" }))
    const anchor = document.createElement("a")
    anchor.href = objectUrl
    const name = record.title.replace(/\.(mp3|wav|m4a|webm|ogg|flac|aac)$/i, "").replace(/[\\/:*?"<>|]/g, "-")
    anchor.download = `${name || t.app.transcriptFileName}.txt`
    anchor.click()
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
  }

  return (
    <article className="chat-turn" aria-label={format(t.turn.transcriptionOf, { title: turn.title })}>
      <div className="audio-message">
        <div className="audio-message-title">
          <FileAudio aria-hidden="true" />
          <span dir="auto">{turn.title}</span>
          {seconds !== undefined && <time>{timecode(seconds)}</time>}
        </div>
        {url && <audio src={url} controls preload="metadata" aria-label={t.turn.playSentAudio} />}
      </div>
      <div className="transcript-message">
        <span className="message-mark" aria-hidden="true"><span className="brand-mark" /></span>
        <div className="transcript-body">
          <header className="message-heading">
            <strong>{model}</strong>
            {language && <span>{language}</span>}
            {record?.processingMs !== undefined && (
              <span className="processing-time" title={t.turn.processingTitle}>
                {format(t.turn.processing, { seconds: processingSeconds })}
              </span>
            )}
          </header>
          {record ? (
            draft !== null ? (
              <>
                <TextArea autoFocus value={draft} onChange={(event) => setDraft(event.target.value)} dir="auto" lang={record.language} aria-label={t.turn.editTranscript} className="transcript-editor" />
                <div className="message-actions">
                  <Button size="sm" variant="outline" onPress={() => setDraft(null)}>{t.turn.cancel}</Button>
                  <Button size="sm" isDisabled={!draft.trim()} onPress={() => { onEdit(record.id, draft); setDraft(null) }}>{t.turn.save}</Button>
                </div>
              </>
            ) : (
              <>
                <p className="transcript-text" lang={record.language} dir="auto">{record.text}</p>
                <div className="message-actions" role="group" aria-label={t.turn.transcriptActions}>
                  <Button isIconOnly size="sm" variant="ghost" aria-label={copied ? t.turn.copied : t.turn.copyTranscript} onPress={() => void copy(record)}>{copied ? <Check /> : <Copy />}</Button>
                  <Button isIconOnly size="sm" variant="ghost" aria-label={t.turn.downloadTranscript} onPress={() => download(record)}><ArrowDownToLine /></Button>
                  <Button isIconOnly size="sm" variant="ghost" aria-label={t.turn.editTranscript} onPress={() => setDraft(record.text)}><Pencil /></Button>
                  <Button isIconOnly size="sm" variant="ghost" aria-label={t.turn.deleteTranscript} onPress={() => onDelete(record)}><Trash2 /></Button>
                  {replay && (
                    <ModelPicker exclude={record.model} disabled={busy}
                      onModel={(target) => onCompare({ blob: replay, name: record.title, seconds: record.seconds }, target)} />
                  )}
                </div>
              </>
            )
          ) : attempt?.status === "failed" ? (
            <>
              <p className="composer-error" role="alert">{attempt.error}</p>
              <div className="message-actions">
                <Button size="sm" variant="outline" isDisabled={busy} onPress={() => onRetry(attempt)}><RotateCcw /> {t.turn.retry}</Button>
                <Button isIconOnly size="sm" variant="ghost" aria-label={t.turn.dismissFailed} onPress={() => onDismiss(attempt.id)}><X /></Button>
              </div>
            </>
          ) : (
            <p className="transcription-status" role="status"><Spinner size="sm" color="current" />
              {attempt?.status === "loading" ? `${t.turn.loadingModel}${attempt.progress ? ` · ${attempt.progress}%` : "…"}`
                : attempt?.status === "preparing" ? t.turn.preparingAudio : t.turn.transcribingAudio}
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
