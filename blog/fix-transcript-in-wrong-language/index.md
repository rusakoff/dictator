---
slug: "fix-transcript-in-wrong-language"
title: "How to fix a transcript that comes out in the wrong language"
description: "Diagnose a single-language recording that produced text in another language, and rerun it with a suitable speech model."
excerpt: "Confirm what is spoken in the file, select a multilingual model, and set the spoken language manually before transcribing a short test clip."
coverAlt: "A waveform branching to two speech bubbles with one selected"
cover: /blog-images/fix-transcript-in-wrong-language/cover.webp
category: Whisper
date: "2026-12-13"
published: true
featured: false
related:
  - audio-file-to-text
  - whisper-tiny-vs-tiny-en
---

Start by listening to the file you actually attached, especially its opening. A recording may begin with a station ident, background audio, or an English introduction before the person you want to transcribe begins speaking. Identifying that first stretch helps you choose a test clip.

## Check the model before changing the language

In [Dictator Studio](/studio/), check the name of the selected model. **Whisper Tiny** and **Whisper Base** can use the spoken-language selector. **Whisper Tiny.en**, **Moonshine Tiny**, and **Moonshine Base** are English models. Some Moonshine variants target a specific other language. If the language control is fixed, choose a model that supports the speech you have. [Compare the two Whisper Tiny variants](/blog/whisper-tiny-vs-tiny-en/).

Set the language of the actual audio. A recording spoken in French should use French even if you intend to write an English summary afterwards. Dictator.bot uses Whisper for transcription in the source language. Prepare a translation separately if your reader needs one.

## Retest with a representative excerpt

1. Save a copy of a short passage with clear, uninterrupted speech from the main speaker. Start at a pause, keeping the whole first sentence.
2. Select a multilingual Whisper model and set the spoken language explicitly. Use **Attach audio** and press **Transcribe** for this pass.
3. Listen to the test clip and compare a sentence, a proper name, and a number against the output.
4. If the excerpt works, retry the longer file with the same model and language. For a recording with a substantial introduction in another language, export the main section separately.

In Dictator.bot, multilingual Whisper’s **Auto-detect** examines the first 30 seconds available and selects one language for the clip. This explains why a clean excerpt can work differently from a full interview with a long intro. Choosing the language can help when the opening gives a misleading cue.

### Same Spanish recording with two language settings

We ran the same [five-second Spanish sample](/blog-data/fix-transcript-in-wrong-language/spanish.wav) through multilingual Whisper Base in whisper.cpp. The clip uses synthetic speech. We changed only the language hint.

| Setting | Output |
| --- | --- |
| English | Yes, I sent the morning prayer for the afternoon, the meeting begins at 9. |
| Spanish | Sí, envió el horario mañana por la tarde, la reunión empieza a las nueve. |

With Spanish selected, “morning prayer” became **el horario** (“the schedule”). The draft still needs one correction because the speaker says **envío** (“I am sending”). When you repeat a test in Studio, compare the result to the recording. The browser may return different wording from this local run.

## Tell a language mismatch from poor recognition

If the result uses the expected script and language but names are distorted, replay the audio first. Accents, overlapping speech, and unusual names can produce errors even with the right language setting. Verify specific words against the recording. If each part of the recording uses a different language, transcribe distinct sections separately when possible.

Keep the original file and record the model and language that worked. For later files from the same series, try that setting on a short clip before rerunning everything. [Review the full audio-file workflow](/blog/audio-file-to-text/).

## Sources

- [Dictator.bot language detection and Whisper settings](https://github.com/rusakoff/dictator/blob/main/src/lib/transcribe.worker.ts)
- [Dictator.bot model supported-language metadata](https://github.com/rusakoff/dictator/blob/main/src/lib/models.ts)
- [OpenAI’s Whisper model card](https://github.com/openai/whisper/blob/main/model-card.md)
