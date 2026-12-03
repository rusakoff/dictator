export const MAX_SECONDS = 600
export const MAX_BYTES = 64 * 1024 * 1024
export const SAMPLE_RATE = 16_000

export function audioFileError(file: File) {
  if ((!file.type.startsWith("audio/") && !/\.(mp3|wav|m4a|webm|ogg|flac|aac)$/i.test(file.name)) || !file.size) {
    return "Choose a non-empty audio file."
  }
  if (file.size > MAX_BYTES) return "The file is larger than 64 MB."
  return ""
}

export async function decodeAudio(blob: Blob) {
  const context = new AudioContext()
  let audio: AudioBuffer
  try {
    audio = await context.decodeAudioData(await blob.arrayBuffer())
  } catch {
    throw new Error("Your browser couldn't open this audio file. Try MP3, WAV, or M4A.")
  } finally {
    await context.close()
  }
  if (audio.duration > MAX_SECONDS + 0.2) {
    throw new Error("Choose an audio file that's 10 minutes or shorter.")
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
