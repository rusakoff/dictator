---
slug: "moonshine-tiny-vs-base"
title: "Moonshine Tiny vs Moonshine Base for English Transcription"
description: "Moonshine Tiny vs Moonshine Base tested on the same four English clips. Compare model load times, recognition speed, and the edits each transcript needed."
excerpt: "Base kept a noon deadline that Tiny garbled. Both drafts needed name corrections, while the key and invoice clips needed punctuation or formatting."
coverAlt: "A hand circles a line on a transcript next to an audio waveform."
cover: "/blog-images/moonshine-tiny-vs-base/cover.webp"
category: "Guides"
date: "2026-12-08"
published: true
featured: false
related:
  - whisper-tiny-en-vs-moonshine-tiny
  - edit-an-audio-transcript
---

For this **Moonshine Tiny vs Moonshine Base** comparison, we checked the edits that stood between each draft and text someone could act on. Both models kept the wording of a spare-key instruction. In a budget handoff, Base kept “before noon” where Tiny turned the recipient and time into “create an airborne room.” Both drafts needed the recipient’s name corrected.

## What you would have to fix

Each reference below is the intended final text, with ticket, date and currency formatting applied consistently. The Tiny and Base lines are the text returned by Dictator Studio. The four submissions for each model and file returned identical text.

### A spare-key instruction

[Spare-key recording (3.66 s, WAV)](/blog-data/moonshine-tiny-vs-base/desk.wav)

**Reference** — The spare key is in the top drawer. Please leave it there until Monday.

**Tiny and Base** — The spare key is in the top drawer, please leave it there until Monday.

Split the two sentences and capitalize “Please.” Both drafts retain the location and the instruction to leave the key until Monday.

### An estimate handoff with two deadlines

[Estimate handoff recording (7.16 s, WAV)](/blog-data/moonshine-tiny-vs-base/handoff.wav)

**Reference** — Send the revised estimate to Priya Nair before noon. Use ticket B-47 and keep the original deadline of June 18.

**Tiny** — Send the revised estimate to create an airborne room. Use ticket b47 and keep the original deadline of June 18th.

**Base** — Send the revised estimate to Creeon Air before noon, use ticket B47 and keep the original deadline of June 18th.

In Tiny, replace “create an airborne room” with “Priya Nair before noon.” In Base, replace “Creeon Air” with “Priya Nair” and start a new sentence at “Use.” Base already has the send-by time. The later deadline is intact in both drafts. Finish by formatting the ticket as “B-47” and the date as “June 18.”

### A courier instruction with place and person names

[Courier recording (7.41 s, WAV)](/blog-data/moonshine-tiny-vs-base/routing.wav)

**Reference** — The courier goes to Galway, then to Bray. Leave the second parcel with Maeve O'Shea, and ask her to sign for both boxes.

**Tiny** — The coreier goes to Galway, then to Bray, leave the second Passo with Mieve Oshie, and ask her to sign for both boxes.

**Base** — The courier goes to Galway, then to Bray, leave the second Paso with Mivoshi, and ask her to sign for both boxes.

Correct “Passo” or “Paso” to “parcel,” restore “Maeve O’Shea,” and put a sentence break after “Bray.” Tiny also needs “coreier” corrected to “courier.” The two place names and the request to sign for both boxes survive in both drafts.

### An invoice with a negation and two amounts

[Invoice recording (6.00 s, WAV)](/blog-data/moonshine-tiny-vs-base/approval.wav)

**Reference** — Do not approve the second invoice. It says $1,500, but the agreed total is $5,000.

**Tiny** — Do not approve the second invoice, it says $1,500, but the agreed total is $5,000.

**Base** — Do not approve the second invoice, it says $1500 but the agreed total is $5000.

Both models retain “Do not approve” and both dollar amounts. Split the sentence after “invoice” in either draft. In Base, also add the thousands separators and the comma before “but.”

## Recognition time after preload

The table gives median recognition time in seconds, from four submissions of each file to each model. Studio’s worker starts this timer after the model is ready and the audio has been decoded. The timer includes recognition and any handling of audio chunks inside the worker.

| Recording | Tiny | Base |
| --- | ---: | ---: |
| Spare key | 2.21 | 6.06 |
| Estimate handoff | 4.99 | 6.02 |
| Courier | 4.85 | 5.81 |
| Invoice | 3.79 | 5.02 |

Base had a longer median on all four clips in this session. Individual runs varied. The Base handoff took 5.61 to 21.09 seconds across four submissions. We did not control other activity on the Mac, so treat these times as observations from this session.

## First preload and reload from the browser cache

Studio’s picker lists 28 MB for Moonshine Tiny and 63 MB for Moonshine Base. Those labels cover the weight variants. The first preload can also fetch model configuration, the tokenizer and the runtime. In the original Moonshine paper, Tiny has 27.1 million parameters and Base has 61.5 million.

| Browser Cache Storage before preload | Tiny | Base |
| --- | ---: | ---: |
| No entries for the selected model | 26.26 s | 34.47 s |
| Entries present, fresh worker | 11.17 s | 16.56 s |

Each cell is one observation from clicking **Preload model** until the browser received the worker’s ready message. It includes startup, any fetches and model initialization. Tiny’s first load came before Base’s and populated shared runtime cache entries. We left the browser’s HTTP cache and connections at their defaults, so the first-load numbers include the conditions of this run. For how that first load fits into the app’s audio path, see the [on-device transcription guide](/blog/on-device-transcription/).

## When Base is worth trying

Try Base on a representative recording if you often have to replay a phrase to recover a missing instruction or a time. In the estimate handoff, Base preserved the send-by time and narrowed the correction to the recipient’s name. It also spared one word correction in the courier clip. On those two clips, Base’s median recognition took about one second longer after preload. Both drafts still needed an audio check for the recipient and parcel, with a written source for unfamiliar name spellings if available.

On the spare-key and invoice clips, both models captured the wording, so switching to Base removed no wording edits. Try the same file with both models in [Dictator Studio](/studio/), using **Preload model** before each one. Count the places that make you replay the audio, especially names, dates, numbers and instructions. If timing drives the choice, measure from submitting the file to having a checked transcript on your device, including preload when you need it. We timed model loading and recognition and did not time proofreading. For a review order once you have a draft, use the [transcript editing guide](/blog/edit-an-audio-transcript/).

## How the test was run

We ran the same four WAV files through both models on December 7, 2026. Each file was a separately synthesized reading of an original script, using a different macOS voice. We converted the inputs to mono, 16-bit PCM at 16 kHz. The scripts preserve the spoken words. The edited references use display forms such as “B-47” and “$1,500” so a change in formatting stays distinct from a change in what was said.

- **Device and software.** Apple M1 Pro MacBook Pro, 16 GB RAM, connected to power, running macOS 27.0.1 and ego lite’s Chromium 158.0.8127.89. We used one browser tab and a local production build of Dictator Studio in attached-file mode.
- **Model settings.** Studio fixes both options to English and runs these ONNX Community exports on the CPU using WebAssembly, one WASM thread, and the 8-bit `q8` weight files. The build used Transformers.js 4.3.2 and ONNX Runtime Web `1.31.0-dev.20260914-8d85527a0`.
- **Run order.** Tiny, Base, Base, Tiny. Each block started with a new page and a fresh worker. We preloaded the chosen model, then submitted each of the four files twice in opposite orders. The last two blocks started with the clips in reverse order. We kept each worker’s first recognition and every later submission.

The [benchmark data](/blog-data/moonshine-tiny-vs-base/benchmark.json) includes the Studio build commit, model repository revisions observed in the cache, clip checksums, reference scripts, cache inventories and all 32 submissions. Each repeat checks timing or output stability on this device. The four short synthetic clips give limited evidence about real microphones, background noise, overlapping speakers and long recordings.

## Sources

- [Moonshine paper, including the Tiny and Base model architectures](https://arxiv.org/abs/2410.15608)
- [ONNX Community Moonshine Tiny export](https://huggingface.co/onnx-community/moonshine-tiny-ONNX)
- [ONNX Community Moonshine Base export](https://huggingface.co/onnx-community/moonshine-base-ONNX)
- [Transformers.js reference for quantized model weights](https://huggingface.co/docs/transformers.js/en/guides/dtypes)
