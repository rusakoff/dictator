---
slug: "troubleshoot-transcription-model-loading"
title: "What to do when a browser transcription model will not load"
description: "Use the preload control and a short audio test to tell model downloading or initialization apart from an audio or recognition error."
excerpt: "Try preloading the selected model by itself. Once it is ready, transcribe a short known-good clip to isolate the step that is failing."
coverAlt: "A download arrow feeding a chip inside a browser window"
cover: /blog-images/troubleshoot-transcription-model-loading/cover.webp
category: Guides
date: "2026-12-13"
published: true
featured: false
related:
  - on-device-transcription
  - whisper-tiny-vs-base
---

Write down the last message the app shows before you retry. “Preparing audio,” “Loading model,” and “Transcribing audio” tell you which part of the process to test. Changing the audio, model, and browser at once makes the error harder to isolate.

## Try loading the model by itself

1. Open [Dictator Studio](/studio/) and select **Whisper Tiny** as a small general-purpose test. Keep the tab open and connected to the internet.
2. Select **Preload model** before attaching a file. On first use the app needs model files and runtime resources. Some progress indicators reflect the model files being transferred, with initialization still to do afterwards.
3. If loading fails, keep the exact message. Reopen the site in a regular browser tab and try the same model once on an allowed connection. On a managed network, a blocked download may require help from the person who manages that network.
4. After the model is ready, try a short WAV or MP3 that you can play. Use a short recording with clear speech and select its language if you know it.

A model loading error after pressing preload points to a different step than an audio error on a particular file. If preload succeeds but a clip fails while being prepared, check whether the browser can decode that file. [See file format and length checks](/blog/audio-file-to-text/).

## Treat a cached model and a ready model as separate

A browser may keep a downloaded model file for reuse. After you reload the site or switch browsers, the app still has to initialize the recognizer in a new worker. A different browser profile can also require the download again. See [how on-device processing and downloads work](/blog/on-device-transcription/).

Start by testing with the existing profile and cache. If you decide to test a clean profile, keep the working chats where they are and use the fresh profile only for a controlled comparison. Clearing site data can remove saved transcripts along with cached resources. Export anything you need first.

## Narrow down the remaining failure

If a small model preloads but a specific larger one repeatedly fails, record both model names, browser version, and whether the failure occurs on the same connection. If preload succeeds in both cases but one recording fails, try a different file of known duration before changing models. Choose a sample you are allowed to share if you need to report the problem.

The [Whisper Tiny and Base guide](/blog/whisper-tiny-vs-base/) explains why a smaller model is a practical first test and how to compare results once both load.

## Sources

- [Dictator.bot preload and audio processing stages](https://github.com/rusakoff/dictator/blob/main/src/lib/transcription-client.ts)
- [Dictator.bot recognizer initialization and error messages](https://github.com/rusakoff/dictator/blob/main/src/lib/transcribe.worker.ts)
- [Transformers.js settings for browser caching](https://huggingface.co/docs/transformers.js/v3.8.1/api/env)
