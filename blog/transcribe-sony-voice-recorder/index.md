---
slug: "transcribe-sony-voice-recorder"
title: "How to transcribe a Sony voice recorder recording"
description: "Copy a Sony IC recorder recording to your computer, check its format and size against Dictator.bot's limits, and transcribe it locally in the browser."
excerpt: "Connect the Sony IC recorder by USB, copy the recording from the REC_FILE folder, and transcribe the MP3 or WAV in Dictator Studio. Check names, dates, and numbers against the original."
coverAlt: "A white handheld voice recorder connects by USB to a laptop while its waveform becomes a white transcript page with one lime line."
cover: /blog-images/transcribe-sony-voice-recorder/cover.webp
category: Guides
date: "2026-12-23"
published: true
featured: false
related:
  - audio-file-to-text
  - transcribe-long-audio
---

Sony's Transcription Playback Mode slows a recording down on the IC recorder and helps you search a point for manual typing. It does not create a text file. To get a transcript you can edit and save, copy the audio to a computer first, then run it through a transcriber.

The menus and folder names here follow Sony's help guide for the ICD-UX570 and ICD-UX570F. Other Sony IC recorder models use similar folders, but check your model's help guide if the menus or connector differ.

## Copy the recording from the IC recorder

The ICD-UX570 has a slide-out USB connector and mounts as a drive called **IC RECORDER**. Sony's help guide describes the same direct connection for Windows and Mac.

1. Slide the USB lever on the side of the recorder to push out the USB connector, then plug it into a USB port on a running computer.
2. Open **IC RECORDER** (or **MEMORY CARD** if the recording is on a microSD card) in File Explorer or Finder. The recorder display shows **[Connecting]** when it is detected.
3. Open the **REC_FILE** folder. Sony's guide places recorded files in that folder; the default recording folder inside the recorder is **FOLDER01**.
4. Find the file you recorded and copy it to a local folder you can reach. Drag and drop works for files and folders, according to Sony's copying steps.
5. Play the copied file from beginning to end before you clear anything on the recorder. When the copy is done, use the computer's eject or safely remove control before unplugging the recorder.

Keep the original on the recorder until the copied file plays outside the recorder's folder. If only the recorder's built-in speaker has played the take so far, listen to the copy on the computer for dropouts or noise that could change a name or a number.

## Check the recording mode, file size, and length

The ICD-UX570 records in four modes, selected under **[Settings] > [Recording Settings] > [REC Mode]**: LPCM 44.1 kHz/16-bit stereo, MP3 192 kbps stereo (the default), MP3 128 kbps stereo, and MP3 48 kbps mono. Sony's technical specifications list `.wav` for LPCM and `.mp3` for MP3 among the compatible file formats.

Dictator.bot accepts MP3, WAV, M4A, OGG, WebM, FLAC, and AAC files up to 64 MB and recordings up to 10 minutes per file. The size estimates below are calculated from the bitrates, not from a Dictator.bot test:

| ICD-UX570 recording mode | File type | Approximate size for 10 minutes | Result in Dictator.bot |
| --- | --- | --- | --- |
| LPCM 44.1 kHz/16-bit stereo | `.wav` | 105.8 MB | Too large for the 64 MB limit |
| MP3 192 kbps stereo (default) | `.mp3` | 14.4 MB | Fits both limits |
| MP3 128 kbps stereo | `.mp3` | 9.6 MB | Fits both limits |
| MP3 48 kbps mono | `.mp3` | 3.6 MB | Fits both limits |

A stereo LPCM recording needs to be cut into shorter clips to stay under 64 MB. Six minutes of 44.1 kHz/16-bit stereo PCM is about 63.5 MB. Keep a little margin below both limits; the [long recording guide](/blog/transcribe-long-audio/) covers choosing cuts and joining the text.

If you still need to record the event, choose MP3 mode before you start another long take. It keeps a 10-minute meeting or interview well under the size limit. The [audio file guide](/blog/audio-file-to-text/) covers format checks, and the [WAV vs MP3 guide](/blog/wav-vs-mp3-for-transcription/) explains the tradeoff between the two formats.

## Split a long recording and keep its start times

This example is invented and is not a Dictator.bot test result. Suppose a 14-minute staff meeting was recorded in MP3 192 kbps. The file is about 20 MB, so size is fine, but it is longer than 10 minutes. Cut it at a pause into two clips and write down where each one starts:

| Clip file | Range in the original |
| --- | --- |
| `sony-meeting-01.mp3` | `00:00–08:15` |
| `sony-meeting-02.mp3` | `08:15–14:00` |

A phrase 3 minutes 10 seconds into `sony-meeting-02.mp3` is at `11:25` in the original recording, because `08:15` plus `03:10` equals `11:25`. Dictator.bot starts the transcript timer at `00:00` for each attached file, so keep the clip ranges in your notes when you combine the text.

For a stereo recording of two people on separate microphones, you can also [split the left and right channels](/blog/split-stereo-interview-audio/) and transcribe each speaker's track separately. Keep the shared starting point so the two transcripts still line up.

## Transcribe the copied file in Dictator Studio

Open [Dictator Studio](/studio/) in a browser on the computer that has the copied file.

1. Select **Attach audio** and choose the recording from your local folder. You can also drop the file into the composer on desktop.
2. Check the **Spoken language** setting. If you choose a multilingual model and know the language, pick it explicitly. **Auto-detect** compares languages using up to the first 30 seconds, so a greeting in another language can change the choice.
3. Pick a model. **Whisper Tiny** is about 41 MB and supports multiple languages; **Whisper Base** is about 77 MB. English recordings can use the smaller **Whisper Tiny.en** (41 MB) or **Moonshine Tiny** (28 MB). The [Whisper Tiny vs Base guide](/blog/whisper-tiny-vs-base/) explains the comparison.
4. Select **Transcribe**. The first use of a model downloads its files to the browser; later runs can reuse cached files when browser storage is available. The audio stays on your device and a Web Worker processes it locally. The [on-device transcription guide](/blog/on-device-transcription/) explains what is downloaded and stored.
5. When the transcript appears, select **Edit transcript**, correct any words you can check, and select **Save**. Use **Download transcript** to keep a TXT copy named after the recording.

Dictator.bot keeps transcript history in the browser's local site storage. Export the text before clearing site data or switching browsers; the [browser transcript guide](/blog/save-browser-transcripts/) shows how to verify the saved TXT file. If the model cannot open a valid recording, the [audio file guide](/blog/audio-file-to-text/) lists the format and decoding checks.

## Check names, dates, and numbers against the recording

Sony's transcription playback mode is useful here even after the automatic transcript exists: you can slow a passage on the recorder or in a computer player and listen again. Replay any word that changes the meaning of the note, especially a person's name, a date, an amount, a room number, or a commitment.

Do not fill an unclear word from context. Mark it and listen again, or leave the gap visible for the person who knows the recording. The [transcript editing guide](/blog/edit-an-audio-transcript/) explains how to flag unclear speech. For a quotation you plan to publish, the [quote verification guide](/blog/verify-a-quote-against-a-recording/) covers checking the exact wording and attribution.

## Keep a recording log

A short log beside the audio and transcript records where the file came from and what you checked. Replace the fields with your own details:

```text
Recording name:
Source: Sony IC recorder (model):
Recording mode: LPCM / MP3 192 / MP3 128 / MP3 48
Copied from folder:
Copied to:
File format and size:
Length:
Split clips (ranges in original):
Route: Dictator Studio
Model and language:
Names, dates, numbers confirmed:
Unclear passages and original timestamps:
Exported transcript file:
```

Keep the original recorder file and the checked transcript until the copy has been shared or filed. If the recording contains personal details your audience does not need, make a separate checked copy first; the [redaction guide](/blog/redact-a-transcript-before-sharing/) shows which details to remove and how to verify the edited file.

## Sources

- [Sony Help Guide: ICD-UX570 / ICD-UX570F, Copying files from the IC recorder to a computer](https://helpguide.sony.net/icd/u57/v1/en2/contents/TP0002410916.html)
- [Sony Help Guide: ICD-UX570 / ICD-UX570F, Connecting the IC recorder to a computer](https://helpguide.sony.net/icd/u57/v1/en2/contents/TP0002410985.html)
- [Sony Help Guide: ICD-UX570 / ICD-UX570F, Structure of folders and files](https://helpguide.sony.net/icd/u57/v1/en2/contents/TP0002410919.html)
- [Sony Help Guide: ICD-UX570 / ICD-UX570F, Selecting the recording mode (REC Mode)](https://helpguide.sony.net/icd/u57/v1/en2/contents/TP0002410885.html)
- [Sony Help Guide: ICD-UX570 / ICD-UX570F, Technical specifications](https://helpguide.sony.net/icd/u57/v1/en2/contents/TP0002426582.html)
- [Sony Help Guide: ICD-PX370, Using the transcription playback mode](https://helpguide.sony.net/icd/p37/v1/en/contents/TP0001155443.html)
- [Dictator.bot README: models, formats, limits, and browser processing](https://github.com/rusakoff/dictator/blob/main/README.md)
- [Dictator.bot audio limits and decoding checks](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
- [Dictator.bot English interface labels](https://github.com/rusakoff/dictator/blob/main/src/lib/i18n.ts)
- [Dictator.bot transcript storage](https://github.com/rusakoff/dictator/blob/main/src/lib/records.ts)
