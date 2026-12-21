---
slug: "transcribe-phone-call-recording"
title: "How to transcribe a phone call recording"
description: "Find the call recording your phone or call app saved, split calls longer than ten minutes, and transcribe and check the audio locally in your browser."
excerpt: "A call log shows that a call happened. The audio lives somewhere else. Find the saved recording first, keep the original, and check names, numbers, and commitments against the speakers before sharing a transcript."
coverAlt: "A white telephone handset sends a waveform toward a white transcript page with one lime bar."
cover: "/blog-images/transcribe-phone-call-recording/cover.webp"
category: "Guides"
date: "2026-12-21"
published: true
featured: false
related:
  - transcribe-long-audio
  - transcribe-iphone-voice-memos
---

A call log records a number and a time. The audio lives somewhere else, if the call was recorded at all. Check where your phone or calling app put the recording before you look for a transcriber, and play the file before you trust its name.

Recording laws and workplace policies vary. Get the consent required where the call happens, and check your organisation's rules before recording or sharing the audio.

## Find the call recording file

The path depends on which app placed the call and who recorded it. Check the app that handled the call first, then look in the phone's file storage or a connected computer if the recording is not in the app.

Apple's iPhone User Guide says a recorded call is saved in the **Call Recordings** folder in Notes. Both participants hear an audio notice during recording, and call recording availability varies by region and language. Open the note and tap the recording. On supported devices and languages, Notes also shows a transcript; Apple says it may take time to appear and should be checked for accuracy. Use the share control to **Save Audio Files** or **Share Audio** when you want the audio file itself.

Google's help page says Google Voice recordings appear in the **Calls** tab, where a recording can be downloaded to a computer from the menu at the end of the call entry. Google Voice plays an announcement when recording starts and stops. The same page notes that recording a call without the consent of all participants may not be legal in some jurisdictions.

On Android, call recording is not part of one shared menu. Where it exists, it comes from the phone maker's dialer, the carrier, or a separate recorder app. Open that app's recording list or the Files app, find the entry with the right date and number, and use its share or export action to save a copy.

If you only need the gist and the iPhone transcript is available, read it in Notes first. For an editable copy, a language or region without the built-in transcript, or a second model's view, export the audio and continue below. Memos recorded outside the Phone app follow a different path. A message someone left you is stored separately from a call recording; for that case, see [how to transcribe a voicemail](/blog/transcribe-voicemail/).

## Check the exported file before transcribing

Play the first few seconds and the last few seconds of the exported recording. Confirm that it starts where you expect, includes both sides of the conversation, and is audible enough to check later. Rename a working copy with the date and a short label, for example `2026-12-21-call-notes.m4a`, and leave the original file untouched.

Dictator.bot accepts MP3, WAV, M4A, OGG, WebM, FLAC, and AAC files up to 64 MB and ten minutes per file. A recorder may write another format, such as AMR, or the browser may fail to decode a file that plays in the phone's player. In that case, export a plain WAV or MP3 copy from an audio editor, or use FFmpeg on a copy:

```sh
ffmpeg -n -i call.amr -ac 1 -ar 16000 call.wav
```

This command rewrites the input as mono 16 kHz PCM WAV. Use it when your browser cannot decode the original, and keep the original recording beside the working copy. Check the result before attaching it:

```sh
ffprobe -v error -show_entries format=duration,size:stream=codec_name,sample_rate,channels -of default=noprint_wrappers=1 call.wav
```

Confirm the reported duration is under 600 seconds and the size is under 64 MB. If either value is above the limit, split the recording into shorter clips at pauses. Play a few seconds across each cut to check that no sentence was lost.

## Split a long call and keep the offsets

A call recording often runs longer than the ten-minute limit. Export sections at natural pauses and write down the start time of every section in the original file. The [long recording guide](/blog/transcribe-long-audio/) explains how to choose cuts and join the text without losing playback times.

This clip plan is invented for a 24-minute call. Use pauses in your own recording rather than these exact times:

| Clip | Range in the original call | Section |
| --- | --- | --- |
| `call-01` | `00:00-08:12` | Greeting, purpose, first update |
| `call-02` | `08:12-16:15` | Main discussion and figures |
| `call-03` | `16:15-24:00` | Decisions, next steps, goodbye |

Suppose a line appears at `01:08` in `call-02`. Since that clip starts at `08:12` in the original, the line belongs at `09:20` in the full call (`08:12 + 01:08`). Add the clip start to every local timestamp you plan to hand to another person. If you have not exported the clips yet, note the ranges now and keep the original file beside them.

## Transcribe the recording in Dictator Studio

1. Open [Dictator Studio](/studio/) and choose **Attach audio**. Select the recording or its first clip, and check the filename in the composer.
2. Choose **Spoken language** if you know the language of the call. **Auto-detect** compares languages using up to the first 30 seconds, so a short greeting or hold message can affect the result. The [bilingual recording guide](/blog/transcribe-bilingual-audio/) covers calls with more than one language.
3. Pick a model. Whisper Tiny is a multilingual option that downloads about 41 MB on first use. For recurring names or a noisy connection, use **Try another model** on a short excerpt before running the whole call. The [Tiny and Base comparison](/blog/whisper-tiny-vs-base/) describes a short test.
4. Press **Transcribe**. The first run downloads the model into the browser. The audio stays on your device, and a Web Worker processes it locally; the [on-device guide](/blog/on-device-transcription/) explains what is stored.
5. Replay the audio while the transcript is open. Use **Edit transcript** and **Save** for corrections, then use **Download transcript** to keep a TXT copy named after the recording.

Dictator.bot keeps transcripts in the browser's local site storage for your chat history. Export any text you need before clearing site data or switching browsers. The [browser transcript guide](/blog/save-browser-transcripts/) shows how to verify the saved copy.

## Check names, numbers, and commitments

A call transcript can be read by someone who was not on the call, or used months later to confirm what was agreed. Read it with the audio open and stop at details that change meaning. The [transcript editing guide](/blog/edit-an-audio-transcript/) covers how to mark corrections.

- People and organisations: caller names, job titles, company names, and phone numbers.
- Dates and amounts: delivery dates, prices, invoice numbers, and time zones.
- Commitments: who agreed to do what, and by when.
- Qualifiers: "not", "only", "until", and "if" can change the size of an agreement.
- Speaker attribution: mark who said each line when the speakers are clear. If two voices overlap or you cannot tell them apart, use an uncertain label and replay that passage; [labeling speakers](/blog/label-speakers-in-a-transcript/) explains how to record the doubt.

When a word remains unclear after two listens, mark the gap with the clip time. For a quotation you plan to publish, [verify the words against the recording](/blog/verify-a-quote-against-a-recording/). If the transcript will be shared outside the group that made the call, remove identifying details in a separate copy first.

## Keep a call transcript header

A short header records which call and audio file the text belongs to, and what has been checked. Replace the fields with your own details:

```text
Call date and time (with time zone):
Direction and source app:
Participants:
Recording file:
Export path:
Consent or recording notice:
Clip ranges:
  part-01:
  part-02:
Spoken language:
Model:
Checked against audio by:
Check date:
Unclear passages:
```

Keep the header and the original recording with the working copy. A checked transcript that points back to a named audio file is easier to correct than a pasted paragraph with no source. If the transcript will be shared outside the group that made the call, make a [redacted copy](/blog/redact-a-transcript-before-sharing/) before sending anything.

## Sources

- [Apple Support: Record and transcribe a call on iPhone](https://support.apple.com/guide/iphone/record-and-transcribe-a-call-iph57c6590e9/ios)
- [Google Voice Help: Record calls](https://support.google.com/voice/answer/115119?hl=en)
- [Dictator.bot README: models, formats, limits, and browser processing](https://github.com/rusakoff/dictator/blob/main/README.md)
- [Dictator.bot audio limits and decoding checks](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
- [Dictator.bot English interface labels](https://github.com/rusakoff/dictator/blob/main/src/lib/i18n.ts)
- [Dictator.bot transcript editing and download controls](https://github.com/rusakoff/dictator/blob/main/src/components/chat-turn.tsx)
- [Dictator.bot transcript storage](https://github.com/rusakoff/dictator/blob/main/src/lib/records.ts)
- [FFmpeg documentation](https://ffmpeg.org/ffmpeg.html)
- [FFprobe documentation](https://ffmpeg.org/ffprobe.html)
