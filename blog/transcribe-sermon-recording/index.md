---
slug: "transcribe-sermon-recording"
title: "How to transcribe a sermon recording into checked notes"
description: "Export a sermon recording, split long services into clips under Dictator.bot's limits, transcribe locally in your browser, check Scripture references and names, and build timestamped sermon notes."
excerpt: "Turn a sermon recording into an editable transcript in your browser. Cut long services into clips of ten minutes or less, check Scripture references, names, and quotations against the audio, then reuse a timestamped notes template."
coverAlt: "An open white book on a lectern, a white microphone, a waveform, and a white notes page with black lines and a pale lime bookmark."
cover: /blog-images/transcribe-sermon-recording/cover.webp
category: Guides
date: "2026-12-23"
published: true
featured: false
related:
  - transcribe-long-audio
  - edit-an-audio-transcript
---

Ask the person who recorded the service which file is the final mix. A phone near the front, a soundboard export, and a livestream copy can all exist for the same Sunday, and they may start at different moments or pick up different voices. Work from the copy that carries the sermon clearly and leave the others unchanged.

## Confirm permission and select the part to keep

Check with the speaker or the recording team before making a public transcript. Some churches already have a rule for what goes into a published version. The transcription guide from Bethel Baptist Church, for example, keeps the sermon and closing prayer and leaves out the pastoral prayer because it can include personal details. Follow the rule that applies to your recording, and keep private prayer requests or counselling details out of a file you plan to share.

If the service file also contains music, announcements, or a full liturgy, select the section you need before splitting it. This keeps the clip plan shorter and makes a language setting easier to choose. Trim the audio to start just before the sermon begins, with a few seconds of room at each end.

Dictator.bot accepts MP3, WAV, M4A, OGG, WebM, FLAC, and AAC files. It applies two limits per file:

| Check | Limit in Dictator.bot |
| --- | --- |
| Length | 10 minutes per file |
| File size | 64 MB |

A compressed or small file can still be longer than ten minutes, so check the duration in the audio player as well as the file size. The [audio file guide](/blog/audio-file-to-text/) covers format and decoding errors if a file will not open.

## Cut the sermon into clips and record the start times

Make a copy of the recording and edit that copy in an audio editor. In Audacity, play the file and find the point where the sermon starts and where it ends. Select the range and use **File > Export Audio** with the export range set to **Current Selection**. The Audacity 4 manual calls this option **Export selected audio**. Keep the full service file unchanged so you can replay any passage later. [Audacity's export manual](https://manual.audacityteam.org/man/file_export_dialog.html)

For a sermon longer than ten minutes, cut at pauses in speech. Look for a break around eight or nine minutes so the current sentence can finish before the cut. Write down the exact start time of every clip in the trimmed sermon recording. If a sentence crosses a boundary, export a few seconds of overlap and keep one copy of the repeated words when you join the transcript.

The following clip plan is an invented example for a 31-minute 40-second sermon. Adjust the cuts to pauses in your recording:

| Clip | Range in the sermon recording | Section |
| --- | --- | --- |
| `sermon-01` | `00:00-09:10` | Opening, Scripture reading, first point |
| `sermon-02` | `09:10-18:20` | Second point and quotation |
| `sermon-03` | `18:20-27:30` | Third point and application |
| `sermon-04` | `27:30-31:40` | Closing prayer |

Audacity's label tracks can mark each range inside the project before you export it. You can use point and region labels as your clip list if you keep the label file with the project. [Audacity's label track manual](https://manual.audacityteam.org/man/label_tracks.html)

## Transcribe each clip in Dictator Studio

1. Open [Dictator Studio](/studio/) and choose **Attach audio**. Select the first clip and check the filename before continuing.
2. Set **Spoken language** if you know the language of the sermon. **Auto-detect** compares languages using up to the first 30 seconds, so a music intro or a greeting in another language can affect the choice. Trim the intro or select the language directly if that happens. The [wrong-language checklist](/blog/fix-transcript-in-wrong-language/) covers the correction steps.
3. Pick a model. The picker shows each model's languages and approximate download size. Whisper Tiny is a multilingual option that downloads about 41 MB on first use. English-only options are listed with their own sizes.
4. Press **Transcribe**. The first run downloads the model into the browser, and later runs can reuse cached files when browser storage is available. The audio stays on your device and a Web Worker processes it locally. The [on-device guide](/blog/on-device-transcription/) explains what is downloaded and stored.
5. When the draft appears, use **Edit transcript** and **Save** for corrections you can already make. Choose **Download transcript** to keep a TXT copy named after the clip. Repeat for the remaining clips.

Dictator.bot keeps transcripts in the browser's local site storage for the chat history. Export a TXT copy before clearing site data or switching browsers. The [browser transcript guide](/blog/save-browser-transcripts/) shows how to verify the saved file.

Check the first clip before running the rest. If the opening words are missing, the language is wrong, or a recurring name is mangled on every line, fix that on the first clip so you do not repeat the same problem across the sermon.

## Check Scripture references, names, and quotations

Read each draft with its audio clip open. Stop at every Scripture reference, name, place, date, and number. An automatic transcript can change a chapter or verse number, drop a negation, or normalize a quotation to sound more familiar than the speaker's actual wording.

Scripture citations need two separate checks. Confirm the book, chapter, and verse against the audio, then decide whether the speaker is quoting a translation directly or paraphrasing. Keep that difference in your notes instead of merging the two. The Bethel transcription guide recommends keeping a Bible open while proofreading because a quotation and a paraphrase need different treatment. If a speaker names a passage without giving the chapter and verse, add the reference only when your team's style allows editorial notes; otherwise keep the spoken wording and place the check in your own log.

Check people's names, church or organization names, and place names against the order of service, slides, or bulletin. For a passage you plan to publish as a quotation, use the [quote verification guide](/blog/verify-a-quote-against-a-recording/) to record the exact words and the original time. If a lay reader and the preacher both speak in the clip, the [speaker labeling guide](/blog/label-speakers-in-a-transcript/) explains how to mark voices without guessing about attribution. The [transcript editing guide](/blog/edit-an-audio-transcript/) shows how to flag a word you cannot resolve after two listens.

The following is an invented example, not a Dictator.bot test result. Suppose `sermon-02` starts at `09:10` in the original sermon recording. At `02:05` into that clip, the draft says "The letter to the Romans, chapter eight, verse twenty." Replaying the audio shows the speaker says "twenty-eight." The correction belongs at `11:15` in the original recording, because `09:10 + 02:05 = 11:15`. Change the transcript line and record the check in the notes log.

## Turn the checked transcript into sermon notes

Keep the checked transcript and the shorter notes in separate files or clearly separated sections. The transcript preserves the full wording. The notes give readers an outline, a list of passages, and the quotations you have verified.

Add each clip's start time to a local timestamp before moving it into the notes. A passage 42 seconds into `sermon-02` begins at `09:52` in the original sermon recording. Keep the original time in the notes so a reader can open the sermon file and land on the right moment.

A reusable template:

```text
Sermon title or working label:
Speaker:
Date and service:
Source recording file:
Permission or use limit:

Main theme (one sentence):

Outline (times in the source recording):
- 00:00 Opening and Scripture reading
- 09:10 Second point
- 18:20 Third point and application
- 27:30 Closing prayer

Scripture references checked:
- Book chapter:verse at 00:00 (direct quotation or paraphrase)

Names and terms checked:
-

Quotations to reuse:
- "..." at 00:00 (checked against the audio)

Follow-up or reading:
-
```

Label a line as a quotation only after you have checked it against the recording. Keep summaries in the outline separated from the speaker's words. When two passages repeat the same idea, keep the clearer timestamp and one quotation rather than duplicating both.

## Store the transcript with the recording

Keep the original audio, the checked transcript, the notes, and any clip list together under matching labels. The [long recording guide](/blog/transcribe-long-audio/) explains how to join clips and check the joins. If the notes or transcript will be shared with a wider audience, remove personal details first. The [redaction guide](/blog/redact-a-transcript-before-sharing/) shows how to produce a separate checked copy.

## Sources

- [Audacity Manual: Export Audio dialog](https://manual.audacityteam.org/man/file_export_dialog.html)
- [Audacity 4 Manual: Export your audio](https://www.audacityteam.org/manual/getting-started/export-your-audio/)
- [Audacity Manual: Label Tracks](https://manual.audacityteam.org/man/label_tracks.html)
- [Bethel Baptist Church: How to Transcribe, Proofread & Publish a Sermon](https://www.bethelbpc.com.au/transcription-team/tt-list-view/how-to-transcribe-proofread-publish-a-sermon)
- [Dictator.bot README: models, formats, local processing, and browser storage](https://github.com/rusakoff/dictator/blob/main/README.md)
- [Dictator.bot audio limits and decoding checks](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
- [Dictator.bot English interface labels](https://github.com/rusakoff/dictator/blob/main/src/lib/i18n.ts)
