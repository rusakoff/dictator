---
slug: "transcribe-pixel-recorder-audio"
title: "How to transcribe a Google Pixel Recorder recording"
description: "Find the transcript already available in Pixel Recorder, or share an audio file and transcribe it in your browser."
excerpt: "Open the recording’s Transcript tab to check what Recorder already captured. For a second pass in a browser, share the recording as an audio file and attach that file to Studio."
coverAlt: "A phone sending an audio file to a folder"
cover: /blog-images/transcribe-pixel-recorder-audio/cover.webp
category: Guides
date: "2026-12-15"
published: true
featured: false
related:
  - audio-file-to-text
  - on-device-transcription
---

Open the recording inside the Recorder app and play the first few seconds. Check that you have the right take. The transcript and the audio are two different things you can share from Recorder, so decide which one you need before opening the share menu.

If you recorded on a Samsung Galaxy phone instead, the [Samsung Voice Recorder guide](/blog/transcribe-samsung-voice-recorder/) covers its Transcript Assist view and Voice file export.

## Check the existing transcript

Tap **Transcript** within the recording if that view is available. If the text already covers the language and words you expect, use Recorder’s transcript sharing option. Google documents sharing an individual recording as text or audio, and certain options depend on the phone and app version. Review any names or times against the audio before using the exported text in notes.

If you want to compare the words with a different model, share the audio file for the next step. A text export would give Studio no audio to listen to. A shared recording link can also have different access settings than a file you transfer yourself.

## Share a copy of the audio file

1. In Recorder, select and hold the recording you want to send.
2. Tap **Share**, choose **File**, and then choose **Audio**.
3. Use a destination in the Android share sheet where you can access the audio. If you are switching devices, use a transfer method that is permitted for the recording.
4. Open the copied file and play both the beginning and the end. Keep the original in Recorder until the copied version and transcript have been checked.

Google also offers a share-as-link option for some recordings. When the material is private, use your approved transfer method and confirm who can access any destination you choose. [See what stays on the device when transcription runs in a browser](/blog/on-device-transcription/).

## Transcribe the saved file in your browser

Open [Dictator Studio](/studio/) on the device that has the file. Choose **Attach audio**, select the file, and press **Transcribe**. You can choose a supported spoken language when using a multilingual model. If the file plays in your usual player but the browser cannot decode it, save a compatible audio copy from an editor. The [audio-file guide](/blog/audio-file-to-text/) explains format, size, and duration checks.

Leave time for the first model download. When the result comes back, check a sentence that matters and compare it with the original. Use **Download transcript** to preserve the browser result alongside the Recorder text if you are comparing them.

## Sources

- [Google Pixel support on saving and sharing Recorder audio and transcripts](https://support.google.com/pixelphone/answer/16267696?hl=en)
- [Google Pixel support on viewing and editing Recorder transcripts](https://support.google.com/pixelphone/answer/16267698?hl=en)
- [Dictator.bot browser audio decoding and limits](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
