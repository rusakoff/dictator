---
slug: "transcribe-audio-to-text-in-word"
title: "How to transcribe audio to text in Microsoft Word"
description: "Upload a WAV, MP3, M4A, or MP4 file to Word's Transcribe pane, check Microsoft 365 and OneDrive requirements, and verify the transcript before sharing."
excerpt: "Microsoft Word can turn an uploaded recording into a speaker-separated transcript when you have an active Microsoft 365 subscription and a supported browser. Word stores the audio in OneDrive, so check the account requirements, the monthly upload quota, and the sharing settings before you add the text to a document."
coverAlt: "A white microphone sends sound waves past a lime upload arrow into a white document page with black transcript lines and halftone dots."
cover: /blog-images/transcribe-audio-to-text-in-word/cover.webp
category: "Guides"
date: "2026-12-22"
published: true
featured: false
related:
  - audio-file-to-text
  - on-device-transcription
---

Check the file format and your Microsoft account before you open Word. The Transcribe pane handles an existing recording and can separate speakers. Word's Dictate button is a different tool: it types text while you speak. For a recording you already have, start with a format Word accepts and an active Microsoft 365 subscription.

## Check whether Word can transcribe your file

Microsoft's support page lists Word for Microsoft 365, Word for the web, OneNote for Microsoft 365, and My Office for iPhone under Transcribe. Check these requirements before you upload:

| Requirement | What to check |
| --- | --- |
| Account | Microsoft's troubleshooting section says the Transcribe button requires an active Microsoft 365 subscription. |
| Upload format | Word accepts `.wav`, `.mp4`, `.m4a`, and `.mp3` files for upload. |
| Connection and browser | Transcribe needs an internet connection. For Word for the web, Microsoft requires the new Microsoft Edge or Chrome. |
| Desktop availability | The Word for Windows tab notes that the feature is currently available in Word for Microsoft 365 on Windows in Commercial Tenants, and that Government tenants use Word for the web. Word for desktop also requires optional connected experiences. |
| Monthly quota | Microsoft states a limit of 300 minutes of uploaded audio per month for Microsoft 365 subscribers, and 30,000 minutes per month for users with a Microsoft Copilot license. |
| Storage | Word saves uploaded and recorded audio to the Transcribed Files folder in OneDrive. |

If the Transcribe option is missing, confirm that you are signed into the account with the active subscription. Try Word for the web in Edge or Chrome if your desktop app does not show the feature. If you do not have Microsoft 365, or the recording falls outside the upload quota, skip to the browser workflow below.

## Upload a recording to Word's Transcribe pane

1. Sign in to Microsoft 365 and open a Word document. The support page documents Word for Microsoft 365 on Windows and Word for the web in Edge or Chrome.
2. On the Home tab, open the **Dictate** dropdown and select **Transcribe**.
3. In the Transcribe pane, select **Upload audio** and choose a `.wav`, `.mp4`, `.m4a`, or `.mp3` file.
4. Keep the Transcribe pane open while Word processes the file. Microsoft says transcription can take up to about the length of the audio, depending on your internet speed. You can switch tabs or applications and return to the pane later.
5. Open the Transcribed Files folder in OneDrive if you need to delete the audio. The transcript stays with the Word document until you remove it.

## Check the transcript against the audio

Microsoft's transcription service separates speakers and labels them "Speaker 1," "Speaker 2," and so on. Listen to a sample from each voice before you treat those labels as accurate.

1. Hover over a transcript section and select **Edit transcript section**.
2. Correct words from the audio, or change a speaker label. Use **Change all Speaker [x]** when the same speaker appears throughout the transcript, then select **Confirm** to save the edit.
3. Select a section's timestamp to play that moment. The transcript highlights as the audio plays, and you can change playback speed up to 2x.

This worked example is invented and is not a Dictator.bot test result. Suppose a 14-minute recording has two speakers. Word labels them Speaker 1 and Speaker 2. You hover over the first label, change Speaker 1 to "Maya," and choose Change all Speaker 1. At timestamp `06:18`, the draft reads "The review is on Tuesday the 4th." The audio says "Thursday the 14th." Select the timestamp, replay that section, correct the date, and confirm the edit. Both the day and the date change the claim, so both belong in a handoff list.

Leave the original audio in place until the transcript has been checked. Word stores only one transcript per document: selecting **New transcription** deletes the current transcript from the pane. Transcript sections you already added to the document remain there, but they are no longer in the pane.

## Add the transcript to the document and check sharing

Transcribe does not add the text to the page automatically. From the Transcribe pane, use **Add section to document** for one part or **Add all to document** for the full transcript. When you add the whole transcript, the document contains regular text and a hyperlink to the audio file.

Check who can reach that audio before you share the document. The Word file and the recording are separate items in OneDrive. Recipients can open the Transcribe pane with the document, but audio playback is unavailable to them by default. To enable playback, find the recording in OneDrive and use **Actions** > **Share** to add the recipient's email address, then share the Word document as usual. If the recipient does not need the recording, avoid granting access to it.

Keep a short handoff note with the document so the next reader knows what was checked:

```text
Recording name:
Word document:
Word app used: desktop / web
Upload date:
Audio file format:
OneDrive copy saved in:
Monthly upload minutes used:
Speakers relabelled:
Passages checked against audio (time and detail):
Sections added to document: full / selected
Audio playback shared with recipients: yes / no
```

If the recording contains personal details that your audience does not need, make a separate checked copy before sharing. The guide to [redacting a transcript before sharing](/blog/redact-a-transcript-before-sharing/) covers the steps.

## When to transcribe in the browser instead

Word is a good fit when you already use Microsoft 365 and want the transcript inside a Word document with access to OneDrive. The browser route is better when you do not have that subscription, have used the monthly upload quota, or want the audio processed on your device.

| What matters | Word's Transcribe | Dictator.bot in the browser |
| --- | --- | --- |
| Account | Active Microsoft 365 subscription | No sign-in for the browser tool |
| Audio location | Uploaded to the Transcribed Files folder in OneDrive | Stays on your device in the browser |
| Upload formats | `.wav`, `.mp4`, `.m4a`, `.mp3` | MP3, WAV, M4A, OGG, WebM, FLAC, AAC |
| Limits | 300 minutes of uploaded audio per month with Microsoft 365; 30,000 minutes with a Microsoft Copilot license | 64 MB and 10 minutes per file |
| Output | Editable transcript in Word; add it to the document | Editable transcript; copy or download a TXT file |

To use the browser workflow, open [Dictator Studio](/studio/), select **Attach audio**, choose the language spoken in the recording, and press **Transcribe**. Pick a multilingual model or an English-specific model from the picker. The first run downloads the model into the browser; later runs reuse it when browser storage is available. A Web Worker processes the audio locally, and the [on-device transcription guide](/blog/on-device-transcription/) explains what is stored.

When the transcript appears, use **Edit transcript** and **Save** for corrections, then **Download transcript** to keep a TXT copy named after the recording. Dictator.bot stores transcripts in the browser's local site storage, so export the text before you clear site data or switch browsers. The [browser transcript guide](/blog/save-browser-transcripts/) shows how to check the saved file. For files longer than ten minutes, split the audio at pauses and keep the start time of each clip; the [long recording guide](/blog/transcribe-long-audio/) shows how to join the text.

The [audio file guide](/blog/audio-file-to-text/) covers general format and decoding checks, and the [transcript editing guide](/blog/edit-an-audio-transcript/) explains how to mark unclear words and verify details.

## Sources

- [Microsoft Support: Transcribe your recordings](https://support.microsoft.com/en-us/word/transcribe-your-recordings)
- [Dictator.bot README: models, formats, local processing, and browser storage](https://github.com/rusakoff/dictator/blob/main/README.md)
- [Dictator.bot audio limits and decoding checks](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
- [Dictator.bot English interface labels](https://github.com/rusakoff/dictator/blob/main/src/lib/i18n.ts)
- [Dictator.bot transcript storage](https://github.com/rusakoff/dictator/blob/main/src/lib/records.ts)
