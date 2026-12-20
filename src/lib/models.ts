import { speechLanguageLabel, type SpeechLanguage } from "./languages"
import { t } from "./i18n"

type ModelDetails = { label: string; repository: string; weight: number; dtype?: "q4" }
export type ModelDefinition = ModelDetails & (
  | { engine: "whisper"; language?: "en" }
  | { engine: "moonshine" | "wav2vec2"; language: Exclude<SpeechLanguage, "auto"> }
  | { engine: "gigaam"; revision: string }
)

export const models = {
  tiny: { engine: "whisper", label: "Whisper Tiny", repository: "onnx-community/whisper-tiny", weight: 41 },
  base: { engine: "whisper", label: "Whisper Base", repository: "onnx-community/whisper-base", weight: 77 },
  "whisper-tiny-en": {
    engine: "whisper",
    label: "Whisper Tiny.en",
    repository: "onnx-community/whisper-tiny.en",
    weight: 41,
    language: "en",
  },
  "moonshine-tiny": {
    engine: "moonshine",
    label: "Moonshine Tiny",
    repository: "onnx-community/moonshine-tiny-ONNX",
    weight: 28,
    language: "en",
  },
  "moonshine-base": {
    engine: "moonshine",
    label: "Moonshine Base",
    repository: "onnx-community/moonshine-base-ONNX",
    weight: 63,
    language: "en",
  },
  "moonshine-tiny-fr": {
    engine: "moonshine",
    label: "Moonshine Tiny FR",
    repository: "onnx-community/moonshine-tiny-fr-ONNX",
    weight: 28,
    language: "fr",
  },
  "moonshine-tiny-uk": {
    engine: "moonshine",
    label: "Moonshine Tiny UK",
    repository: "onnx-community/moonshine-tiny-uk-ONNX",
    weight: 62,
    dtype: "q4",
    language: "uk",
  },
  "wav2vec2-base": {
    engine: "wav2vec2",
    label: "Wav2Vec2 Base",
    repository: "Xenova/wav2vec2-base-960h",
    weight: 95,
    language: "en",
  },
  "gigaam-v4": {
    engine: "gigaam",
    label: "GigaAM v4",
    repository: "ai-babai/gigaam-v4-onnx",
    revision: "b383b237364db47ff2e0682cde51be5396c97b7b",
    weight: 152,
  },
} as const satisfies Record<string, ModelDefinition>

export type ModelId = keyof typeof models

export function isModelId(value: unknown): value is ModelId {
  return typeof value === "string" && Object.hasOwn(models, value)
}

export function modelLanguageLabel(model: ModelDefinition) {
  if (model.engine === "gigaam") return t.languages.russianEnglish
  return model.language && speechLanguageLabel(model.language)
}
