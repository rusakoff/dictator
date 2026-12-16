---
slug: "measure-transcription-speed"
title: "How to measure transcription speed on the same audio clip"
description: "Compare readiness, click-to-text latency, and recognition time for browser speech models using a repeatable test."
excerpt: "Use the same recording and language for every trial. Time model loading separately, then measure how long each ready model takes to return text and check the result against the recording."
coverAlt: "A stopwatch beside an audio waveform with a finish marker"
cover: /blog-images/measure-transcription-speed/cover.webp
category: Whisper
date: "2026-12-14"
published: true
featured: false
related:
  - whisper-tiny-en-vs-moonshine-tiny
  - moonshine-tiny-vs-base
---

Choose the question your test should answer. Someone transcribing a single file cares when the first result is ready. Someone working through a batch may care more about time per clip after loading. Both numbers can be measured on the same device if you keep them separate.

## Choose a repeatable test clip

Use a recording you can hear clearly, with a known duration. Include a sentence with names or numbers so you can also check meaning. Keep the device, browser profile, input file, and language setting consistent. If you need both long and short recordings, compare all models on each file and report the results by file length.

Start with a short clip that fits [Dictator Studio](/studio/), and use a speech model that supports the language in the clip. When two models expose different language controls, record which setting each one used.

## Time the phases separately

| Timing | Start | Stop |
| --- | --- | --- |
| First model load | Press **Preload model** with the files uncached | The model is ready |
| Cached model load | Preload after a reload in the same profile | The model is ready |
| Click to text | Press **Transcribe** after preloading | The text appears |
| Recognition | Use the processing time on the result | The app measures this in the worker after the model loads |

A cached result is meaningful only if the cache actually survived. Note when you tested in a fresh profile and when you reused one. If you have a separate click-to-text timer, decoding and page update are part of that number. The displayed recognition time covers the worker’s transcription step, including language detection when the model uses it.

## Report both time and a quality check

Repeat ready-model runs a few times using the same recording, then report a median. Write down any warm-up that affects the first result. On a hypothetical 30-second clip, a median recognition time of 6 seconds yields a real-time factor of 6 ÷ 30, or 0.20. Say which time you divided by the duration so a reader can compare numbers correctly.

Replay the same sentence in each result. A fast transcript that drops a deadline may take longer to make usable. Log the kinds of changes a reader will need, such as a recurring name or a missing instruction, and keep the sample. See how the published [Whisper and Moonshine comparison](/blog/whisper-tiny-en-vs-moonshine-tiny/) and [Moonshine size comparison](/blog/moonshine-tiny-vs-base/) document their inputs and timing boundaries.

To put a number on word-level differences, [calculate word error rate for each draft](/blog/calculate-word-error-rate/) using one verified transcript as the reference.

## Sources

- [Dictator.bot worker timing and recognition boundaries](https://github.com/rusakoff/dictator/blob/main/src/lib/transcribe.worker.ts)
- [Dictator.bot client decoding and model load events](https://github.com/rusakoff/dictator/blob/main/src/lib/transcription-client.ts)
- [MDN documentation on the browser’s elapsed-time clock](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now)
