import { InferenceSession, Tensor } from "onnxruntime-web/webgpu"
import { transcribeChunks } from "./speech-chunks"

const SESSION_OPTIONS: InferenceSession.SessionOptions = { executionProviders: ["wasm"], logSeverityLevel: 3 }

async function download(url: string, onBytes?: (bytes: number) => void) {
  const cache = await globalThis.caches?.open("dictator-asr-models").catch(() => undefined)
  const cached = await cache?.match(url).catch(() => undefined)
  if (cached) return cached.arrayBuffer()

  const response = await fetch(url)
  if (!response.ok) throw new Error(`Model file returned HTTP ${response.status}`)

  const cachedCopy = cache?.put(url, response.clone()).catch(() => undefined)
  const stream = response.body
  if (!stream || !onBytes) {
    const bytes = await response.arrayBuffer()
    await cachedCopy
    return bytes
  }

  let received = 0
  const measured = stream.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      received += chunk.byteLength
      onBytes(received)
      controller.enqueue(chunk)
    },
  }))
  const bytes = await new Response(measured).arrayBuffer()
  await cachedCopy
  return bytes
}

export async function loadGigaAm(model: { repository: string; revision: string; weight: number }, onProgress: (progress: number) => void) {
  const source = `https://huggingface.co/${model.repository}/resolve/${model.revision}/ctc-e2e/`
  const [weights, features, vocabulary] = await Promise.all([
    download(`${source}model.int4.onnx`, (bytes) => onProgress(Math.min(98, Math.floor(bytes / (model.weight * 10_000))))),
    download(`${source}preprocessor.onnx`),
    download(`${source}tokens.txt`),
  ])
  const tokens = new Map<number, string>()
  for (const line of new TextDecoder().decode(vocabulary).trim().split(/\r?\n/)) {
    const separator = line.lastIndexOf(" ")
    tokens.set(Number(line.slice(separator + 1)), line.slice(0, separator).replaceAll("▁", " "))
  }
  const blank = [...tokens].find(([, token]) => token === "<blk>")?.[0]
  if (blank === undefined) throw new Error("Missing GigaAM CTC blank token")

  const frontend = await InferenceSession.create(features, SESSION_OPTIONS)
  try {
    const recognizer = await InferenceSession.create(weights, SESSION_OPTIONS)
    return {
      async transcribe(audio: Float32Array) {
        const text = await transcribeChunks(audio, async (chunk) => {
          const samples = chunk.length >= 320 ? chunk : new Float32Array(320)
          if (samples !== chunk) samples.set(chunk)
          const prepared = await frontend.run({
            waveforms: new Tensor("float32", samples, [1, samples.length]),
            waveform_lengths: new Tensor("int64", BigInt64Array.of(BigInt(samples.length)), [1]),
          })
          const { log_probs, encoded_lengths } = await recognizer.run({
            features: prepared[frontend.outputNames[0]],
            feature_lengths: prepared[frontend.outputNames[1]],
          })
          const classes = log_probs.dims[2]
          const frames = Math.min(Number(encoded_lengths.data[0]), log_probs.dims[1])
          const scores = log_probs.data as Float32Array
          const words: string[] = []
          let previous = -1
          for (let frame = 0; frame < frames; frame++) {
            const offset = frame * classes
            let best = 0
            for (let index = 1; index < classes; index++) {
              if (scores[offset + index] > scores[offset + best]) best = index
            }
            if (best !== previous && best !== blank) words.push(tokens.get(best) ?? "")
            previous = best
          }
          return words.join("")
        })
        const cyrillic = text.match(/\p{Script=Cyrillic}/gu)?.length ?? 0
        const latin = text.match(/\p{Script=Latin}/gu)?.length ?? 0
        return { text, language: cyrillic > latin ? "ru" : latin > cyrillic ? "en" : "" }
      },
      async dispose() {
        await Promise.all([frontend.release(), recognizer.release()])
      },
    }
  } catch (error) {
    await frontend.release()
    throw error
  }
}
