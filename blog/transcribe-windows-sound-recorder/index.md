---
slug: "transcribe-windows-sound-recorder"
title: "How to transcribe a Windows Sound Recorder recording"
description: "Find the M4A file Windows Sound Recorder keeps in its app list, export a copy, check its length, and transcribe it in Word or locally in the browser."
excerpt: "Windows Sound Recorder has no transcription feature. Right-click the recording and choose Show in folder to get its M4A file, then use Microsoft Word with a Microsoft 365 subscription or attach the file to Dictator Studio for transcription in the browser."
coverAlt: "A white desktop microphone beside a computer monitor sends a waveform into a white transcript page with a pale lime file tab."
cover: /blog-images/transcribe-windows-sound-recorder/cover.webp
category: Guides
date: "2026-12-22"
published: true
featured: false
related:
  - audio-file-to-text
  - edit-an-audio-transcript
---

Open the recording in Sound Recorder and listen to the take before you export anything. Microsoft's Sound Recorder FAQ says recordings are stored within the Sound Recorder app, and uninstalling the app deletes them. Keep the app installed until you have a copy that plays outside it.

## Find the recording and copy the M4A file

1. Open Sound Recorder from Start. The app can record up to three hours in one file and adds each new recording to its list.
2. Play the take and confirm that it is the one you need. The app starts or stops with **Ctrl+R** and **Esc**, and **Space** pauses and resumes. Microsoft's FAQ documents these controls.
3. Right-click the recording and choose **Show in folder**. File Explorer opens with the file highlighted, as described in How-To Geek's guide to recording audio on Windows 11.
4. Copy the file to a folder you can reach, or leave it in place while you work. Sound Recorder saves recordings in M4A by default. You can pick another format under the three-dot menu, **Settings**, then **Recording Format**, though that setting affects new recordings.

If the app's menu does not offer a file location, use **Share** from the right-click menu and send the recording to a destination you can open, such as Mail or another installed app. Microsoft's FAQ lists that sharing route. Keep the original in Sound Recorder until the copy plays from beginning to end. Removing the app also removes the recordings it stores.

## Check the format, size, and length

M4A is accepted by Dictator.bot and by Microsoft Word's Transcribe pane, so a default Sound Recorder file can go straight into either route. Confirm two limits before you start.

| Check | What to do |
| --- | --- |
| Length | Dictator.bot accepts recordings up to 10 minutes per file. Sound Recorder can create files up to three hours long. |
| File size | Dictator.bot accepts files up to 64 MB. A long M4A can exceed that even when its audio is compressed. |
| Format | Keep the M4A copy. If a browser or editor cannot decode it, export a new MP3 or WAV from an audio editor that plays the file. |

For a recording longer than 10 minutes, split it at pauses into clips under the limit and write down the starting timestamp of each clip in the original file. The [long recording guide](/blog/transcribe-long-audio/) shows how to choose cuts, join the text, and map timestamps back to the full recording. If you plan to use Word's Transcribe pane, Microsoft does not list the same 10-minute per-file limit, so keep the full file when your account quota allows it.

## Option 1: Transcribe the M4A in Microsoft Word

Microsoft Word's Transcribe pane accepts `.m4a` uploads along with `.wav`, `.mp4`, and `.mp3`. It requires an active Microsoft 365 subscription, stores uploaded audio in the Transcribed Files folder in OneDrive, and includes 300 minutes of uploaded audio per month for Microsoft 365 subscribers. A Microsoft Copilot license raises that allowance to 30,000 minutes per month. Small details such as the supported browser and how speaker labels are edited are in the [Word transcription guide](/blog/transcribe-audio-to-text-in-word/).

Choose Word when the transcript should end up in a Word document and your account has the subscription and upload quota. If you do not have Microsoft 365, have used the monthly minutes, or want the audio processed on your device, use the browser route below.

## Option 2: Transcribe the M4A locally in the browser

1. Open [Dictator Studio](/studio/) on the Windows computer. Choose **Attach audio** and select the M4A file copied from Sound Recorder.
2. Check the **Spoken language** setting. You can choose the language if you know it, or leave **Auto-detect** on a multilingual model. Auto-detect compares languages from up to the first 30 seconds, so a brief greeting or second language at the start can affect the choice.
3. Pick a model and press **Transcribe**. The first use of a model downloads its weights into the browser; later runs can reuse cached files when browser storage is available. The audio stays on your device and a Web Worker processes it locally. The [on-device transcription guide](/blog/on-device-transcription/) explains what the browser downloads and keeps.
4. When the result appears, use **Edit transcript** and **Save** for corrections. Choose **Download transcript** to save a TXT file named after the recording.

Dictator.bot keeps transcript history in the browser's local site storage. Export the text before clearing site data or switching browsers; the [browser transcript guide](/blog/save-browser-transcripts/) describes how to verify the saved TXT file. If a clip is still over 10 minutes or 64 MB after copying, go back to the splitting step before attaching it.

## Check a drafted detail against the audio

The following example is invented to show the check and is not a Dictator.bot test result. Suppose a 14-minute Sound Recorder file is split into two clips for browser transcription: `sound-recorder-01` covers `00:00–09:05`, and `sound-recorder-02` covers `09:05–14:00`. The first draft of clip 2 says, "The inspection is Tuesday at 8:15, gate code 4271." Listening at `03:20` into clip 2 shows the speaker said "Tuesday at 8:50, gate code 4271." The time in the original recording is `12:25`, because `09:05` plus `03:20` equals `12:25`.

Correct the time in the transcript and note the original position beside the change. Replay any name, number, or instruction that remains unclear, and mark it for another listen instead of guessing. The [transcript editing guide](/blog/edit-an-audio-transcript/) covers how to flag unclear speech. For a passage you plan to publish, the [quote verification guide](/blog/verify-a-quote-against-a-recording/) shows how to check the exact wording and attribution.

## Keep a recording log

A short log beside the audio and transcript records where the file came from and what you checked. Replace the fields with your own details:

```text
Recording name:
Source: Windows Sound Recorder
Recorded on (date and time, with time zone):
Original location:
Copied to:
File format and size:
Length:
Split clips (ranges in original):
Route: Word / Dictator Studio
Model (browser route):
Names, dates, numbers confirmed:
Unclear passages and original timestamps:
Exported transcript file:
```

Keep the original Sound Recorder file and the transcript until the checked copy has been shared. If the recording contains personal details your audience does not need, make a separate checked copy first; the [redaction guide](/blog/redact-a-transcript-before-sharing/) shows which details to remove and how to verify the redacted file.

## Sources

- [Microsoft Support: Sound Recorder app for Windows: FAQ](https://support.microsoft.com/en-us/windows/apps/sound-recorder-app-for-windows-faq)
- [How-To Geek: How to Record Audio on Windows 11](https://www.howtogeek.com/how-to-record-audio-on-windows-11/)
- [Microsoft Support: Transcribe your recordings](https://support.microsoft.com/en-us/word/transcribe-your-recordings)
- [Dictator.bot README: models, formats, limits, and browser processing](https://github.com/rusakoff/dictator/blob/main/README.md)
- [Dictator.bot audio limits and decoding checks](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
- [Dictator.bot English interface labels](https://github.com/rusakoff/dictator/blob/main/src/lib/i18n.ts)
- [Dictator.bot transcript storage](https://github.com/rusakoff/dictator/blob/main/src/lib/records.ts)
