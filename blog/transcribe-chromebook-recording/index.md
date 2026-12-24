---
slug: "transcribe-chromebook-recording"
title: "How to transcribe a recording on a Chromebook"
description: "Use the Recorder app's built-in transcript on ChromeOS, export the audio, and transcribe a checked copy locally in your browser."
excerpt: "Open Recorder to check whether ChromeOS already transcribed the recording. If you need an editable copy, a different model, or the feature is unavailable, export the audio and attach it to Dictator Studio in Chrome."
coverAlt: "A white Chromebook displays a waveform and sends it to a white transcript page with one lime line."
cover: "/blog-images/transcribe-chromebook-recording/cover.webp"
category: "Guides"
date: "2026-12-24"
published: true
featured: false
related:
  - audio-file-to-text
  - transcribe-long-audio
---

Check the recording in Recorder before you export it. Google's Chromebook Help page lists a Chromebook Plus device under Recorder's requirements, then adds that transcription works on any Chromebook and AI summaries require a Chromebook Plus. If Recorder is not available on your device, skip to the browser route below.

## Check the transcript inside Recorder

1. Select **Launcher** at the bottom left, then open **Recorder**.
2. Open the saved recording and select **Transcript**. If the control is missing, open Recorder settings and turn on **Enable audio transcription**. Google's page also places that setting in the recording controls for live transcription.
3. Choose the audio source with the **Microphone** control. Built-in and connected external microphones are options; **Chromebook audio** records sound played by the system, including audio from Chrome tabs.
4. On playback, use **Transcript** to read the text. If Speaker ID is enabled, Recorder may label voices as "Speaker 1", "Speaker 2", and so on. Google says Speaker ID tracking is available only in English (US).

Google says Recorder keeps recordings in the Chromebook's internal storage. Exporting creates a separate copy in a folder you choose. Deleting a recording inside Recorder removes it permanently, so export first if you will need the audio later.

## Export the audio and transcript

1. Open the recording in Recorder. On the recording homepage you can instead use **More > Export** on the recording.
2. Select **More > Export**.
3. **Export audio** is selected by default. Select **Export transcript** as well if you want the text file with the audio. That file gives you a built-in result to compare with another pass later.
4. Select **Save** and choose a folder in the Files app. A local folder such as **Downloads** keeps the copy easy to find; you can move it later.

Open the exported audio in Files and play a few seconds. Confirm that it is the recording you meant to export, that speech is audible, and that the file extension is one Dictator.bot lists: MP3, WAV, M4A, OGG, WebM, FLAC, or AAC. If the picker rejects the exported file, convert a copy to WAV in an audio editor before continuing. Keep the original export unchanged.

## Use the Recorder transcript when it answers your question

For a quick read on the same Chromebook, the built-in transcript may be enough. Keep the audio beside it and replay any name, date, amount, or instruction before you rely on it. Export the transcript with the audio if you need a copy outside Recorder.

Continue to a browser transcription when you need an editable text file, want to compare another model on the same recording, or need a transcript on a Chromebook where Recorder does not offer one. Dictator.bot runs in Chrome and does not require an installed app.

## Transcribe the exported audio in Dictator Studio

1. Open [Dictator Studio](/studio/) in Chrome on the Chromebook. Choose **Attach audio** and select the exported file from Downloads or the folder you chose.
2. Check the file against Dictator.bot's limits. The app accepts files up to 64 MB and recordings up to 10 minutes. A Recorder recording longer than 10 minutes needs to be split before attaching; the [long recording guide](/blog/transcribe-long-audio/) shows how to cut at pauses and keep the start time of each clip. The [audio file guide](/blog/audio-file-to-text/) covers format errors and general attachment checks.
3. Choose the spoken language. **Auto-detect** compares languages using up to the first 30 seconds, so a short greeting in another language can change the result. Selecting the language explicitly avoids that.
4. Pick a model. Whisper Tiny is about 41 MB and is multilingual; Whisper Base is about 77 MB. For English recordings, Whisper Tiny.en (41 MB) and Moonshine Tiny (28 MB) are smaller specialized options. The [model comparison](/blog/whisper-tiny-vs-base/) explains how to compare two models on the same audio.
5. Select **Transcribe**. On first use, the browser downloads the model from Hugging Face. Later runs can reuse the cached files when browser storage is available. A Web Worker processes the audio on the device, so the recording is not uploaded to a server. The [on-device transcription guide](/blog/on-device-transcription/) describes what is stored and what is downloaded.
6. When the transcript appears, select **Edit transcript** and **Save** for corrections. Use **Copy transcript** or **Download transcript** to keep a TXT copy. The transcript also stays in the browser's local site storage; export it before clearing site data, as the [browser transcript guide](/blog/save-browser-transcripts/) explains.

## Check a time in a split recording

This example is invented and is not a Dictator.bot test result. Suppose Recorder contains a 13-minute neighborhood meeting, and the exported audio is split into two clips for the browser route:

| Clip file | Range in the original |
| --- | --- |
| `meeting-01.wav` | `00:00–08:40` |
| `meeting-02.wav` | `08:40–13:00` |

A first draft of `meeting-02.wav` says, "The permit hearing is Thursday at 18:30 in room 214." At `02:15` in that clip, the audio says "Thursday at 18:00 in room 214." The position in the original recording is `10:55`, because `08:40` plus `02:15` equals `10:55`. Check the same sentence against the Recorder transcript if you exported it. Correct the time in your working transcript and record the original playback position beside the change. Replay names, room numbers, and dates the same way; leave an unclear word marked for another listen instead of filling it from context. The [editing guide](/blog/edit-an-audio-transcript/) covers how to mark uncertain passages.

## Keep a log beside the files

A short log connects the Recorder entry, the exported files, and any browser transcript. Replace the fields with your own details:

```text
Recording title in Recorder:
Recorded on (date and time):
Source: built-in microphone / external microphone / Chromebook audio
Exported to (folder and filename):
Exported transcript included: yes / no
Length and file size:
Split clips (ranges in original):
Route: Recorder transcript / Dictator Studio
Model (browser route):
Names, dates, numbers confirmed:
Unclear passages and original timestamps:
Saved transcript file:
```

Keep the exported audio until the checked transcript has been shared or filed. If the recording contains details your audience does not need, make a separate copy first; the [redaction guide](/blog/redact-a-transcript-before-sharing/) shows which details to remove and how to verify the edited file.

## Sources

- [Google Chromebook Help: Record audio and sounds on your Chromebook with Recorder](https://support.google.com/chromebook/answer/15612685)
- [Dictator.bot README: models, formats, limits, and browser processing](https://github.com/rusakoff/dictator/blob/main/README.md)
- [Dictator.bot audio limits and decoding checks](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
- [Dictator.bot English interface labels](https://github.com/rusakoff/dictator/blob/main/src/lib/i18n.ts)
- [Dictator.bot transcript storage](https://github.com/rusakoff/dictator/blob/main/src/lib/records.ts)
