import { env, ones, pipeline, Tensor, type AutomaticSpeechRecognitionPipeline } from "@huggingface/transformers"
import { SAMPLE_RATE } from "./audio"
import { loadGigaAm } from "./gigaam"
import { speechLanguages, type SpeechLanguage } from "./languages"
import { modelLanguageLabel, models, type ModelDefinition, type ModelId } from "./models"
import { transcribeChunks } from "./speech-chunks"
import type { WorkerRequest, WorkerResponse } from "./transcription"

env.allowLocalModels = false
env.useBrowserCache = typeof caches !== "undefined"
if (env.backends.onnx.wasm) env.backends.onnx.wasm.numThreads = 1

function send(message: WorkerResponse) {
  self.postMessage(message)
}

type Recognizer = {
  transcribe: (audio: Float32Array, language: SpeechLanguage) => Promise<{ text: string; language: string }>
  dispose: () => Promise<void>
}
type TransformerModel = Exclude<ModelDefinition, { engine: "gigaam" }>

let loaded: { id: ModelId; recognizer: Recognizer } | undefined

async function load(id: ModelId) {
  if (loaded?.id === id) return loaded.recognizer

  const previous = loaded
  loaded = undefined
  await previous?.recognizer.dispose()

  const model = models[id]
  let acceptingProgress = true
  let lastProgress = -1
  function report(progress: number) {
    if (!acceptingProgress || progress <= lastProgress) return
    lastProgress = progress
    send({ type: "progress", progress })
  }

  try {
    const recognizer = model.engine === "gigaam" ? await loadGigaAm(model, report) : await loadTransformers(model, report)
    loaded = { id, recognizer }
    return recognizer
  } finally {
    acceptingProgress = false
  }
}

async function loadTransformers(model: TransformerModel, report: (progress: number) => void): Promise<Recognizer> {
  const files = new Map<string, { loaded: number; total: number }>()
  const recognizer = await pipeline("automatic-speech-recognition", model.repository, {
    device: "wasm",
    dtype: model.dtype ?? "q8",
    progress_callback(event) {
      if (event.status !== "progress" || !event.file.endsWith(".onnx")) return
      files.set(event.file, event)
      const loaded = [...files.values()].reduce((sum, file) => sum + file.loaded, 0)
      const observedTotal = [...files.values()].reduce((sum, file) => sum + file.total, 0)
      const total = Math.max(observedTotal, model.weight * 1_000_000)
      report(Math.min(98, Math.floor(100 * loaded / total)))
    },
  })
  const needsMask = model.engine === "moonshine" && recognizer.model.sessions.model.inputNames.includes("attention_mask")
  if (needsMask && !recognizer.model.forward_params.includes("attention_mask")) {
    recognizer.model.forward_params.push("attention_mask")
  }

  return {
    dispose: () => recognizer.dispose(),
    async transcribe(audio, spokenLanguage) {
      if (model.engine === "whisper") {
        const language = model.language ?? (spokenLanguage === "auto" ? await detectLanguage(recognizer, audio) : spokenLanguage)
        const window = { chunk_length_s: 25, stride_length_s: 4 }
        const options = model.language ? window : { ...window, language, task: "transcribe" as const }
        return { text: transcriptText(await recognizer(audio, options)), language }
      }

      const text = await transcribeChunks(audio, async (chunk) => {
        // A short final chunk still needs enough samples for feature extraction and decoding.
        const samples = chunk.length >= SAMPLE_RATE ? chunk : new Float32Array(SAMPLE_RATE)
        if (samples !== chunk) samples.set(chunk)
        if (!needsMask) return transcriptText(await recognizer(samples))

        // Some Moonshine ONNX exports require a mask even for one unbatched clip.
        const attentionMask = ones([1, samples.length])
        try {
          return transcriptText(await recognizer(samples, { attention_mask: attentionMask }))
        } finally {
          attentionMask.dispose()
        }
      })
      return { text, language: model.language }
    },
  }
}

function transcriptText(output: Awaited<ReturnType<AutomaticSpeechRecognitionPipeline>>) {
  return (Array.isArray(output) ? output[0]?.text ?? "" : output.text).trim()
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
  let recognizer: Recognizer
  try {
    recognizer = await load(data.model)
    send({ type: "ready" })
  } catch {
    send({ type: "error", message: "Couldn't load the model. Check your connection and try again." })
    return
  }
  if (data.type === "preload") return

  try {
    const started = performance.now()
    const result = await recognizer.transcribe(data.audio, data.language)
    send({ type: "result", ...result, processingMs: performance.now() - started })
  } catch {
    const hint = data.language === "auto" && !modelLanguageLabel(models[data.model])
      ? "Select the spoken language or try a shorter file."
      : "Try a shorter audio file."
    send({ type: "error", message: `Couldn't transcribe this audio. ${hint}` })
  }
}
