import type { Locale } from "./i18n"
import type { SpeechLanguage } from "./languages"
import type { ModelId } from "./models"

export type TranscriptionRequest = { type: "transcribe"; audio: Float32Array; language: SpeechLanguage; model: ModelId; locale?: Locale }
export type WorkerRequest = TranscriptionRequest | { type: "preload"; model: ModelId; locale?: Locale }

export type WorkerResponse =
  | { type: "progress"; progress: number }
  | { type: "ready" }
  | { type: "result"; text: string; language: string; processingMs: number }
  | { type: "error"; message: string }
