---
slug: transcribe-overlapping-speech
title: How to transcribe overlapping speech
description: Mark simultaneous speakers in a readable transcript, recover what you can hear, and preserve uncertainty when words are masked.
excerpt: Replay the overlap in context, write each speaker on a separate line, and mark the shared passage. Leave masked words unclear instead of filling them in.
coverAlt: Two sound waves crossing at a highlighted point.
cover: /blog-images/transcribe-overlapping-speech/cover.webp
category: Guides
date: "2026-12-19"
published: true
featured: false
related:
  - label-speakers-in-a-transcript
  - edit-an-audio-transcript
---

When two people speak at once, a transcript with ordinary turn-by-turn paragraphs can make an interruption look like a pause. To transcribe overlapping speech, keep each voice on its own line and mark the words that occur together. If the words cannot be heard, record the gap rather than reconstructing it from context.

## Listen to the surrounding exchange

Start several seconds before the overlap and let the recording play past it. Note who is speaking before the interruption and whether either voice continues afterward. Replay the passage, concentrating on one voice at a time. A slower playback speed may help, but check the result again at normal speed: processing can change the sound of consonants.

If the original recording has one microphone on each stereo channel, listen to those channels separately while keeping their common starting point. Our guide to [splitting stereo interview audio](/blog/split-stereo-interview-audio/) explains how to check for isolated channels. A stereo file can also contain the same mixed conversation on both sides; splitting it will not automatically separate the voices.

## Mark both lines of the overlap

For a readable interview transcript, you can use matching numbered markers. Define them in a note at the top of the document. The following invented exchange shows the convention; it is not a recording or a test result.

```text
[1] = speech occurring at the same time as the other [1] passage
[unclear] = speech audible but words not reliably understood

Interviewer: Was the delivery scheduled for [1] Friday morning [/1]?
Guest:                              [1] Thursday afternoon [/1].
```

The markers identify the two passages as simultaneous. They do not claim that each word began or ended at exactly the same instant. Use a new number for the next overlap, and keep the labels consistent throughout the document. For longer exchanges, break the passage into smaller paired spans; if you cannot determine the boundaries, note the uncertainty.

If the delivery date is masked, write the audible portion and mark the missing words:

```text
Interviewer: Was the delivery scheduled for [1] Friday morning [/1]?
Guest:                              [1] [unclear] afternoon [/1].
```

Do not infer the missing day from the question. If a speaker's identity is uncertain, use an unidentified-speaker label and explain it in the document. The separate guide to [labeling speakers](/blog/label-speakers-in-a-transcript/) covers choosing and checking those labels.

## Choose notation for the reader

A reading copy can use the numbered convention above, with a short legend. If a client, court, archive, or research project supplies a style guide, follow its required symbols instead. For conversation analysis, aligned brackets can mark the onset of simultaneous talk; the [Loughborough notation guide](https://learn.lboro.ac.uk/ludata/cx/ca-tutorials/notation.htm) describes that convention. Alignment depends on layout, so a plain text file displayed in a proportional font may not preserve it.

The [TEI guidelines](https://guidelines.tei-c.de/en/html/TS.html) describe ways to encode time and overlap in structured transcripts. A numbered reading-copy marker is useful for showing a shared passage, but it does not provide the precise timing or structured alignment required by every research project.

## Check the transcript against the audio

Keep the original audio and the unedited transcript. In the working copy, locate each overlap, replay it with context, and check that each audible word belongs to the correct speaker. Ensure both sides use the same marker and that every unclear span remains visible. If a quotation will be published, [verify it against the recording](/blog/verify-a-quote-against-a-recording/) and keep enough surrounding context to represent the exchange fairly.

A timestamp beside an uncertain passage gives a reviewer a way back to the recording. Note which file the time refers to, especially if you worked from a trimmed copy. See [how to add timestamps](/blog/add-timestamps-to-a-transcript/) for a repeatable way to check them.

## Sources

- [Loughborough University: conversation analysis notation](https://learn.lboro.ac.uk/ludata/cx/ca-tutorials/notation.htm), for aligned overlap brackets.
- [Text Encoding Initiative: transcriptions of speech](https://guidelines.tei-c.de/en/html/TS.html), for structured representation of speech and overlap.
