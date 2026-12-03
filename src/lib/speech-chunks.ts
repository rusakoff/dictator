import { SAMPLE_RATE } from "./audio"

const MAX_SAMPLES = 25 * SAMPLE_RATE
const PAUSE_SEARCH = 3 * SAMPLE_RATE
const PAUSE_WINDOW = SAMPLE_RATE / 25

export async function transcribeChunks(audio: Float32Array, recognize: (chunk: Float32Array) => Promise<string>) {
  const parts: string[] = []
  let start = 0

  while (start < audio.length) {
    let end = Math.min(start + MAX_SAMPLES, audio.length)
    if (end < audio.length) {
      // Cut near a quiet point to reduce words being split in the middle.
      const last = end
      let quietest = Infinity
      for (let cut = last; cut > last - PAUSE_SEARCH; cut -= PAUSE_WINDOW) {
        let energy = 0
        for (let i = cut - PAUSE_WINDOW; i < cut; i++) energy += audio[i] * audio[i]
        if (energy < quietest) {
          quietest = energy
          end = cut - PAUSE_WINDOW / 2
        }
      }
    }

    const text = (await recognize(audio.subarray(start, end))).trim()
    if (text) parts.push(text)
    start = end
  }

  return parts.join(" ")
}
