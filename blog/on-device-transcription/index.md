---
slug: "on-device-transcription"
title: "How on-device transcription works in the browser"
description: "See what Dictator.bot downloads, where it processes audio, and what happens to playback, browser history, and exported transcripts."
excerpt: "Dictator.bot downloads a speech model and runs it in your browser. Your audio stays on your device during transcription. Saved text lives in that browser profile and can disappear if you clear site data."
coverAlt: "A waveform and three lines of text sit side by side inside a laptop screen."
category: "Privacy"
date: "2026-12-03"
related: ["troubleshoot-transcription-model-loading", "save-browser-transcripts"]
published: true
featured: false
order: 50
cover: "/blog-images/on-device-transcription/cover.webp"
---

Before transcribing a sensitive recording, trace where you already keep it. A voice memo synced by your phone or an attachment saved in a shared drive may have left your device before you opened the site. The transcription step is one part of that record’s journey.

## What goes over the network

Your browser loads the Dictator.bot website. When you use a model, it can also fetch model weights, a tokenizer, and the WebAssembly runtime needed to run recognition. The quantized weights are about 41 MB for Whisper Tiny and 77 MB for Whisper Base. Those numbers describe the model weights. Other resources add to the first download.

If the browser can cache the model, it may reuse those files on the next visit. A cleared cache, private window, or a switch to an uncached model can change what has to be fetched. Start with a short clip if you want to compare the models on the same connection and device. [Whisper Tiny and Base in Dictator.bot](/blog/whisper-tiny-vs-base/)

## Where your audio becomes text

Dictator.bot reads the audio from the microphone or the file you choose. The browser decodes it and converts it to the sample rate the model needs. A Web Worker runs the Whisper model through WebAssembly and returns the text to the page. A file attached through the composer is read locally.

These are different operations with different inputs. Model requests fetch reusable recognition files. Recognition takes your audio and produces the transcript inside the browser. The open-source implementation shows the worker and the rest of the app. [Dictator.bot source code](https://github.com/rusakoff/dictator)

## Where the transcript and audio are kept

| Item | Where to find it |
| --- | --- |
| A recording selected from a file picker | Its original location in your device’s file storage or the provider you selected in the picker. |
| Studio’s playback copy | In the active tab’s memory. Keep the original file if you will need it after reloading or closing the tab. |
| Transcript and saved edits | In browser storage for the Dictator.bot site, when that storage is available. Someone using the same browser profile can see the saved history. |
| Text copied or downloaded from Studio | On the clipboard or in the file you saved. Any subsequent sharing or syncing depends on the device and destination app. |

The site’s model cache and the chat history serve different purposes. A cached model makes subsequent recognition runs easier to start. Saved chat history lets you reopen text. Browser settings, including private mode and site-data removal, affect what survives between sessions. [Web Storage Standard](https://html.spec.whatwg.org/multipage/webstorage.html)

## Check the recording’s path before sharing

For example, you might have a meeting audio file in a shared company folder and want a private draft on your laptop. Save or open the source through an approved path, then transcribe it in the browser profile you use for that work. After editing, save the TXT in the folder intended for the final draft. Check who can access that location before sending a link.

On a shared computer, copy or download anything you need before deleting the run from the chat or clearing site data. A TXT export or clipboard copy has its own lifecycle. If your work requires someone else to verify a passage, keep the recording and link the two files by name.

If you are deciding where to transcribe a particular recording, [compare local and cloud transcription by device, connection, and required output](/blog/local-vs-cloud-transcription/).

If you want to try the workflow first, use a short sample you can share freely. [Transcribe an audio file in Studio](/studio/)

## Sources

- [Dictator.bot source code](https://github.com/rusakoff/dictator)
- [Hugging Face Transformers.js documentation](https://huggingface.co/docs/transformers.js/index)
- [HTML Living Standard on local and session storage](https://html.spec.whatwg.org/multipage/webstorage.html)
