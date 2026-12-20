import { decodeAudio, SAMPLE_RATE } from "./audio"
import { getLocale, t } from "./i18n"
import type { ModelId } from "./models"
import type { TranscriptionRequest, WorkerRequest, WorkerResponse } from "./transcription"

export type TranscriptionProgress = {
  phase: "loading" | "transcribing"
  seconds: number
  progress?: number
}

type TranscriptionResult = { text: string; language: string; seconds: number; processingMs: number }
type JobOptions = { model: ModelId; reject: (error: Error) => void }
type TranscriptionJob = JobOptions & {
  type: "transcribe"
  seconds: number
  onProgress: (progress: TranscriptionProgress) => void
  resolve: (result: TranscriptionResult) => void
}
type PreloadJob = JobOptions & {
  type: "preload"
  onProgress: (progress: number) => void
  resolve: () => void
}

export class TranscriptionClient {
  private worker: Worker | undefined
  private active: TranscriptionJob | PreloadJob | undefined
  private loadedModel: ModelId | undefined

  constructor(private readonly onModelChange: (model: ModelId | undefined) => void) {}

  preload(model: ModelId, onProgress: PreloadJob["onProgress"]) {
    if (this.loadedModel === model) return Promise.resolve()
    if (this.active) return Promise.reject(new Error(t.errors.engineBusy))

    return new Promise<void>((resolve, reject) => {
      this.active = { type: "preload", model, onProgress, resolve, reject }
      try {
        this.post({ type: "preload", model, locale: getLocale() })
      } catch {
        this.fail(new Error(t.errors.modelStart))
      }
    })
  }

  transcribe(blob: Blob, options: Omit<TranscriptionRequest, "type" | "audio">, onProgress: TranscriptionJob["onProgress"]) {
    if (this.active) return Promise.reject(new Error(t.errors.engineBusy))

    return new Promise<TranscriptionResult>((resolve, reject) => {
      const job: TranscriptionJob = { type: "transcribe", model: options.model, seconds: 0, onProgress, resolve, reject }
      this.active = job
      void this.send(job, blob, options)
    })
  }

  close() {
    this.worker?.terminate()
    this.worker = undefined
    this.setLoadedModel(undefined)
    this.fail(new DOMException(t.errors.transcriptionCanceled, "AbortError"))
  }

  private async send(job: TranscriptionJob, blob: Blob, options: Omit<TranscriptionRequest, "type" | "audio">) {
    try {
      const audio = await decodeAudio(blob)
      if (this.active !== job) return
      job.seconds = audio.length / SAMPLE_RATE
      job.onProgress({ phase: "loading", seconds: job.seconds })
      this.post({ type: "transcribe", ...options, audio, locale: getLocale() }, [audio.buffer])
    } catch (error) {
      if (this.active !== job) return
      this.fail(error instanceof Error && error.name === "Error" ? error : new Error(t.errors.couldNotOpenAudio))
    }
  }

  private post(request: WorkerRequest, transfer: Transferable[] = []) {
    if (!this.worker) {
      this.worker = new Worker(new URL("./transcribe.worker.ts", import.meta.url), { type: "module" })
      this.worker.onmessage = ({ data }: MessageEvent<WorkerResponse>) => this.receive(data)
      this.worker.onerror = () => {
        this.worker?.terminate()
        this.worker = undefined
        this.setLoadedModel(undefined)
        this.fail(new Error(t.errors.unavailable))
      }
    }
    this.worker.postMessage(request, transfer)
    if (this.loadedModel !== request.model) this.setLoadedModel(undefined)
  }

  private receive(data: WorkerResponse) {
    const job = this.active
    if (!job) return
    switch (data.type) {
      case "progress":
        if (job.type === "preload") job.onProgress(data.progress)
        else job.onProgress({ phase: "loading", seconds: job.seconds, progress: data.progress })
        break
      case "ready":
        this.setLoadedModel(job.model)
        if (job.type === "preload") {
          this.active = undefined
          job.resolve()
        } else {
          job.onProgress({ phase: "transcribing", seconds: job.seconds })
        }
        break
      case "result":
        if (job.type !== "transcribe") break
        if (!data.text) {
          this.fail(new Error(t.errors.noSpeech))
          break
        }
        this.active = undefined
        job.resolve({ text: data.text, language: data.language, seconds: job.seconds, processingMs: data.processingMs })
        break
      case "error":
        this.fail(new Error(data.message))
        break
    }
  }

  private setLoadedModel(model: ModelId | undefined) {
    if (this.loadedModel === model) return
    this.loadedModel = model
    this.onModelChange(model)
  }

  private fail(error: Error) {
    const job = this.active
    this.active = undefined
    job?.reject(error)
  }
}
