import { useCallback, useRef, useState, type CSSProperties } from "react"
import { Button, ListBox, Select, Spinner } from "@heroui/react"
import { ArrowDownToLine, ArrowUp, Cpu, FileAudio, Languages, Mic, MicOff, Paperclip, Square, X } from "lucide-react"
import { timecode } from "@/lib/audio"
import { isSpeechLanguage, speechLanguages, type SpeechLanguage } from "@/lib/languages"
import { isModelId, models, type ModelId } from "@/lib/models"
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

export function ChatComposer({
  model, onModel, language, onLanguage, attachment, onFile, onClear, onRecord, onSend,
  modelReady, preload, preloadError, onPreload, recording, requesting, elapsed, level, busy, error,
}: Props) {
  const fileInput = useRef<HTMLInputElement>(null)
  const primaryAction = useRef<HTMLButtonElement>(null)
  const [dragging, setDragging] = useState(false)
  const controlsDisabled = recording || requesting || busy
  const selectedModel = models[model]
  const chooseAudio = () => fileInput.current?.click()
  const preloadButtonRef = useCallback((button: HTMLButtonElement | null) => {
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
        {preload ? `Preloading ${models[preload.model].label}.` : modelReady ? `${models[model].label} is ready.` : ""}
      </span>
      {typeof error !== "string" && (
        <div className="composer-permission-help">
          <MicOff aria-hidden="true" />
          <div>
            <div className="composer-permission-copy" role="alert">
              <p><strong>Microphone access was denied</strong></p>
              <p>
                Open the site settings next to the address bar. Set <strong>Microphone</strong> to <strong>Allow</strong>,
                or choose <strong>Ask</strong> to see the prompt again. Reload this page and press <strong>Record</strong>.
              </p>
              <p>
                If access is already allowed on a Mac, open <strong>System Settings → Privacy &amp; Security → Microphone</strong> and allow your browser.
              </p>
            </div>
            <Button size="sm" variant="outline" onPress={chooseAudio} isDisabled={controlsDisabled}>
              <Paperclip aria-hidden="true" /> Attach audio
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
        <input ref={fileInput} type="file" accept="audio/*,.wav,.mp3,.m4a,.webm,.ogg,.flac,.aac" hidden aria-label="Choose audio file"
          onChange={(event) => {
            const file = event.currentTarget.files?.[0]
            if (file) onFile(file)
            event.currentTarget.value = ""
          }} />
        {recording ? (
          <div className="composer-recording">
            <span className="recording-label" role="status"><i /> Recording</span>
            <span className="recording-wave" aria-hidden="true">
              {levels.map((peak, index) => <i key={index} style={{ "--peak": `${3 + peak * Math.max(.17, level)}px` } as CSSProperties} />)}
            </span>
            <span className="recording-time" aria-label="Recording duration">{timecode(elapsed)}</span>
          </div>
        ) : attachment ? (
          <div className="composer-attachment">
            <FileAudio aria-hidden="true" />
            <span>{attachment.name}</span>
            <Button isIconOnly size="sm" variant="ghost" aria-label="Remove attachment" onPress={onClear} isDisabled={busy}><X /></Button>
          </div>
        ) : null}
        <div className="composer-controls">
          <div className="composer-options">
            <Button isIconOnly variant="ghost" aria-label="Attach audio" onPress={chooseAudio} isDisabled={controlsDisabled}><Paperclip /></Button>
            <Select className="composer-select model-select" aria-label="Transcription model" value={model}
              onChange={(value) => { if (isModelId(value)) onModel(value) }} isDisabled={controlsDisabled}>
              <Select.Trigger><Cpu aria-hidden="true" /><Select.Value /><Select.Indicator /></Select.Trigger>
              <Select.Popover className="composer-menu">
                <ListBox>
                  {Object.entries(models).map(([id, option]) => (
                    <ListBox.Item id={id} key={id} textValue={option.label}>
                      <span>
                        {option.label}
                        {option.engine !== "whisper" && <small className="model-language-note">{option.languages}</small>}
                      </span>
                      <span className="model-size">{option.weight} MB</span><ListBox.ItemIndicator />
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>
            {selectedModel.engine === "whisper" ? (
              <Select className="composer-select language-select" aria-label="Spoken language" value={language}
                onChange={(value) => { if (isSpeechLanguage(value)) onLanguage(value) }} isDisabled={controlsDisabled}>
                <Select.Trigger><Languages aria-hidden="true" /><Select.Value /><Select.Indicator /></Select.Trigger>
                <Select.Popover className="composer-menu">
                  <ListBox>
                    {Object.entries(speechLanguages).map(([code, label]) => (
                      <ListBox.Item id={code} key={code} textValue={label}>{label}<ListBox.ItemIndicator /></ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
              </Select>
            ) : (
              <span className="composer-model-language"><Languages aria-hidden="true" />{selectedModel.languages}</span>
            )}
          </div>
          <div className="composer-actions">
            {!controlsDisabled && (preload || !modelReady) && (
              <Button ref={preloadButtonRef} className="preload-button" variant="outline" onPress={onPreload} isPending={Boolean(preload)}
                aria-label={preload ? `Preloading ${models[preload.model].label}` : `Preload model ${models[model].label}`}>
                {preload ? <Spinner size="sm" color="current" /> : <ArrowDownToLine aria-hidden="true" />}
                <span>{preload ? models[preload.model].label : "Preload model"}</span>
                {preload?.progress !== undefined && <span className="preload-progress">{preload.progress}%</span>}
              </Button>
            )}
            {attachment && !recording ? (
              <Button ref={primaryAction} className="send-button" onPress={onSend} isDisabled={busy} aria-label="Transcribe attached audio">
                <ArrowUp /><span>Transcribe</span>
              </Button>
            ) : (
              <Button ref={primaryAction} className="send-button" variant={recording ? "danger" : "primary"} onPress={onRecord}
                aria-label={recording ? "Stop and transcribe" : "Start recording"} isPending={requesting} isDisabled={busy}>
                {recording ? <Square fill="currentColor" /> : requesting ? <Spinner size="sm" color="current" /> : <Mic />}
                <span>{recording ? "Stop and transcribe" : requesting ? "Opening microphone…" : "Record"}</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
