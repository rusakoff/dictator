---
slug: "whisper-tiny-en-vs-moonshine-tiny"
title: "Whisper Tiny.en vs Moonshine Tiny for Quick Voice Notes"
description: "Whisper Tiny.en vs Moonshine Tiny tested in Dictator Studio on four English voice notes. Compare time to text, missed words, and model loading."
excerpt: "Moonshine Tiny showed text sooner on four short notes after preload. Whisper Tiny.en preserved a recipient’s name and a quiet follow-up that Moonshine misheard."
coverAlt: "A voice recorder sends a waveform toward two transcript pages and a stopwatch."
cover: "/blog-images/whisper-tiny-en-vs-moonshine-tiny/cover.webp"
category: "Whisper"
date: "2026-12-07"
published: true
featured: false
related:
  - whisper-tiny-vs-tiny-en
  - edit-an-audio-transcript
---

A quick voice note can carry two instructions, and the second can be the one you need most. Our **Whisper Tiny.en vs Moonshine Tiny** test used four English clips in [Dictator Studio](/studio/), including a short callback, a pause between two instructions, and a quieter final sentence. We timed how long each model took to return text and checked the wording against the scripts.

## Time to text with the model ready

Moonshine Tiny showed text in **96 to 315 ms** across the four clip medians, compared with **1,316 to 1,412 ms** for Whisper Tiny.en. The difference was about 1.1 to 1.2 seconds per clip on this Mac after preload.

| Voice note | Whisper Tiny.en | Moonshine Tiny |
| --- | ---: | ---: |
| Callback (1.24 s) | 1,316 (1,284) | 96 (65) |
| Door instructions (4.24 s) | 1,355 (1,324) | 223 (191) |
| Quiet follow-up (3.94 s) | 1,395 (1,362) | 238 (206) |
| Printouts (5.16 s) | 1,412 (1,377) | 315 (281) |

Times are in milliseconds. Each cell gives the median from clicking **Transcribe** to the completed transcript appearing in the page, with median recognition time inside the worker in parentheses. Each median uses four submissions of the same WAV file. The click-to-text measure includes audio preparation and UI rendering. The worker timer starts with the decoded audio and the model already loaded. Studio returns a complete transcript for these files, so there is no separate first-word streaming time here.

## What the transcripts missed

Here are the source scripts and unedited outputs. For each file, all four submissions to a given model produced the same wording and punctuation.

### Callback

[Download the callback clip (1.24 s, WAV)](/blog-data/whisper-tiny-en-vs-moonshine-tiny/callback.wav)

**Reference** — Call me back.

**Whisper Tiny.en** — Call me back.

**Moonshine Tiny** — Call me back.

### Door instructions

[Download the door instructions clip (4.24 s, WAV)](/blog-data/whisper-tiny-en-vs-moonshine-tiny/door.wav)

**Reference** — Leave the side door unlocked. Lock the front door.

**Whisper Tiny.en** — Leave a side door unlocked. Lock the front door.

**Moonshine Tiny** — Leave aside door unlocked. Lock the front door.

### Quiet follow-up

[Download the quiet follow-up clip (3.94 s, WAV)](/blog-data/whisper-tiny-en-vs-moonshine-tiny/quote.wav)

**Reference** — Send the quote to Nia Chen by Friday. Add the new tax line.

**Whisper Tiny.en** — Send the quote to Nia Chen by Friday. Add the new tax line.

**Moonshine Tiny** — Send the quote to nigh at chin by Friday at the new tax line

### Printouts

[Download the printouts clip (5.16 s, WAV)](/blog-data/whisper-tiny-en-vs-moonshine-tiny/printouts.wav)

**Reference** — Pick up the printouts after lunch. The blue folder is upstairs. Bring both copies.

**Whisper Tiny.en** — Pick up the printouts after lunch. The blue folder is upstairs. Bring both copies.

**Moonshine Tiny** — Pick up the printouts after lunch. The blue folder is upstairs. Bring both copies.

Both models captured “Call me back,” kept “Bring both copies,” and retained “Lock the front door” after the pause. Whisper substituted “a” for “the,” while Moonshine’s “aside door” lost the wording “the side door.” On the quieter note, Moonshine replaced the name with “nigh at chin” and the verb “Add” with “at.” The output still has “the new tax line,” but the action is gone. Each transcript retained at least some words from every sentence in its reference. With capitalization and punctuation ignored, Whisper Tiny.en matched three of the four scripts word for word and Moonshine Tiny matched two.

## First preload and reload with cached files

| Cache state before pressing Preload model | Whisper Tiny.en | Moonshine Tiny |
| --- | ---: | ---: |
| No files for the model in this origin’s Cache Storage | 7.96 s | 18.14 s |
| Cached model files, new worker | 0.61 s | 0.74 s |

We timed **Preload model** from the click to the worker’s ready message, with one first preload and one cached preload per model. The first preload for each model started with no entries for its own repository in this origin’s Cache Storage. Whisper Tiny.en ran first and populated the shared runtime cache before Moonshine Tiny ran. Browser HTTP cache and connection reuse were left at their defaults and were unverified. These waits include initialization and any fetches, and the first pair does not isolate weight download speed. The reloads started new workers while keeping both models’ browser cache entries. Studio’s picker showed 41 MB for Whisper Tiny.en and 28 MB for Moonshine Tiny. Those are the app’s model size labels.

## How we ran the test

- **Device and software.** December 4, 2026 on an Apple M1 Pro MacBook Pro with 16 GB RAM, plugged in, running macOS 27.0.1 and ego lite’s Chromium 158.0.8127.89. We used the same tab and a local production build of Studio for all runs.
- **Audio.** We synthesized the four scripts with the macOS Samantha, Daniel and Karen voices. Each model received the same 16 kHz mono PCM WAV files. The door clip has 0.85 seconds of inserted silence between utterances, in addition to the voice’s own pauses. The final sentence in the quote clip was rendered at 40% of its original amplitude.
- **Models and settings.** Both Studio options have English fixed and run on the CPU using WebAssembly, `q8` weights, one WASM thread, Transformers.js 4.3.2 and ONNX Runtime Web `1.31.0-dev.20260914-8d85527a0`. The app loaded the ONNX Community exports from `main`. The cache recorded Whisper Tiny.en config revision `794207fec2761281fe63a23a94b7e9f53a4efbc1` and Moonshine Tiny config revision `a6da1241cd305dcd64eab1edbd615f2bb9aabb95`.
- **Order.** We opened a fresh page for each block, preloaded a single model and left it in memory through eight submissions. The block order was Whisper Tiny.en, Moonshine Tiny, Moonshine Tiny, Whisper Tiny.en. Each block used the four notes once in each direction. The first two blocks began with the callback, and the last two began with the printouts. We kept each block’s first inference and waited for the transcript between submissions.

The [benchmark data](/blog-data/whisper-tiny-en-vs-moonshine-tiny/benchmark.json) includes the exact Studio build, timing definitions, cache snapshots, WAV fingerprints and all 32 submissions. Four synthetic notes let us verify the wording and repeat the same inputs. They give little evidence about spontaneous speech, noisy microphones, a wider range of accents, or longer recordings. Repetitions help describe timing on this Mac, while each clip still contributes only one unique reference.

## Which model to try for your next note

Try Moonshine Tiny first when fast text matters and you can quickly check the wording. Try Whisper Tiny.en when the note carries a name or a follow-up that someone will act on. In these clips it took about a second longer once loaded and kept the quiet action that Moonshine lost. Even its door note needed a correction if the specific door mattered.

If you’re already using Moonshine and want to see which edits a larger version can save you, compare the drafts in our [Moonshine Tiny vs Moonshine Base test](/blog/moonshine-tiny-vs-base/).

To compare on your device, attach a representative WAV in [Dictator Studio](/studio/), choose one model, and select **Preload model** before you press **Transcribe**. Load the other model and submit the same file again. Compare Studio’s processing times and listen through the last clause of each draft. If you have an iPhone recording, follow the [Voice Memos export steps](/blog/transcribe-iphone-voice-memos/) to get a file you can attach. Check names and instructions against the audio before copying the text, using the [transcript editing guide](/blog/edit-an-audio-transcript/) if you need a review sequence.

## Sources

- [OpenAI Whisper model list and English-only checkpoints](https://github.com/openai/whisper#available-models-and-languages)
- [Moonshine speech recognition paper](https://arxiv.org/abs/2410.15608)
- [ONNX Community Whisper Tiny.en export](https://huggingface.co/onnx-community/whisper-tiny.en)
- [ONNX Community Moonshine Tiny export](https://huggingface.co/onnx-community/moonshine-tiny-ONNX)
- [Transformers.js automatic speech recognition pipeline](https://huggingface.co/docs/transformers.js/en/pipelines#transformers.AutomaticSpeechRecognitionPipeline)
