import type { SpeechLanguage } from "./languages"
import type { ModelId } from "./models"

export type WorkerRequest = { audio: Float32Array; language: SpeechLanguage; model: ModelId }

export type WorkerResponse =
  | { type: "progress"; progress: number }
  | { type: "ready" }
  | { type: "result"; text: string; language: string }
  | { type: "error"; message: string }
