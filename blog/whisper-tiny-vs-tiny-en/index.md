---
slug: "whisper-tiny-vs-tiny-en"
title: "Whisper Tiny vs Whisper Tiny.en for English Dictation"
description: "Whisper Tiny vs Whisper Tiny.en tested on three short English clips: compare names, omissions, exact transcripts, loading and recognition times on one Mac."
excerpt: "In three scripted English clips, Tiny.en preserved more full names, but both models misheard one recipient. Recognition times were close on one MacBook Pro."
coverAlt: "One microphone sends a lime waveform to two equal listening circles, each producing lines of text."
category: "Whisper"
date: "2026-12-04"
cover: "/blog-images/whisper-tiny-vs-tiny-en/cover.webp"
published: true
featured: false
related:
  - whisper-tiny-vs-base
  - edit-an-audio-transcript
---

The `.en` suffix means English-only, not a larger model. This Whisper Tiny vs Whisper Tiny.en test asks a narrower question: does the English-only version preserve the names and instructions in a short English note? We ran both on the same three clips in Dictator.bot's browser transcription worker and kept the unedited output below.

For these clips, Tiny.en is the better first draft to try. It preserved three of five full names exactly, compared with two for Tiny. Both still turned one recipient's name into unrelated words, so neither draft was ready to send without checking.

## What changes between Tiny and Tiny.en

OpenAI lists both models in the 39-million-parameter Tiny family. Whisper Tiny is multilingual; Whisper Tiny.en is English-only. OpenAI reports that English-only versions often perform better on English, particularly at the Tiny and Base sizes. That is a reason to test Tiny.en, rather than a guarantee about your recording. [OpenAI's Whisper documentation](https://github.com/openai/whisper#available-models-and-languages)

In [Dictator Studio](/studio/), both options show an approximate 41 MB model weight. The app loads ONNX Community's exports with `q8` precision and the WASM backend. The download label is an estimate for weights, not a measurement of every file your browser will fetch.

Choose **English** as the spoken language for multilingual Tiny when comparing English recordings. Tiny.en has English fixed, so the composer shows English instead of a language selector. This avoids charging Tiny's automatic language detection to one side of the comparison.

Our [Tiny vs Base guide](/blog/whisper-tiny-vs-base/) covers moving to a larger multilingual model. Here, the model size stays in the same family and the language specialization changes.

## Test conditions and timing method

We ran the test on December 3, 2026, using a MacBook Pro with an Apple M1 Pro, 10 CPU cores and 16 GB of memory, running macOS 27.0.1. The browser was Ego's Chromium, version 158.0.8127.89. This was a local development build of Dictator.bot at source revision `853ebc2`, using its existing transcription worker, not a Python Whisper benchmark.

- **Audio:** three scripted English clips generated with macOS `say`, voice Samantha, requested rate 165 words per minute. We converted them to mono, 16 kHz, 16-bit PCM WAV. There was no microphone recording, added noise, music or overlapping speech. The written synthesis scripts are the reference transcripts.
- **Models:** `onnx-community/whisper-tiny` and `onnx-community/whisper-tiny.en`. Their repository revisions at the test were `ff4177021cc41f7db950912b73ea4fdf7d01d8e7` and `794207fec2761281fe63a23a94b7e9f53a4efbc1`, respectively. The worker requested `main`; the matching config revisions were recorded from the browser cache.
- **Inference:** Transformers.js 4.3.2 and ONNX Runtime Web `1.31.0-dev.20260914-8d85527a0`, `device: "wasm"`, `dtype: "q8"`, one WASM thread. Chunk length was 25 seconds with a 4-second stride. These clips were shorter than one chunk. Tiny received `language: "en"` and `task: "transcribe"`; Tiny.en used its English-only configuration. Other generation settings used the app's defaults, with no supplied name prompt.
- **Order:** load Tiny, run names → schedule → instructions three times, then load Tiny.en and repeat the same order. That gives nine recognition runs per model. The same decoded samples were reused; each model stayed loaded during its nine runs.
- **Load timer:** `performance.now()` in the page, from sending the preload request until the worker returned `ready`. This includes initialization and any required fetching; it is not pure network download time.
- **Recognition timer:** the worker's `processingMs`, from immediately before transcription to its returned text, after loading. Fetching and decoding the WAV files happened beforehand and are excluded. Results below use the median of three runs per clip, without removing the first run.

You can download the [18 unedited run results and full test settings](/blog-data/whisper-tiny-vs-tiny-en/benchmark.json). The WAV links below let you inspect the exact inputs or repeat the comparison.

## What the models actually transcribed

Each model produced the same text on all three repetitions of each clip. The outputs here preserve the returned spelling, capitalization and punctuation. We checked names, missing words, instruction clauses and negations against the scripts; we did not calculate an overall word error rate.

### Names and a negative instruction

[Names clip: 5.158 seconds, WAV](/blog-data/whisper-tiny-vs-tiny-en/names.wav)

**Reference:** Send the draft to Mira Patel and Jonah Reed before Friday. Do not send the old file.

**Tiny:** Send the draft to Maripetel and Jonah Reed before Friday, do not send the old file.

**Tiny.en:** Send the draft to Mira Patel and Jonah Reid before Friday. Do not send the old file.

Tiny.en preserved Mira Patel, while Tiny merged and changed that name to “Maripetel.” Tiny correctly spelled Jonah Reed against the script; Tiny.en wrote Jonah Reid. Reed and Reid can sound alike, so an audio-only model cannot reliably infer the intended spelling. Both preserved the deadline and “do not.”

### A time and a changed meeting day

[Schedule clip: 6.088 seconds, WAV](/blog-data/whisper-tiny-vs-tiny-en/schedule.wav)

**Reference:** Book a call with Elena Brooks at nine thirty on Tuesday. Move the budget review to Thursday, not Monday.

**Tiny:** book a call with Elena Brooks at 9.30 on Tuesday, move the budget review to Thursday, not Monday.

**Tiny.en:** Book a call with Elena Brooks at 930 on Tuesday. Move the budget review to Thursday, not Monday.

Both preserved Elena Brooks and the change to Thursday rather than Monday. Their time formatting differed: Tiny wrote “9.30” and Tiny.en wrote “930.” The reference says nine thirty, so review that formatting before using it as a calendar time. Neither model dropped the second instruction.

### Two recipients and a retained paragraph

[Instructions clip: 7.334 seconds, WAV](/blog-data/whisper-tiny-vs-tiny-en/instructions.wav)

**Reference:** Ask Priya Shah to email Noah Bennett the revised launch notes. Keep the final paragraph and remove only the duplicate sentence.

**Tiny:** Ask Priya to email no event at the revised launch notes, keep the final paragraph and remove only the duplicate sentence.

**Tiny.en:** Ask Priya Shah to email no event at the revised launch notes. Keep the final paragraph and remove only the duplicate sentence.

Tiny omitted Shah. Tiny.en retained the full name, but both replaced Noah Bennett with “no event at.” Both preserved the instruction to keep the final paragraph and remove only the duplicate sentence. The resulting text sounds plausible in places while losing a recipient, which is exactly why names need a separate check.

Across the five full names, Tiny matched Jonah Reed and Elena Brooks exactly; Tiny.en matched Mira Patel, Elena Brooks and Priya Shah. These are counts against the written scripts, not a general name-recognition accuracy score. Neither model omitted a complete instruction sentence or either “not” in this sample.

## Recognition time was close; loading needs context

The table gives recognition time after loading, in seconds. Each value is the median of three runs on the same clip.

| Clip | Tiny | Tiny.en |
| --- | --- | --- |
| Names, 5.158 s of audio | 1.423 s | 1.404 s |
| Schedule, 6.088 s of audio | 1.445 s | 1.420 s |
| Instructions, 7.334 s of audio | 1.445 s | 1.439 s |

Individual runs ranged from 1.411 to 1.590 seconds for Tiny and 1.400 to 1.440 seconds for Tiny.en. The differences between these medians are small. Three repetitions in a fixed order do not establish a reliable speed advantage across devices.

The single load-to-ready measurement was **30.558 seconds for Tiny** and **4.248 seconds for Tiny.en**. Tiny went first and also initialized the shared runtime. Switching to Tiny.en reused that runtime and included disposing the previous model. Browser caching was enabled, and we did not verify a cold HTTP cache or isolate network transfer. These are observed waits in this session, not evidence that Tiny.en downloads seven times faster. A fair cold-load comparison needs separate controlled sessions for both models.

## What this small test cannot tell you

The three clips total about 18.6 seconds of synthetic speech from one voice. Repeating them checks timing variation and output consistency; it does not add speakers or new language examples. The test says nothing about your accent, a noisy microphone, spontaneous hesitation, long meetings or mixed-language notes. It also does not test the app's longer-audio chunk boundaries.

We did not measure correction time, memory use, battery consumption or a balanced cold-start comparison. The name differences justify trying Tiny.en on English notes, but not a claim that it always makes a better transcript. OpenAI's [model card](https://github.com/openai/whisper/blob/main/model-card.md) describes variation across speakers and recording conditions, as well as the possibility of text that was not spoken.

## Which one should you try for your English notes?

For an English-only note, try Tiny.en first and check the names against your intended recipients. In this sample it saved the Mira Patel correction and retained Shah, but still needed Noah Bennett corrected and Reed's spelling restored. If your recordings contain other languages, choose a model that supports them; Tiny.en is an English-only option.

To make the choice on your own device, attach one representative short recording in [Dictator Studio](/studio/), select Tiny and English, then transcribe it again with Tiny.en using **Try another model**. Compare complete names, negative instructions and missing clauses before comparing the wait. Keep loading separate from recognition, and use the same file for both attempts. The [transcript proofreading guide](/blog/edit-an-audio-transcript/) gives a review sequence for the draft you keep.

If your English notes are only a few seconds long, see the [Tiny.en vs Moonshine Tiny voice note test](/blog/whisper-tiny-en-vs-moonshine-tiny/) for time to text and what each model did with a quiet final instruction.

## Sources

- [OpenAI Whisper: model sizes, languages and English-only versions](https://github.com/openai/whisper#available-models-and-languages)
- [OpenAI Whisper model card: performance and limitations](https://github.com/openai/whisper/blob/main/model-card.md)
- [ONNX Community Whisper Tiny export](https://huggingface.co/onnx-community/whisper-tiny)
- [ONNX Community Whisper Tiny.en export](https://huggingface.co/onnx-community/whisper-tiny.en)
- [Hugging Face Transformers.js pipeline documentation](https://huggingface.co/docs/transformers.js/en/pipelines)
