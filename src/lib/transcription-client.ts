import { decodeAudio, SAMPLE_RATE } from "./audio"
import type { WorkerRequest, WorkerResponse } from "./transcription"

export type TranscriptionProgress = {
  phase: "loading" | "transcribing"
  seconds: number
  progress?: number
}

type TranscriptionResult = { text: string; language: string; seconds: number }
type Job = {
  seconds: number
  onProgress: (progress: TranscriptionProgress) => void
  resolve: (result: TranscriptionResult) => void
  reject: (error: Error) => void
}

export class TranscriptionClient {
  private worker: Worker | undefined
  private active: Job | undefined

  transcribe(blob: Blob, options: Omit<WorkerRequest, "audio">, onProgress: Job["onProgress"]) {
    if (this.active) return Promise.reject(new Error("A transcription is already running."))

    return new Promise<TranscriptionResult>((resolve, reject) => {
      const job = { seconds: 0, onProgress, resolve, reject }
      this.active = job
      void this.send(job, blob, options)
    })
  }

  close() {
    this.worker?.terminate()
    this.worker = undefined
    this.fail(new DOMException("Transcription canceled.", "AbortError"))
  }

  private async send(job: Job, blob: Blob, options: Omit<WorkerRequest, "audio">) {
    try {
      const audio = await decodeAudio(blob)
      if (this.active !== job) return
      job.seconds = audio.length / SAMPLE_RATE
      job.onProgress({ phase: "loading", seconds: job.seconds })
      if (!this.worker) {
        this.worker = new Worker(new URL("./transcribe.worker.ts", import.meta.url), { type: "module" })
        this.worker.onmessage = ({ data }: MessageEvent<WorkerResponse>) => this.receive(data)
        this.worker.onerror = () => {
          this.worker?.terminate()
          this.worker = undefined
          this.fail(new Error("Local transcription is unavailable in this browser."))
        }
      }
      const request: WorkerRequest = { ...options, audio }
      this.worker.postMessage(request, [audio.buffer])
    } catch (error) {
      if (this.active !== job) return
      this.fail(error instanceof Error && error.name === "Error" ? error : new Error("Couldn't open this audio file."))
    }
  }

  private receive(data: WorkerResponse) {
    const job = this.active
    if (!job) return
    switch (data.type) {
      case "progress":
        job.onProgress({ phase: "loading", seconds: job.seconds, progress: data.progress })
        break
      case "ready":
        job.onProgress({ phase: "transcribing", seconds: job.seconds })
        break
      case "result":
        if (!data.text) {
          this.fail(new Error("No speech was recognized. Try a recording with clearer speech."))
          break
        }
        this.active = undefined
        job.resolve({ text: data.text, language: data.language, seconds: job.seconds })
        break
      case "error":
        this.fail(new Error(data.message))
        break
    }
  }

  private fail(error: Error) {
    const job = this.active
    this.active = undefined
    job?.reject(error)
  }
}
