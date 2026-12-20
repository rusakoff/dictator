import { useCallback, useRef, useState, type CSSProperties } from "react"
import { Button, ListBox, Select, Spinner } from "@heroui/react"
import { ArrowUp, Cpu, FileAudio, Languages, LockKeyhole, Mic, MicOff, Paperclip, Square, X } from "lucide-react"
import { ModelPicker } from "@/components/model-picker"
import { MAX_BYTES, MAX_SECONDS, timecode } from "@/lib/audio"
import { format, t } from "@/lib/i18n"
import { isSpeechLanguage, speechLanguageLabel, speechLanguages, type SpeechLanguage } from "@/lib/languages"
import { modelLanguageLabel, models, type ModelId } from "@/lib/models"
import type { RecorderError } from "@/lib/use-recorder"

export type AudioClip = { blob: Blob; name: string; seconds?: number }

type Props = {
  model: ModelId
  onModel: (model: ModelId) => void
  language: SpeechLanguage
  onLanguage: (language: SpeechLanguage) => void
  attachment?: AudioClip
  onFile: (file: File) => void
  onClear: () => void
  onRecord: () => void
  onSend: () => void
  onSample: () => void
  sampleLoading: boolean
  modelReady: boolean
  preload?: { model: ModelId; progress?: number }
  preloadError?: string
  onPreload: () => void
  recording: boolean
  requesting: boolean
  elapsed: number
  level: number
  busy: boolean
  error: RecorderError
}

const levels = [4, 6, 11, 6, 15, 21, 12, 27, 38, 17, 26, 36, 16, 26, 39, 27, 12, 21, 16, 10, 5]
const languageCodes = Object.keys(speechLanguages) as SpeechLanguage[]

function rich(text: string) {
  return text.split("*").map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part)
}

export function ChatComposer({
  model, onModel, language, onLanguage, attachment, onFile, onClear, onRecord, onSend, onSample, sampleLoading,
  modelReady, preload, preloadError, onPreload, recording, requesting, elapsed, level, busy, error,
}: Props) {
  const fileInput = useRef<HTMLInputElement>(null)
  const primaryAction = useRef<HTMLButtonElement>(null)
  const [dragging, setDragging] = useState(false)
  const controlsDisabled = recording || requesting || busy || sampleLoading
  const recordLabel = recording ? t.composer.stopAndTranscribe : requesting ? t.composer.openingMicrophone : t.composer.record
  const fixedLanguages = modelLanguageLabel(models[model])
  const chooseAudio = () => fileInput.current?.click()
  const downloadActionRef = useCallback((button: HTMLButtonElement | null) => {
    if (!button) return
    return () => {
      if (document.activeElement === button) primaryAction.current?.focus({ preventScroll: true })
    }
  }, [])

  return (
    <footer className="composer-wrap">
      {typeof error === "string" && error && <p className="composer-error" role="alert">{error}</p>}
      {preloadError && <p className="composer-error" role="alert">{preloadError}</p>}
      <span className="sr-only" role="status">
        {preload ? format(t.composer.preloadingModel, { model: models[preload.model].label })
          : modelReady ? format(t.composer.modelReady, { model: models[model].label }) : ""}
      </span>
      {typeof error !== "string" && (
        <div className="composer-permission-help">
          <MicOff aria-hidden="true" />
          <div>
            <div className="composer-permission-copy" role="alert">
              <p><strong>{t.composer.permissionTitle}</strong></p>
              <p>{rich(t.composer.permissionStep1)}</p>
              <p>{rich(t.composer.permissionStep2)}</p>
            </div>
            <Button size="sm" variant="outline" onPress={chooseAudio} isDisabled={controlsDisabled}>
              <Paperclip aria-hidden="true" /> {t.composer.permissionAttach}
            </Button>
          </div>
        </div>
      )}
      <div className="chat-composer" data-dragging={dragging}
        onDragOver={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return
          event.preventDefault()
          if (!controlsDisabled) setDragging(true)
        }}
        onDragLeave={(event) => {
          if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setDragging(false)
        }}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          const file = event.dataTransfer.files[0]
          if (!controlsDisabled && file) onFile(file)
        }}>
        <input ref={fileInput} type="file" accept="audio/*,.wav,.mp3,.m4a,.webm,.ogg,.flac,.aac" hidden aria-label={t.composer.chooseAudioFile}
          onChange={(event) => {
            const file = event.currentTarget.files?.[0]
            if (file) onFile(file)
            event.currentTarget.value = ""
          }} />
        {recording ? (
          <div className="composer-recording">
            <span className="recording-label" role="status"><i /> {t.composer.recording}</span>
            <span className="recording-wave" aria-hidden="true">
              {levels.map((peak, index) => <i key={index} style={{ "--peak": `${3 + peak * Math.max(.17, level)}px` } as CSSProperties} />)}
            </span>
            <span className="recording-time"><span className="sr-only">{t.composer.recordingDuration}: </span>{timecode(elapsed)}</span>
          </div>
        ) : attachment ? (
          <div className="composer-attachment">
            <FileAudio aria-hidden="true" />
            <span>{attachment.name}</span>
            <Button isIconOnly size="sm" variant="ghost" aria-label={t.composer.removeAttachment} onPress={onClear} isDisabled={busy}><X /></Button>
          </div>
        ) : null}
        <div className="composer-controls">
          <div className="composer-options">
            <Button isIconOnly variant="ghost" aria-label={t.composer.attachAudio} onPress={chooseAudio} isDisabled={controlsDisabled}><Paperclip /></Button>
            <ModelPicker model={model} onModel={onModel} disabled={controlsDisabled} />
            {fixedLanguages ? (
              <span className="composer-model-language"><Languages aria-hidden="true" />{fixedLanguages}</span>
            ) : (
              <Select className="composer-select language-select" aria-label={t.composer.spokenLanguage} value={language}
                onChange={(value) => { if (isSpeechLanguage(value)) onLanguage(value) }} isDisabled={controlsDisabled}>
                <Select.Trigger><Languages aria-hidden="true" /><Select.Value /><Select.Indicator /></Select.Trigger>
                <Select.Popover className="composer-menu">
                  <ListBox>
                    {languageCodes.map((code) => {
                      const label = speechLanguageLabel(code)
                      return <ListBox.Item id={code} key={code} textValue={label}>{label}<ListBox.ItemIndicator /></ListBox.Item>
                    })}
                  </ListBox>
                </Select.Popover>
              </Select>
            )}
          </div>
          <div className="composer-actions">
            {attachment && !recording ? (
              <Button ref={primaryAction} className="send-button" onPress={onSend} isDisabled={controlsDisabled} aria-label={t.composer.transcribe}>
                <ArrowUp aria-hidden="true" /><span>{t.composer.transcribe}</span>
              </Button>
            ) : (
              <Button ref={primaryAction} className="send-button" variant={recording ? "danger" : "primary"} onPress={onRecord}
                aria-label={recordLabel} isPending={requesting} isDisabled={busy || sampleLoading || requesting}>
                {recording ? <Square fill="currentColor" aria-hidden="true" /> : requesting ? <Spinner size="sm" color="current" /> : <Mic aria-hidden="true" />}
                <span>{recordLabel}</span>
              </Button>
            )}
          </div>
        </div>
      </div>
      <p className="composer-local-note">
        <LockKeyhole aria-hidden="true" />
        <span>{rich(t.composer.localNote)}</span>
      </p>
      {!modelReady && (preload || !controlsDisabled) && (
        <p className="composer-model-note">
          <Cpu aria-hidden="true" />
          {preload ? (
            <span>{format(t.composer.modelDownloading, { model: models[preload.model].label })}
              {preload.progress !== undefined && <span className="preload-progress"> {preload.progress}%</span>}
            </span>
          ) : (
            <>
              <span>{format(t.composer.modelWillDownload, { model: models[model].label, size: models[model].weight })}</span>
              {!controlsDisabled && (
                <button ref={downloadActionRef} type="button" className="composer-text-action" onClick={onPreload}>
                  {t.composer.downloadNow}
                </button>
              )}
            </>
          )}
        </p>
      )}
      <p className="composer-meta">
        <span>{t.composer.formats}</span>
        <span>{format(t.composer.limits, { minutes: MAX_SECONDS / 60, mb: MAX_BYTES / 1024 / 1024 })}</span>
        <span className="composer-drag-hint">{t.composer.dragHint}</span>
        <button type="button" className="composer-text-action composer-sample" onClick={onSample} disabled={controlsDisabled || sampleLoading || Boolean(attachment)}>
          {sampleLoading ? t.composer.loadingSample : t.composer.trySample}
        </button>
      </p>
    </footer>
  )
}
