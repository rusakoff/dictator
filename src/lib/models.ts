export const models = {
  tiny: { engine: "whisper", label: "Whisper Tiny", repository: "onnx-community/whisper-tiny", weight: 41 },
  base: { engine: "whisper", label: "Whisper Base", repository: "onnx-community/whisper-base", weight: 77 },
  "moonshine-tiny": {
    engine: "moonshine",
    label: "Moonshine Tiny",
    repository: "onnx-community/moonshine-tiny-ONNX",
    weight: 28,
    languages: "English",
  },
  "moonshine-base": {
    engine: "moonshine",
    label: "Moonshine Base",
    repository: "onnx-community/moonshine-base-ONNX",
    weight: 63,
    languages: "English",
  },
  "gigaam-v4": {
    engine: "gigaam",
    label: "GigaAM v4",
    repository: "ai-babai/gigaam-v4-onnx",
    revision: "b383b237364db47ff2e0682cde51be5396c97b7b",
    weight: 152,
    languages: "Russian & English",
  },
} as const

export type ModelId = keyof typeof models

export function isModelId(value: unknown): value is ModelId {
  return typeof value === "string" && Object.hasOwn(models, value)
}
