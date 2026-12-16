---
slug: "transcribe-bilingual-audio"
title: "How to transcribe a bilingual recording"
description: "Keep both spoken languages in a transcript by splitting clear language changes and reviewing places where speakers switch mid-sentence."
excerpt: "Transcribe clear runs of each language separately with a multilingual model and the corresponding language setting. Review brief switches against the audio before joining the results."
coverAlt: "Two speakers with different waveforms feeding the same cassette"
cover: /blog-images/transcribe-bilingual-audio/cover.webp
category: Whisper
date: "2026-12-09"
published: true
featured: false
related:
  - fix-transcript-in-wrong-language
  - whisper-tiny-vs-tiny-en
---

One person can switch languages in the middle of an answer. Listen for the words where the switch happens before deciding where to split the recording.

## Decide what the finished transcript should contain

For a transcript that preserves speech, write each passage in the language you hear. If readers also need a translation, add it afterwards in a separate line or column. This makes it possible to review the original when a name or phrase matters. Dictator.bot asks the model to transcribe and produces one text result per run.

Use a multilingual model in [Studio](/studio/), such as **Whisper Tiny** or **Whisper Base**, when you need both languages. **Whisper Tiny.en** has English fixed. The difference between the two Tiny variants is explained in the [Tiny and Tiny.en comparison](/blog/whisper-tiny-vs-tiny-en/).

## Make a small trial before cutting the whole file

Choose an excerpt containing a clear stretch of each language and a switch between them. Try **Auto-detect** once to see what the model does. For multilingual Whisper, the implementation chooses a language and uses it for the clip. This means the resulting language label does not mark the location of each switch.

If one language is regularly distorted, cut at a pause near the transition. Export separate clips and choose the corresponding **spoken language** before submitting each one. Keep the start of every clip in the original audio, using the [long recording workflow](/blog/transcribe-long-audio/) when you have many sections. Short clips still need enough context to hear what was said.

## Compare the two passes on a bilingual sample

The [nine-second English and Spanish sample](/blog-data/transcribe-bilingual-audio/english-spanish.wav) uses synthetic voices. The English question starts at 00:00 and the Spanish reply starts at 00:04. We ran multilingual Whisper Base in whisper.cpp on the full WAV with auto-detection, then on the two sections with English and Spanish selected explicitly.

| Test | Output |
| --- | --- |
| Full clip, auto-detect | Can you send the revised schedule before Thursday? |
| 00:00 to 00:04, English selected | Can you send the revised schedule before Thursday? |
| From 00:04, Spanish selected | Sí, envió el horario mañana por la tarde, la reunión empieza a las nueve. |

With Spanish selected, the model recovered the answer that was missing from the full-clip pass. It wrote **envió** (“he or she sent”) where the speaker says **envío** (“I am sending”). A checked transcript keeps the question at 00:00 and the corrected answer at 00:04. Put any translation on a separate line. This was a local test on one sample. Your browser may return different wording.

For a mid-sentence switch, keep enough audio on both sides to hear the whole line. Try an overlapping clip if a phrase is missing, then check the join and remove any repeated words. Mark an unresolved phrase with its source timestamp so a reviewer can replay it.

## Sources

- [OpenAI's Whisper model card](https://github.com/openai/whisper/blob/main/model-card.md)
- [Dictator.bot language options and recognition worker](https://github.com/rusakoff/dictator/blob/main/src/lib/transcribe.worker.ts)
