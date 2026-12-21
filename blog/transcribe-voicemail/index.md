---
slug: "transcribe-voicemail"
title: "How to transcribe a voicemail"
description: "Read the built-in voicemail transcript, save the audio, and create a checked text copy in your browser without uploading the message."
excerpt: "Start with the transcript already in your phone or carrier app, then save the audio when you need an editable copy. Check names, callback numbers, dates, and conditions against the recording before acting on the message."
coverAlt: "A white voicemail cassette sends a waveform toward a white transcript page with one lime line."
cover: "/blog-images/transcribe-voicemail/cover.webp"
category: "Guides"
date: "2026-12-21"
published: true
featured: false
related:
  - transcribe-phone-call-recording
  - edit-an-audio-transcript
---

A missed call notification tells you that someone tried to reach you. The voicemail holds the details: a callback number, a deadline, a change to an appointment, or a request that needs an answer. Built-in voicemail transcripts can save a listen, but they may be missing or wrong. Save the audio when the message matters and check the text against it.

Before you share a voicemail or its transcript, check the rules that apply to you and your organization. A voicemail can contain personal or confidential information, and a text copy is easier to forward than the audio.

## Check the built-in voicemail transcript first

The fastest option is already on the phone or in the calling app. Availability depends on the device, carrier, and account type.

### iPhone

Apple's iPhone User Guide says a voicemail transcription appears in the bottom half of the screen when you open a message in the Phone app. Open Phone, choose Voicemail (or Calls and then the voicemail entry, depending on the layout), and tap the message. Play the audio if the transcript is blank or seems incomplete.

Apple also provides a share control for a message. Use it to send the voicemail to a destination you can open later, then play the saved item to confirm the audio arrived. Messages stay in the Phone app until you delete them, unless your carrier erases them or they are stored in iCloud. Save anything you need before changing SIM cards or deleting the message.

### Android with the Phone by Google app

Google's Phone app help says visual voicemail appears in the Voicemail tab only on supported devices and carriers. To turn it on, open Phone, tap More options, then Settings, then Voicemail, and enable Visual voicemail.

The same help page lists the steps to share the audio: open the Voicemail tab, expand the message, tap Send to, and choose the app where you want to save or send it. Some carriers and devices also offer voicemail transcription. Where it is available, enable it in Phone > More options > Settings > Voicemail > Voicemail transcription. Google's help says transcription availability varies by provider and country, and on Android it covers English and Spanish.

Google's help also notes two privacy details. Turning off voicemail transcription deletes the recordings and transcriptions from the Phone app, so save the audio first if you need it. Donating voicemail transcripts for product improvement is a separate option; Google says donated messages may be reviewed by humans without being associated with your phone number or Google Account.

### Google Voice

Open voice.google.com, select Voicemail, and click a message. Google Voice lets you read the voicemail transcript or play the recording. Google warns that voicemail transcripts may be incorrect or missing.

If you need a lasting copy of the audio, Google Voice Help says exported Voice data includes voicemails and voicemail transcripts. The export includes data that has not been deleted, and work or school accounts may not be able to download some data. Check the archive before deleting the original message.

## Save the audio before editing the text

A built-in transcript is convenient for a quick read. An editable copy is better when you need to correct a number, quote the message, or attach it to a record. Use the platform steps above to save the audio, then confirm the file before transcribing it again.

Play the first and last few seconds of the saved file. Confirm that the message starts at the greeting or the caller's first word and that the ending is intact. Rename a working copy with the date and caller, for example `2026-12-21-voicemail-dr-lee.m4a`, and leave the original where the phone or carrier put it.

Dictator.bot accepts MP3, WAV, M4A, OGG, WebM, FLAC, and AAC files up to 64 MB and 10 minutes per file. If a saved voicemail is in another format or will not open in the browser, convert a copy to WAV or MP3. The [audio file guide](/blog/audio-file-to-text/) covers format checks, and the [long recording guide](/blog/transcribe-long-audio/) covers splitting a file over the limit. Most voicemails are short, but a saved greeting or forwarded message can run longer.

## Transcribe the saved voicemail in the browser

1. Open [Dictator Studio](/studio/) and choose **Attach audio**. Select the saved voicemail and check the filename in the composer.
2. Choose **Spoken language** if you know the language of the message. **Auto-detect** compares languages using up to the first 30 seconds, so a short greeting can affect the result. The [bilingual recording guide](/blog/transcribe-bilingual-audio/) covers messages that switch languages.
3. Pick a model. Whisper Tiny is a multilingual option that downloads about 41 MB on first use. For an unclear caller or a noisy connection, use **Try another model** on a short excerpt before running the full message. The [Tiny and Base comparison](/blog/whisper-tiny-vs-base/) describes a short test.
4. Press **Transcribe**. The first run downloads the model into the browser. The audio stays on your device, and a Web Worker processes it locally. The [on-device guide](/blog/on-device-transcription/) explains what is stored.
5. Replay the voicemail while the transcript is open. Use **Edit transcript** and **Save** for corrections, then use **Download transcript** to keep a TXT copy named after the recording.

Dictator.bot keeps transcripts in the browser's local site storage for your chat history. Export any text you need before clearing site data or switching browsers. The [browser transcript guide](/blog/save-browser-transcripts/) shows how to verify the saved file.

## Check the details a voicemail usually contains

Listen for the parts that change what you do next. A name or number that sounds close can send a reply to the wrong person or date.

- Callback number: replay it digit by digit and compare it with the caller ID or a contact record.
- Names and organizations: check spelling against an email, website, or existing contact.
- Dates, times, and time zones: confirm the day and the deadline, especially around weekends and holidays.
- Amounts and reference numbers: read each digit and unit back from the audio.
- Conditions: words such as "before", "only", "unless", and "not" can change the request.
- Next step: write down what the caller asks you to do and by when.

This example is invented to show the check. Suppose the audio says, "Please call me back at extension 4-1-7 before noon on Thursday about the invoice for order 2-0-9." A draft that reads "extension 417 before noon on Tuesday" changes two facts. Replay that passage, correct both from the audio, and mark any word you still cannot hear with a timestamp or a note.

When a word remains unclear after two listens, keep a placeholder instead of guessing. The [transcript editing guide](/blog/edit-an-audio-transcript/) explains how to mark unclear speech, and the [quote verification guide](/blog/verify-a-quote-against-a-recording/) covers checking a passage you plan to publish.

## Keep a voicemail log

A short header records which message the text belongs to and what you checked. Replace the fields with your own details:

```text
Voicemail log
Received (date and time, with time zone):
Source app or carrier:
Caller number:
Caller name:
Audio file:
Duration:
Transcript:
Checked against audio by:
Check date:
Unclear passages and timestamps:
Requested action:
Deadline:
```

Keep the log beside the audio and the exported TXT. If the message contains personal information and you need to pass it to someone else, make a [redacted copy](/blog/redact-a-transcript-before-sharing/) first. A voicemail is a saved message rather than a call recording; if you are working with a recording of a conversation instead, use the [phone call recording guide](/blog/transcribe-phone-call-recording/).

## Sources

- [Apple iPhone User Guide: Check your voicemail on iPhone](https://support.apple.com/guide/iphone/check-voicemail-iph003dae603/ios)
- [Google Phone app Help: How to check your voicemail](https://support.google.com/phoneapp/answer/2811844?hl=en)
- [Google Voice Help: Check your voicemail in Google Voice](https://support.google.com/voice/answer/168515?hl=en)
- [Google Voice Help: Export your data from Voice](https://support.google.com/voice/answer/10130510?hl=en)
- [Dictator.bot README: models, formats, limits, and browser processing](https://github.com/rusakoff/dictator/blob/main/README.md)
- [Dictator.bot audio limits and decoding checks](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
- [Dictator.bot English interface labels](https://github.com/rusakoff/dictator/blob/main/src/lib/i18n.ts)
- [Dictator.bot transcript storage](https://github.com/rusakoff/dictator/blob/main/src/lib/records.ts)
