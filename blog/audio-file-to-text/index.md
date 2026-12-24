---
slug: "audio-file-to-text"
title: "How to convert an audio file to text"
description: "Transcribe an MP3, WAV, or M4A file in your browser. Check file limits, choose the spoken language, and download a clean TXT transcript."
excerpt: "Turn an MP3, WAV, or M4A recording into an editable transcript. Check the names and numbers against the audio before copying the text or saving a TXT file."
coverAlt: "A waveform leaves an audio file and becomes four lines of text."
category: "Guides"
date: "2026-12-03"
related: ["edit-an-audio-transcript", "transcribe-iphone-voice-memos"]
published: true
featured: true
order: 10
cover: "/blog-images/audio-file-to-text/cover.webp"
---

Play the first few seconds of the file before you open a transcriber. Check that you can hear the person you want to transcribe. It is easy to pick the wrong version when a phone has saved an original memo, a trimmed copy, and a forwarded attachment with similar names.

## Check that your browser can open the file

MP3, WAV, and M4A are good formats to try first. Dictator.bot uses your browser’s audio decoder, so compatibility depends on how the file was encoded. An M4A file from your phone may play while a file with the same extension from another recorder fails. Renaming a file extension leaves the encoding unchanged. If the recording is still inside Windows Sound Recorder, the [Windows Sound Recorder transcription guide](/blog/transcribe-windows-sound-recorder/) shows how to locate and copy the M4A file. If it is in the Recorder app on a Chromebook, the [Chromebook transcription guide](/blog/transcribe-chromebook-recording/) covers the built-in transcript and audio export. On a Sony IC recorder, the [Sony voice recorder guide](/blog/transcribe-sony-voice-recorder/) shows how to copy the file from the REC_FILE folder before transcribing. If the speech is still on a cassette, capture each side to WAV first with the [guide to transcribing a cassette tape](/blog/transcribe-cassette-tape-to-text/).

Dictator.bot accepts files up to 64 MB and recordings up to 10 minutes. A small compressed file can still exceed the duration limit. Split a longer recording at a natural break and name the parts in order. Save the original, especially if you need to verify a quote against its original playback time later. Follow the [guide to transcribing a long recording in sections](/blog/transcribe-long-audio/) to choose the cuts and join the text without losing the original timing.

Voice notes exported from messaging apps often arrive as an Ogg Opus file with an `.opus` extension. See [how to transcribe a WhatsApp voice message](/blog/transcribe-whatsapp-voice-message/) for the `.ogg` copy step and a downloadable sample.

| What you see | What to try |
| --- | --- |
| The attachment is empty | Download the full recording to your device and select that copy. |
| The browser cannot decode it | Export a fresh MP3 or standard PCM WAV from an editor that can play the original. |
| The file is larger than 64 MB | Split it or export a smaller copy. Check the duration separately. |
| The audio is longer than 10 minutes | Make shorter clips and keep a note of each clip’s starting point. |

## Transcribe the recording in your browser

1. Open [Dictator Studio](/studio/) and use **Attach audio** to select the file. On desktop you can also drop the file into the composer. Confirm the attached filename before continuing.
2. Select the language spoken in the recording if you know it. Auto-detect looks at up to the first 30 seconds, which can include a different-language introduction. Dictator.bot produces the transcript in the source language.
3. Choose **Whisper Tiny** for the smaller initial download. Use **Transcribe** to start. Your browser may spend time fetching the model on the first run, then decoding and transcribing the recording.
4. Review the result while the audio player is available. Use **Edit transcript** and **Save** for corrections, then **Copy transcript** or **Download transcript** to take the result into another app.

If you use Microsoft 365 and want the transcript inside a Word document, [Word's Transcribe pane](/blog/transcribe-audio-to-text-in-word/) accepts WAV, MP4, M4A, and MP3 uploads and saves the audio in OneDrive; that guide covers its account requirements and monthly quota.

On a mixed-language recording, split at a language change when there is a clear boundary and transcribe each part with its own setting. For an iPhone recording still inside Apple’s recorder, follow the steps for [saving a Voice Memo to Files](/blog/transcribe-iphone-voice-memos/).

Attaching an existing file uses the file picker. If you switch to **Record** and get a permission error or silence, [check the browser microphone](/blog/browser-microphone-not-working/) before making another recording.

## Sort out a rough first pass

If the text consistently looks like a different language, replay the opening and confirm the language setting. Start again with the correct language selected. When only a few terms are wrong, replay those sentences and check the spellings against a calendar invitation, meeting agenda, or the document discussed in the recording.

If Tiny misses whole phrases, try Base on a short representative clip before rerunning a long recording. Low volume, background music, and overlapping speakers can cause trouble for either model. A clean copy of the recording, when available, gives the transcriber more usable speech to work with.

## Save text you can find and verify later

Give the TXT file a name that points back to the audio, such as **2026-12-03-planning-call-part-01**. For a split recording, keep the same stem and part number on both the audio and text. If you combine the transcripts, mark where each part begins so someone else can find the matching passage.

Do one final pass over details that have consequences, such as a date, an amount, or who agreed to do something. The [transcript editing guide](/blog/edit-an-audio-transcript/) shows how to mark an unclear phrase and preserve the original wording of a quote.

## Sources

- [Web Audio specification on decoding audio files](https://webaudio.github.io/web-audio-api/#dom-baseaudiocontext-decodeaudiodata)
- [OpenAI Whisper model card and recognition limitations](https://github.com/openai/whisper/blob/main/model-card.md)
