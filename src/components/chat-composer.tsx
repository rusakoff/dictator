import { useRef, useState, type CSSProperties } from "react"
import { Button, ListBox, Select, Spinner } from "@heroui/react"
import { ArrowUp, Cpu, FileAudio, Languages, Mic, Paperclip, Square, X } from "lucide-react"
import { timecode } from "@/lib/audio"
import { isSpeechLanguage, speechLanguages, type SpeechLanguage } from "@/lib/languages"
import { isModelId, models, type ModelId } from "@/lib/models"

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
  recording: boolean
  requesting: boolean
  elapsed: number
  level: number
  busy: boolean
  error: string
}

const levels = [4, 6, 11, 6, 15, 21, 12, 27, 38, 17, 26, 36, 16, 26, 39, 27, 12, 21, 16, 10, 5]

export function ChatComposer({
  model, onModel, language, onLanguage, attachment, onFile, onClear, onRecord, onSend, recording, requesting, elapsed, level, busy, error,
}: Props) {
  const fileInput = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const controlsDisabled = recording || requesting || busy

  return (
    <footer className="composer-wrap">
      {error && <p className="composer-error" role="alert">{error}</p>}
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
            <Button isIconOnly variant="ghost" aria-label="Attach audio" onPress={() => fileInput.current?.click()} isDisabled={controlsDisabled}><Paperclip /></Button>
            <Select className="composer-select model-select" aria-label="Transcription model" value={model}
              onChange={(value) => { if (isModelId(value)) onModel(value) }} isDisabled={controlsDisabled}>
              <Select.Trigger><Cpu aria-hidden="true" /><Select.Value /><Select.Indicator /></Select.Trigger>
              <Select.Popover className="composer-menu">
                <ListBox>
                  {Object.entries(models).map(([id, option]) => (
                    <ListBox.Item id={id} key={id} textValue={option.label}>
                      {option.label}<span className="model-size">{option.weight} MB</span><ListBox.ItemIndicator />
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>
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
          </div>
          {attachment && !recording ? (
            <Button className="send-button" onPress={onSend} isDisabled={busy} aria-label="Transcribe attached audio">
              <ArrowUp /><span>Transcribe</span>
            </Button>
          ) : (
            <Button className="send-button" variant={recording ? "danger" : "primary"} onPress={onRecord}
              aria-label={recording ? "Stop and transcribe" : "Start recording"} isPending={requesting} isDisabled={busy}>
              {recording ? <Square fill="currentColor" /> : requesting ? <Spinner size="sm" color="current" /> : <Mic />}
              <span>{recording ? "Stop and transcribe" : requesting ? "Opening microphone…" : "Record"}</span>
            </Button>
          )}
        </div>
      </div>
    </footer>
  )
}
