---
slug: "transcribe-lecture-recording"
title: "How to transcribe a lecture recording"
description: "Turn a lecture recording into a checked transcript and study notes, with a reusable template for terms, timestamps, and follow-up questions."
excerpt: "Record with permission, split a lecture longer than ten minutes, and transcribe each part in Dictator.bot. Check names, numbers, and technical terms against the audio before turning the transcript into study notes."
coverAlt: "A white microphone with halftone dots points with an arrow to a note page with a lime highlighted line."
cover: "/blog-images/transcribe-lecture-recording/cover.webp"
category: "Guides"
date: "2026-12-20"
published: true
featured: false
related:
  - audio-file-to-text
  - transcribe-long-audio
---

Make a recording only when you have permission to make and use the audio. Follow your institution's rules and ask the lecturer when the course policy is unclear. Keep the original recording untouched, and save the slides or board notes beside it. The transcript can preserve what was said, while a diagram or equation may exist only in the lecture materials.

## Check the recording before you transcribe

Play the first and last few seconds of the file. Confirm that the lecture is audible and that the recording starts where you expect. A phone recorder can leave the first sentence missing if it was started late, or include a pocket rustle before the lecture begins.

Give the file a name you can recognize later, for example `2026-12-20-bio101-lecture-07.m4a`. Write down the course, lecturer, topic, and date in a separate note if the filename is short. Keep this file as the playback reference for every correction you make.

## Split a long lecture and record each start time

Dictator.bot accepts audio files up to 64 MB and recordings up to 10 minutes per file, with MP3, WAV, M4A, OGG, WebM, FLAC, and AAC listed in the composer. A typical class recording needs several parts. The [long recording guide](/blog/transcribe-long-audio/) explains how to cut at pauses and check the joins. For a lecture, write down the purpose of each part as well as its range.

For a 48-minute lecture, a split list might look like this. Adjust the cuts to pauses in the actual recording:

| Clip | Range in the original | Section |
| --- | --- | --- |
| `lecture-01` | `00:00-08:20` | Opening and admin |
| `lecture-02` | `08:20-16:40` | First main topic |
| `lecture-03` | `16:40-25:00` | Worked example |
| `lecture-04` | `25:00-33:20` | Second main topic |
| `lecture-05` | `33:20-41:40` | Discussion |
| `lecture-06` | `41:40-48:00` | Summary |

Record the exact start time of every clip before you attach it. If speech crosses a cut, export a few seconds of overlap and keep one copy of the repeated sentence when you join the text. Keep the original recording unchanged so you can check any timestamp against it.

## Transcribe the clips in Dictator Studio

1. Open [Dictator Studio](/studio/) and choose **Attach audio**. Select the first clip.
2. Choose **Spoken language** if you know the language of the lecture. **Auto-detect** compares languages using up to the first 30 seconds, so a bilingual introduction or a greeting can affect the choice. The [bilingual recording guide](/blog/transcribe-bilingual-audio/) and the [wrong-language checklist](/blog/fix-transcript-in-wrong-language/) cover those cases.
3. Pick a model. Whisper Tiny is a multilingual option that downloads about 41 MB on first use. If a recurring term or accent causes trouble, use **Try another model** on a short excerpt and compare the results before editing the whole clip. The [Tiny and Base comparison](/blog/whisper-tiny-vs-base/) explains a short comparison test.
4. Press **Transcribe**. The first run downloads the model into the browser, and later runs reuse it when browser storage is available. The audio stays on your device and a Web Worker processes the clip locally; [the on-device guide](/blog/on-device-transcription/) explains what is downloaded and stored.
5. Read the transcript while the audio player is available. Use **Edit transcript** and **Save** for corrections, then use **Download transcript** to keep a TXT copy named after the clip, such as `lecture-02.txt`.

Dictator.bot keeps transcripts in the browser's local site storage for your chat history. Export a TXT copy before clearing site data or switching browsers; the [browser transcript guide](/blog/save-browser-transcripts/) shows how to check the saved file.

## Check the draft against the audio

Keep the checked transcript as the source record. Read it while replaying the clip and stop at details that change the meaning:

- Names of people, studies, and places, plus course-specific terms and acronyms.
- Numbers, units, dates, equations, and references to a slide or page.
- Negations and qualifiers such as "not", "may", "most", or "until". An automatic draft can drop a small word that changes the claim.

When a word remains unclear after two listens, mark the gap with a timestamp from the clip, for example `[unclear, 00:42]`. Add the clip's start time to that local timestamp when you refer back to the full lecture. A passage 42 seconds into `lecture-02`, which starts at `08:20`, begins at `09:02` in the original recording. The [transcript editing guide](/blog/edit-an-audio-transcript/) explains how to mark uncertainty without filling gaps from context.

If a single name or term matters for an assignment or quotation, check its spelling against the lecture slides, reading list, or another course source. For a quotation you plan to publish, [verify the words against the recording](/blog/verify-a-quote-against-a-recording/) before sharing them. A church service uses a similar workflow, with its own checks for Scripture references and a shorter notes template; see the [sermon recording guide](/blog/transcribe-sermon-recording/).

## Turn the checked transcript into study notes

Keep two files or two clearly separated sections: the checked transcript and your shorter study notes. The transcript preserves the lecturer's wording. The notes give you a compact version to review, with times that lead back to the recording.

The Learning Scientists describe retrieval practice as bringing learned information to mind after some time has passed, and they recommend making your own questions when practice questions are not available. Use the transcript to write cue questions, then answer them later with the transcript closed. A reusable note template:

```text
Course:
Lecture date:
Lecturer:
Topic:
Source audio:
Clip start times:

Main points:
- [original time] ...

Terms:
- term: definition [original time]

Worked example or procedure:
- ...

Checked against the audio:
- names:
- numbers and units:
- dates:
- qualifiers:

Cue questions:
1. ...
2. ...

Follow-up or reading:
- ...
```

The following is an invented worked example. It is not a Dictator.bot test result. Suppose `lecture-02` starts at `08:20`, and at `00:42` in that clip the lecturer says: "The trial ran for 48 days, and we excluded the first two days because the sensor drifted." If an automatic draft reads "forty" or "first few", play that passage again and correct the transcript from the audio. The checked note then reads:

```text
- [09:02] Trial length: 48 days; first 2 days excluded because the sensor drifted.

Cue question: Why were the first two days excluded?
```

The original time is `08:20 + 00:42 = 09:02`. If you trimmed or moved audio inside the clip, that addition points to the wrong place. Keep timestamps tied to the exported clip's original range, or use the time from the untouched full recording.

## Share the notes and keep the source

Check names, numbers, and direct quotations in the notes before sending them. Remove classmates' names, personal examples, or anything else the audience does not need; the [redaction guide](/blog/redact-a-transcript-before-sharing/) shows how to make a separate copy. Share the lecture recording only if the lecturer and course policy allow it.

Store the original audio, the checked transcript, and the notes together with matching course and date labels. If you use the result in a paper or presentation, cite the lecture as your course requires and keep the timestamp for any direct quote. The notes are your summary; the audio and transcript let you check what was actually said.

## Sources

- [Dictator.bot README: models, formats, local processing, and browser storage](https://github.com/rusakoff/dictator/blob/main/README.md)
- [Dictator.bot audio limits and decoding checks](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
- [Dictator.bot English interface labels](https://github.com/rusakoff/dictator/blob/main/src/lib/i18n.ts)
- [Dictator.bot transcript storage](https://github.com/rusakoff/dictator/blob/main/src/lib/records.ts)
- [The Learning Scientists: Retrieval Practice](https://www.learningscientists.org/blog/2016/6/23-1)
