---
slug: "transcribe-whatsapp-voice-message"
title: "How to transcribe a WhatsApp voice message"
description: "Use WhatsApp's on-device transcript or save the .opus voice note, make an .ogg copy, and transcribe it locally in the browser."
excerpt: "If you only need the gist, turn on WhatsApp's voice message transcripts. For an editable copy or a language WhatsApp does not support, save the .opus file and transcribe it in Dictator.bot."
coverAlt: "A white chat bubble with a lime waveform bar points to a white transcript sheet."
cover: "/blog-images/transcribe-whatsapp-voice-message/cover.webp"
category: "Guides"
date: "2026-12-20"
published: true
featured: false
related:
  - audio-file-to-text
  - edit-an-audio-transcript
---

WhatsApp voice messages are short audio files, often only a few seconds long. You can read them with WhatsApp's own transcript on a phone, or save the audio and transcribe it in a browser tool such as Dictator.bot. The second route gives you an editable text file, works for languages that WhatsApp's feature does not support, and lets you compare models on the same recording.

## Use WhatsApp's built-in transcript first

WhatsApp's announcement says voice message transcripts are generated on the device, so the recording is not sent to WhatsApp for transcription. The help center says the feature is available only on certain devices and may not appear yet in your app.

1. Open **Settings**, then **Chats**, then **Voice message transcripts**.
2. Turn the feature on and choose the transcript language. WhatsApp may ask to download a language pack.
3. Long-press the voice message and tap **Transcribe**. The text appears below the message.

WhatsApp's help center lists common reasons a transcript can say "Transcript unavailable": the transcript language does not match the message, background noise hides words, or the message uses an unsupported language. The same built-in approach exists for [iPhone Voice Memos](/blog/transcribe-iphone-voice-memos/), with a different export path.

If you need a copy you can edit, search, or keep with the recording, save the audio file and continue below.

## Save the voice note as a file

The chat app does not show the same export menu on every platform. Look for a save, download, or share action on the voice message, then store the file in a folder you can reach from Files or Downloads.

- On a phone, long-press the message and check its menu or share sheet for **Save**, **Download**, or **Save to Files**. Labels vary by app version.
- On WhatsApp Web or Desktop, open the message menu or hover over the message and look for a download control.
- If the phone hides the file, open the Files app or connect the phone to a computer and search WhatsApp folders for a file ending in `.opus`. Android recordings often have names such as `PTT-20261220-WA0007.opus`.

Play the saved file before continuing. Confirm that it is the right voice message and that the speech is audible. Keep the original untouched and make later edits on a copy.

## Check the .opus file before uploading

WhatsApp voice notes commonly arrive as Ogg Opus files with an `.opus` extension. Ogg is the container and Opus is the audio codec inside it. The extension does not change the bytes or tell you whether your browser can decode the audio.

[Download the synthetic sample voice-note.opus](/blog-data/transcribe-whatsapp-voice-message/voice-note.opus) to see the format. We generated it with macOS `say` and FFmpeg's libopus encoder for this guide. It is not a recording from WhatsApp. The reference text is in [reference.txt](/blog-data/transcribe-whatsapp-voice-message/reference.txt). The sample lasts about nine seconds, well below Dictator.bot's ten-minute and 64 MB limits.

Inspect the file with FFprobe:

```sh
ffprobe -v error -show_entries format=format_name,duration,size,bit_rate:stream=codec_name,sample_rate,channels -of default=noprint_wrappers=1 voice-note.opus
```

The sample produced this output:

```text
codec_name=opus
sample_rate=48000
channels=1
format_name=ogg
duration=8.996750
size=25944
bit_rate=23069
```

The expected fields are `format_name=ogg` and `codec_name=opus`. In a hex viewer, an Ogg Opus file starts with the characters `OggS` and contains `OpusHead` in its header. If FFprobe reports a different codec or the file will not play, download the voice message from the chat again before spending time on transcription.

## Make the .opus file selectable in Dictator.bot

Dictator.bot's composer lists MP3, WAV, M4A, OGG, WebM, FLAC, and AAC. It does not list `.opus`. The app accepts a file when the browser labels it as an audio type or when its extension is on that list. If your browser reports the `.opus` file as audio, it may attach without changes. If the app shows "Choose a non-empty audio file.", make an `.ogg` copy.

Renaming a copy is enough because Ogg Opus is the same container and codec. Keep the original and create a new file with the `.ogg` extension:

```sh
cp PTT-20261220-WA0007.opus PTT-20261220-WA0007.ogg
```

On Windows, use `copy` in Command Prompt or rename a copy in File Explorer with file extensions visible. The included sample shows that copying changes only the filename:

```sh
cp voice-note.opus voice-note.ogg
shasum -a 256 voice-note.opus voice-note.ogg
```

```text
8878dc537d351bf7bf1004c364c58990b2b529015f55bbc95eb03d6e88a5ea08  voice-note.opus
8878dc537d351bf7bf1004c364c58990b2b529015f55bbc95eb03d6e88a5ea08  voice-note.ogg
```

The matching hashes confirm that the audio bytes did not change.

If the browser still cannot open the `.ogg` copy, convert a separate copy to standard WAV:

```sh
ffmpeg -i voice-note.ogg -ac 1 -ar 16000 voice-note.wav
```

In our test, FFprobe reported mono 16 kHz PCM WAV (`pcm_s16le`, 8.99 seconds). Use the WAV when your browser's decoder does not support Ogg Opus.

## Transcribe the file in Dictator Studio

1. Open [Dictator Studio](/studio/) and choose **Attach audio**. Select the `.ogg` or WAV working copy.
2. Choose the spoken language if you know it. Auto-detect compares languages from up to the first 30 seconds, so a greeting in another language can make it choose the wrong language. Selecting the spoken language explicitly avoids that.
3. Pick a model. Whisper Tiny downloads about 41 MB and is a reasonable first try for a short voice note. For English notes, Whisper Tiny.en (41 MB) or Moonshine Tiny (28 MB) are specialized alternatives. If words are missing or wrong, use **Try another model** on the same audio and compare; Whisper Base is 77 MB.
4. Press **Transcribe** and wait. The first run downloads the model into the browser, and later runs can reuse the cached files. Dictator.bot processes the audio in the browser and keeps the transcript in local site storage.
5. Listen to the original voice message while you read the result. Check names, numbers, addresses, and negations first. Use **Edit transcript** and **Save** for corrections, then **Copy transcript** or **Download transcript** to keep a TXT copy.

The [audio file guide](/blog/audio-file-to-text/) covers attachment checks and general limits. A voice message longer than ten minutes must be split before upload; the [long recording guide](/blog/transcribe-long-audio/) explains how to cut sections and map their times back to the original. If the transcript comes out in the wrong language after you choose one, follow the [wrong-language checklist](/blog/fix-transcript-in-wrong-language/). For unclear words or noisy recordings, see [how to edit a transcript](/blog/edit-an-audio-transcript/) and [clean noisy audio](/blog/clean-noisy-audio-for-transcription/). The [on-device transcription guide](/blog/on-device-transcription/) describes what stays in the browser and what is stored.

## Keep the right copy

WhatsApp's transcript is convenient when you only need to understand a message on your phone. Keep the audio file when you need to verify a quote, edit the wording, search a longer conversation, or run the same recording through another model. Store the `.opus` original and the `.ogg` or WAV working copy with a name that points back to the chat and date.

Before sharing a transcript, compare names and numbers with the audio. Remove details the recipient does not need in a separate copy; the [redaction guide](/blog/redact-a-transcript-before-sharing/) walks through that check. If you will clear site data later, export the text first as described in [saving browser transcripts](/blog/save-browser-transcripts/).

## Sources

- [WhatsApp Blog: Introducing Voice Message Transcripts](https://blog.whatsapp.com/introducing-voice-message-transcripts)
- [WhatsApp Help Center: How to turn voice message transcripts on or off](https://faq.whatsapp.com/241617298315321/)
- [WhatsApp Help Center: Can't see voice message transcript](https://faq.whatsapp.com/2014974829357105/)
- [RFC 7845: Ogg Encapsulation for the Opus Audio Codec](https://www.rfc-editor.org/rfc/rfc7845.html)
- [MDN: Audio codecs](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Audio_codecs)
- [MDN: BaseAudioContext.decodeAudioData()](https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/decodeAudioData)
