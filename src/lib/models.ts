export const models = {
  tiny: { label: "Whisper Tiny", repository: "onnx-community/whisper-tiny", weight: 41 },
  base: { label: "Whisper Base", repository: "onnx-community/whisper-base", weight: 77 },
} as const

export type ModelId = keyof typeof models

export function isModelId(value: unknown): value is ModelId {
  return typeof value === "string" && Object.hasOwn(models, value)
}
