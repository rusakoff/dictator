import { useEffect, useRef, useState } from "react"
import { MAX_SECONDS } from "./audio"

export type RecorderError = string | { kind: "microphone-permission-denied" }

export function useRecorder(onStop: (blob: Blob, seconds: number) => void, onError: (error: RecorderError) => void) {
  const [recording, setRecording] = useState(false)
  const [requesting, setRequesting] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [level, setLevel] = useState(0)
  const session = useRef<MediaRecorder | null>(null)
  const release = useRef<(() => void) | null>(null)
  const mounted = useRef(false)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      release.current?.()
    }
  }, [])

  function stop() {
    if (session.current?.state === "recording") session.current.stop()
  }

  async function start() {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      onError("The microphone is unavailable. Open the site over HTTPS or upload an audio file.")
      return
    }

    setRequesting(true)
    let stream: MediaStream | undefined
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (!mounted.current) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }

      const recorder = new MediaRecorder(stream)
      const context = new AudioContext()
      const input = context.createMediaStreamSource(stream)
      const analyser = context.createAnalyser()
      analyser.fftSize = 512
      input.connect(analyser)
      void context.resume().catch(() => undefined)
      const samples = new Float32Array(analyser.fftSize)
      const parts: Blob[] = []
      let discarded = false
      let startedAt = performance.now()

      const interval = window.setInterval(() => {
        const seconds = (performance.now() - startedAt) / 1000
        setElapsed(Math.min(MAX_SECONDS, seconds))
        analyser.getFloatTimeDomainData(samples)
        const peak = Math.sqrt(samples.reduce((sum, value) => sum + value * value, 0) / samples.length)
        setLevel(Math.min(1, peak * 5))
        if (seconds >= MAX_SECONDS) stop()
      }, 65)

      function cleanup() {
        window.clearInterval(interval)
        input.disconnect()
        stream?.getTracks().forEach((track) => track.stop())
        void context.close()
        session.current = null
        release.current = null
      }

      release.current = () => {
        discarded = true
        if (recorder.state === "recording") recorder.stop()
        cleanup()
      }
      recorder.ondataavailable = ({ data }) => { if (data.size) parts.push(data) }
      recorder.onstop = () => {
        if (discarded || !mounted.current) return
        const seconds = Math.min(MAX_SECONDS, (performance.now() - startedAt) / 1000)
        const blob = new Blob(parts, { type: recorder.mimeType })
        cleanup()
        setRecording(false)
        setLevel(0)
        if (blob.size) onStop(blob, seconds)
        else onError("The recording wasn't saved. Please try again.")
      }
      recorder.onerror = () => {
        discarded = true
        cleanup()
        setRecording(false)
        onError("The microphone was disconnected. Start a new recording to try again.")
      }
      recorder.start()
      startedAt = performance.now()
      session.current = recorder
      setElapsed(0)
      setLevel(0)
      setRecording(true)
      return true
    } catch (error) {
      if (release.current) release.current()
      else stream?.getTracks().forEach((track) => track.stop())
      if (!mounted.current) return
      const denied = error instanceof DOMException && error.name === "NotAllowedError"
      onError(denied ? { kind: "microphone-permission-denied" } : "The microphone is unavailable. Check your connection or upload an audio file.")
    } finally {
      if (mounted.current) setRequesting(false)
    }
  }

  return { recording, requesting, elapsed, level, start, stop }
}
