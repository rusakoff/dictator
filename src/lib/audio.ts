import { t } from "./i18n"

export const MAX_SECONDS = 600
export const MAX_BYTES = 64 * 1024 * 1024
export const SAMPLE_RATE = 16_000

export function audioFileError(file: File) {
  if ((!file.type.startsWith("audio/") && !/\.(mp3|wav|m4a|webm|ogg|flac|aac)$/i.test(file.name)) || !file.size) {
    return t.errors.invalidFile
  }
  if (file.size > MAX_BYTES) return t.errors.fileTooLarge
  return ""
}

export function audioDurationError(seconds: number | undefined) {
  return seconds !== undefined && seconds > MAX_SECONDS + 0.2 ? t.errors.fileTooLong : ""
}

/** Read the duration from container metadata before attaching a file. Unknown durations return undefined. */
export function audioDuration(blob: Blob): Promise<number | undefined> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob)
    const audio = new Audio()
    let settled = false
    const finish = (seconds: number | undefined) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      audio.removeAttribute("src")
      URL.revokeObjectURL(url)
      resolve(seconds)
    }
    const timer = setTimeout(() => finish(undefined), 4000)
    audio.preload = "metadata"
    audio.onloadedmetadata = () => finish(Number.isFinite(audio.duration) ? audio.duration : undefined)
    audio.onerror = () => finish(undefined)
    audio.src = url
  })
}

export async function decodeAudio(blob: Blob) {
  const context = new AudioContext()
  let audio: AudioBuffer
  try {
    audio = await context.decodeAudioData(await blob.arrayBuffer())
  } catch {
    throw new Error(t.errors.openAudio)
  } finally {
    await context.close()
  }
  if (audio.duration > MAX_SECONDS + 0.2) {
    throw new Error(t.errors.fileTooLong)
  }

  const length = Math.max(1, Math.ceil(audio.duration * SAMPLE_RATE))
  const offline = new OfflineAudioContext(1, length, SAMPLE_RATE)
  const source = offline.createBufferSource()
  source.buffer = audio
  source.connect(offline.destination)
  source.start()
  return (await offline.startRendering()).getChannelData(0)
}

export function timecode(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainder = Math.floor(seconds % 60)
  return [minutes, remainder].map((part) => String(part).padStart(2, "0")).join(":")
}
