import { env, pipeline, Tensor, type AutomaticSpeechRecognitionPipeline } from "@huggingface/transformers"
import { SAMPLE_RATE } from "./audio"
import { speechLanguages } from "./languages"
import { models, type ModelId } from "./models"
import type { WorkerRequest, WorkerResponse } from "./transcription"

env.allowLocalModels = false
env.useBrowserCache = typeof caches !== "undefined"
if (env.backends.onnx.wasm) env.backends.onnx.wasm.numThreads = 1

function send(message: WorkerResponse) {
  self.postMessage(message)
}

let loaded: { id: ModelId; pipeline: AutomaticSpeechRecognitionPipeline } | undefined

async function load(id: ModelId) {
  if (loaded?.id === id) return loaded.pipeline

  const previous = loaded
  loaded = undefined
  await previous?.pipeline.dispose()

  const files = new Map<string, { loaded: number; total: number }>()
  const recognizer = await pipeline("automatic-speech-recognition", models[id].repository, {
    device: "wasm",
    dtype: "q8",
    progress_callback(event) {
      if (event.status !== "progress" || !event.file.endsWith(".onnx")) return
      files.set(event.file, event)
      const loaded = [...files.values()].reduce((sum, file) => sum + file.loaded, 0)
      const observedTotal = [...files.values()].reduce((sum, file) => sum + file.total, 0)
      const total = Math.max(observedTotal, models[id].weight * 1_000_000)
      send({ type: "progress", progress: Math.min(98, Math.floor(100 * loaded / total)) })
    },
  })

  loaded = { id, pipeline: recognizer }
  return recognizer
}

async function detectLanguage({ model, processor }: AutomaticSpeechRecognitionPipeline, audio: Float32Array) {
  const config = model.generation_config as {
    decoder_start_token_id: number
    lang_to_id: Record<string, number>
  } | null
  if (!config?.lang_to_id) throw new Error("Missing model language tokens")

  // Whisper predicts a language token immediately after the start-of-transcript token.
  const features = await processor(audio.subarray(0, 30 * SAMPLE_RATE))
  const start = new Tensor("int64", [BigInt(config.decoder_start_token_id)], [1, 1])
  let output: Record<string, unknown> | undefined
  try {
    output = await model.forward({ input_features: features.input_features, decoder_input_ids: start })
    const logits = output?.logits
    if (!(logits instanceof Tensor)) throw new Error("Model did not return language scores")

    let bestLanguage: string | undefined
    let bestScore = -Infinity
    const scores = logits.data
    for (const language of Object.keys(speechLanguages)) {
      if (language === "auto") continue
      const score = Number(scores[config.lang_to_id[`<|${language}|>`]])
      if (score > bestScore) {
        bestScore = score
        bestLanguage = language
      }
    }
    if (!bestLanguage) throw new Error("No language scores were available")
    return bestLanguage
  } finally {
    for (const tensor of Object.values(output ?? {})) {
      if (tensor instanceof Tensor) tensor.dispose()
    }
    features.input_features.dispose()
    start.dispose()
  }
}

self.onmessage = async ({ data }: MessageEvent<WorkerRequest>) => {
  let transcribe: AutomaticSpeechRecognitionPipeline
  try {
    transcribe = await load(data.model)
    send({ type: "ready" })
  } catch {
    send({ type: "error", message: "Couldn't load the model. Check your connection and try again." })
    return
  }
  if (data.type === "preload") return

  try {
    const language = data.language === "auto" ? await detectLanguage(transcribe, data.audio) : data.language
    const result = await transcribe(data.audio, {
      language,
      task: "transcribe",
      chunk_length_s: 25,
      stride_length_s: 4,
    })
    send({ type: "result", language, text: (Array.isArray(result) ? result[0]?.text ?? "" : result.text).trim() })
  } catch {
    const hint = data.language === "auto" ? "Select the spoken language or try a shorter file." : "Try a shorter audio file."
    send({ type: "error", message: `Couldn't transcribe this audio. ${hint}` })
  }
}
