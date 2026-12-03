type Post = {
  slug: string
  title: string
  description: string
  excerpt: string
  coverAlt: string
  category: "Guides" | "Privacy" | "Whisper"
  date: string
  related: readonly string[]
}

export const posts: readonly Post[] = [
  {
    slug: "audio-file-to-text",
    title: "How to convert an audio file to text",
    description: "Transcribe an MP3, WAV, or M4A file in your browser. Check file limits, choose the spoken language, and download a clean TXT transcript.",
    excerpt: "Turn an MP3, WAV, or M4A recording into an editable transcript. Check the names and numbers against the audio before copying the text or saving a TXT file.",
    coverAlt: "A waveform leaves an audio file and becomes four lines of text.",
    category: "Guides",
    date: "2026-12-03",
    related: ["edit-an-audio-transcript", "transcribe-iphone-voice-memos"],
  },
  {
    slug: "local-vs-cloud-transcription",
    title: "Local vs Cloud Transcription and When to Use Each",
    description: "Compare local vs cloud transcription by audio path, hardware, connection, total time, and features. Use examples and a checklist to choose for your recording.",
    excerpt: "Choose local transcription when your device can handle the recording and plain text meets the task. Consider cloud processing when an approved provider offers features or capacity you need.",
    coverAlt: "A laptop holds a lime waveform beside a white cloud with a second waveform.",
    category: "Guides",
    date: "2026-12-03",
    related: ["on-device-transcription", "transcribe-long-audio"],
  },
  {
    slug: "transcribe-long-audio",
    title: "How to Transcribe a Long Audio Recording in Sections",
    description: "Split a long recording at pauses, transcribe each part, and join the text while keeping timestamps you can use in the original audio.",
    excerpt: "Export shorter clips at natural pauses and record where each one starts in the original. After transcribing the clips, listen across each cut before you join the text.",
    coverAlt: "A waveform is split into three strips with a lime marker at one cut.",
    category: "Guides",
    date: "2026-12-03",
    related: ["audio-file-to-text", "edit-an-audio-transcript"],
  },
  {
    slug: "transcribe-iphone-voice-memos",
    title: "How to transcribe iPhone Voice Memos",
    description: "Find the transcript in Apple Voice Memos or export a recording to Files as M4A and transcribe it in your browser.",
    excerpt: "If Voice Memos shows a transcript, you can copy it straight from the recording. You can also save the memo to Files as an M4A and transcribe that copy in your browser.",
    coverAlt: "A sheet of text emerges from a phone displaying an audio waveform.",
    category: "Guides",
    date: "2026-12-03",
    related: ["audio-file-to-text", "on-device-transcription"],
  },
  {
    slug: "on-device-transcription",
    title: "How on-device transcription works in the browser",
    description: "See what Dictator.bot downloads, where it processes audio, and what happens to playback, browser history, and exported transcripts.",
    excerpt: "Dictator.bot downloads Whisper and runs it in your browser. The recording stays on your device during transcription, and the text can remain in your browser’s history until you delete it.",
    coverAlt: "A waveform and three lines of text sit side by side inside a laptop screen.",
    category: "Privacy",
    date: "2026-12-03",
    related: ["whisper-tiny-vs-base", "audio-file-to-text"],
  },
  {
    slug: "whisper-tiny-vs-base",
    title: "Whisper Tiny vs Base for browser transcription",
    description: "Compare the Whisper Tiny and Base downloads in Dictator.bot, then test both models on the same audio to see which takes less time to review.",
    excerpt: "Start with Tiny for a smaller download. Try Base on the same excerpt when Tiny leaves you correcting names, numbers, or missing phrases.",
    coverAlt: "Two round speakers of different sizes sit on the same lime line.",
    category: "Whisper",
    date: "2026-12-03",
    related: ["on-device-transcription", "edit-an-audio-transcript"],
  },
  {
    slug: "edit-an-audio-transcript",
    title: "How to proofread and edit an audio transcript",
    description: "Check an automatic transcript against the original audio, mark unclear words, and save a clean copy without changing what the speaker meant.",
    excerpt: "Listen for names, figures, negations, and any line you plan to quote. Mark unclear speech with a timestamp and keep the original recording alongside the edited text.",
    coverAlt: "A pencil circles a line on a transcript beneath an audio waveform.",
    category: "Guides",
    date: "2026-12-03",
    related: ["audio-file-to-text", "whisper-tiny-vs-base"],
  },
]
