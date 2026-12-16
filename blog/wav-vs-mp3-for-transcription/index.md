---
slug: "wav-vs-mp3-for-transcription"
title: "WAV vs MP3 for transcription: Which file should you use?"
description: "Choose a file by the quality of its source, whether your browser can decode it, and how much space it uses."
excerpt: "Use a clear MP3 if that is the original you have. If you are exporting from a project or need a compatible working copy, PCM WAV can preserve the audio from that source without another lossy encode."
coverAlt: "A wide audio reel and a compact reel sending similar waveforms"
cover: /blog-images/wav-vs-mp3-for-transcription/cover.webp
category: Guides
date: "2026-12-11"
published: true
featured: false
related:
  - clean-noisy-audio-for-transcription
  - extract-audio-from-video-for-transcription
---

Put the files you have in order of how close they are to the recording. A small MP3 copied directly from a recorder is a better starting point than a WAV made by decoding that same MP3 and saving it again. The new WAV may help if a browser has trouble opening the source. It cannot retrieve details discarded by the MP3 encode.

## Choose a format for the next step

| What you have | What to try | Reason |
| --- | --- | --- |
| A clear MP3 that plays in the browser | Transcribe the original MP3 | You avoid extra work and another conversion |
| A WAV from an editor or recorder | Keep it if the file fits | An uncompressed PCM export preserves the editor’s audio samples |
| An audio file the browser rejects | Export a copy as PCM WAV | The new file can solve a codec or container compatibility problem |
| A long WAV that is too large | Split it at pauses or export a smaller copy | The size limit still applies even when the audio is readable |

A file extension describes the wrapper or expected format. Changing the text after the dot leaves the audio inside untouched. If you need a compatible copy, open the original in an editor that can read it and use its export function.

## Check size and duration separately

Uncompressed PCM uses space in proportion to sample rate, bit depth, channel count, and duration. For a rough comparison, ten minutes of 16-bit mono audio at 16 kHz uses 19.2 MB before headers. At 48 kHz with two channels, ten minutes of 16-bit PCM uses 115.2 MB before headers. The two examples differ in sample rate and channel count, so file size alone says little about how clear the voice was in either one.

Dictator.bot accepts files up to 64 MB and 10 minutes per file. A short stereo WAV can hit the size limit first. A compact MP3 can hit the duration limit first. For a good original that is too long, [split the recording at pauses](/blog/transcribe-long-audio/) and keep the starting timestamp for each part.

## Test a difficult sentence before converting the rest

Compare the same short segment from both files if you have a choice. Listen for a name, a number, and an ending that is easy to drop. Then use **Attach audio** in [Studio](/studio/) and transcribe both with the same model and language. This makes the file the main difference between the two runs.

Dictator.bot decodes the audio in the browser and prepares mono audio at 16 kHz for the model. The useful question is whether the browser can open the file and whether the voice is intact after decoding. If you choose a new format, save it with a different name and keep the source recording. [Step-by-step guide to transcribing an audio file](/blog/audio-file-to-text/).

## Sources

- [Audacity’s audio export guide](https://www.audacityteam.org/manual/getting-started/export-your-audio/)
- [Dictator.bot's browser decoding and resampling code](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
