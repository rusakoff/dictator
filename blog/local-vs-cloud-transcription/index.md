---
slug: "local-vs-cloud-transcription"
title: "Local vs Cloud Transcription and When to Use Each"
description: "Compare local vs cloud transcription by audio path, hardware, connection, total time, and features. Use examples and a checklist to choose for your recording."
excerpt: "Choose local transcription when your device can handle the recording and plain text meets the task. Consider cloud processing when an approved provider offers features or capacity you need."
coverAlt: "A laptop holds a lime waveform beside a white cloud with a second waveform."
category: "Guides"
date: "2026-12-03"
related: ["on-device-transcription", "transcribe-long-audio"]
published: true
featured: false
order: 20
cover: "/blog-images/local-vs-cloud-transcription/cover.webp"
---

Before choosing a service, write down what you need from this recording: plain text, speaker labels, or a transcript ready before you lose your connection. In local vs cloud transcription, the useful comparison is the whole job, from opening the audio to checking the finished text.

Local transcription runs speech recognition on your device. Cloud transcription sends audio to a provider that runs recognition on its servers. A website can do either. Dictator.bot runs locally in the browser; it has no cloud transcription mode. The cloud example below is the separate **Google Cloud Speech-to-Text V1 API**, whose documented features and storage conditions were checked on December 3, 2026.

## Compare the recording's path and the work required

| Local: Dictator.bot | Cloud: Google V1 API |
| --- | --- |
| **Audio:** processed in your browser. | **Audio:** sent to Google's servers. |
| **Device:** runs the model and decodes audio. | **Device:** uploads audio and retrieves results. |
| **Network:** fetches the site, runtime, and uncached model files. | **Network:** transfers audio and requests over the internet. |
| **File limits:** 10 minutes and 64 MB per file; browser decoding must succeed. | **File limits:** V1 async supports up to 480 minutes; over 60 seconds requires Cloud Storage. |
| **Output:** editable text; copy or TXT download. | **Output:** API data for your script or application. |

Dictator.bot's limits and processing path are visible in its [audio loader](https://github.com/rusakoff/dictator/blob/8cbda6f3ff2ec4203d53e4bab6038a5918b84692/src/lib/audio.ts) and [recognition worker](https://github.com/rusakoff/dictator/blob/8cbda6f3ff2ec4203d53e4bab6038a5918b84692/src/lib/transcribe.worker.ts). Google's [long-audio guide](https://docs.cloud.google.com/speech-to-text/docs/v1/async-recognize) documents the cloud workflow and duration limit. Other local apps and cloud providers have different limits.

For a file that exceeds Dictator.bot's limits, decide whether making shorter clips is practical. Our [guide to transcribing long recordings in sections](/blog/transcribe-long-audio/) explains how to preserve the original playback times when joining their text.

## Check the device and connection before committing

In Dictator.bot, recognition uses WebAssembly rather than a GPU backend. The current worker configures one WebAssembly thread. A dedicated GPU is not required by this implementation, but the device still needs enough processing capacity and memory for the model and decoded audio. A small compressed file can expand substantially when decoded. The 64 MB attachment limit is not a promise about total memory use.

Start with a representative 30- to 60-second clip on the device you will actually use. Whisper Tiny is the default, with about 41 MB of quantized weights; Whisper Base is about 77 MB. Runtime and tokenizer files add to the first download. Studio also offers language-specific models, so check the language shown beside the model rather than assuming every option handles your recording. The [Tiny and Base comparison](/blog/whisper-tiny-vs-base/) gives a repeatable way to assess two drafts.

For an unreliable connection, open [Studio](/studio/), select the model, and use **Preload model** while online. Then try your sample with the connection off while keeping the tab open. Browser caching can help later runs, but it does not guarantee that the site and every required resource will be available after closing the tab or restarting offline. Test the actual offline workflow before relying on it away from a connection.

Cloud recognition removes model inference from your device, but upload speed becomes part of the wait. For example, a hypothetical 30 MB file contains 240 megabits. At a sustained 2 megabits per second, transferring it takes about 120 seconds before protocol overhead, retries, or recognition. This is transfer arithmetic, not a measured service benchmark.

## Measure time to usable text, not just recognition

For local work, count preparation, any model download, audio decoding, recognition, and corrections. For cloud work, count preparation, upload, any service wait, recognition, result retrieval, and corrections. Neither location alone tells you which finishes first on your recording.

Dictator.bot displays a processing time beside a completed transcript. Its timer starts after the model has loaded and measures recognition; it excludes downloading the model and preparing the audio. Use a separate clock if your deadline includes those steps. The [timer implementation](https://github.com/rusakoff/dictator/blob/8cbda6f3ff2ec4203d53e4bab6038a5918b84692/src/lib/transcribe.worker.ts) makes that boundary explicit.

For a useful comparison:

1. Choose one clip containing a name, a number, and an ordinary difficult passage from your recording. Send it to a cloud provider only if you can share that material there.
2. Record the model, language setting, device, and whether the local model was already loaded. Keep first-use and repeat-use timings separate.
3. Time each route until its text is available. Listen to the clip and correct both drafts to the same standard.
4. Compare the total time, including review. A quick draft that changes a deadline can create more work than a slower draft.

In the active Studio session, **Try another model** can reuse a retained recording for another local run. If that option is unavailable, attach the original again. It compares local models; choosing it does not send audio to Google. The [transcript controls](https://github.com/rusakoff/dictator/blob/8cbda6f3ff2ec4203d53e4bab6038a5918b84692/src/components/chat-turn.tsx) show editing, copying, TXT export, and model comparison.

## Match features to the output you need

Dictator.bot suits a workflow where you need readable text to edit or copy. Its current output does not include automatic speaker labels or a timed subtitle export. If you need either, include the work of adding that structure when comparing options.

Google's V1 API supports **speaker diarization**, which assigns numbered labels to detected voices when enabled. Check availability for your language and review the labels against the recording. A number identifies a detected voice; you still need to establish who that person is. See Google's [speaker diarization documentation](https://docs.cloud.google.com/speech-to-text/docs/v1/multiple-voices).

This is a feature of that API, not an automatic benefit of every cloud product. Likewise, an API response does not itself provide a shared editor or a finished document. Confirm how the tool you plan to use exposes the features and exports you require.

## Read the cloud provider's storage conditions

For this Google V1 example, the [data usage FAQ](https://docs.cloud.google.com/speech-to-text/docs/v1/data-usage-faq) distinguishes the recognition method from optional data logging:

- Without opting into data logging, Google says content is used only to provide the service. Sync and streaming audio are processed in memory; some request metadata is temporarily logged.
- For asynchronous recognition, Google says the Speech-to-Text service does not store input audio and keeps the resulting transcript available for approximately five days.
- The source audio you put in Cloud Storage is a separate stored object. The API's transcript retrieval window does not delete that object, or any result you save to a bucket.

Check the bucket's deletion settings too. Cloud Storage's [soft delete documentation](https://docs.cloud.google.com/storage/docs/soft-delete) says new buckets default to seven days of soft delete retention unless configured otherwise. Deleting an object can therefore leave a recoverable copy during that period.

Opting into Google's [data logging program](https://docs.cloud.google.com/speech-to-text/docs/v1/data-logging) permits use of submitted data to improve the service under separate terms. Check the project's actual setting. Also include recognition and storage charges when reviewing Google's [pricing](https://cloud.google.com/speech-to-text/pricing).

For Dictator.bot's model downloads, playback copies, and saved text, use the separate [on-device processing and storage guide](/blog/on-device-transcription/).

## Apply the choice to three recordings

These are hypothetical decisions you can verify with a sample, not performance test results.

- **A two-minute personal reminder before a train journey:** try local transcription while connected, preload the model, and test the open tab offline. Plain text may meet the task without an upload.
- **A 45-minute interview needing speaker labels:** Dictator.bot requires shorter files and manual speaker attribution. An approved Google V1 asynchronous workflow with diarization is worth testing if its language support and storage conditions fit the project.
- **An eight-minute lecture on a device that struggles with the sample:** try a smaller suitable local model first. If it still cannot finish reliably, compare an approved cloud workflow over the connection you have. Count upload and correction time before deciding.

## Checklist before you transcribe the full recording

- **Audio path:** may this recording be sent to the chosen provider and stored in its required location?
- **Device:** does the sample complete on the browser and hardware you will use?
- **Network:** are the local resources ready, or is the cloud upload practical on this connection?
- **Limits:** does the file fit the tool's size, duration, format, and language requirements?
- **Output:** do you need plain text, speaker labels, or another export, and does this workflow supply it?
- **Finish time:** have you included preparation, transfer or download, and proofreading?
- **Storage and cost:** do you understand the copies, deletion settings, optional logging, and charges involved?

If local transcription fits, [attach your sample in Studio](/studio/) and check the draft before starting the full file. Whichever route you choose, [proofread names, numbers, and quoted passages against the audio](/blog/edit-an-audio-transcript/).

## Sources

- [Dictator.bot source at the version reviewed](https://github.com/rusakoff/dictator/tree/8cbda6f3ff2ec4203d53e4bab6038a5918b84692)
- [Google Cloud Speech-to-Text V1: long audio recognition](https://docs.cloud.google.com/speech-to-text/docs/v1/async-recognize)
- [Google Cloud Speech-to-Text V1: speaker diarization](https://docs.cloud.google.com/speech-to-text/docs/v1/multiple-voices)
- [Google Cloud Speech-to-Text V1: data usage FAQ](https://docs.cloud.google.com/speech-to-text/docs/v1/data-usage-faq)
- [Google Cloud Speech-to-Text V1: data logging](https://docs.cloud.google.com/speech-to-text/docs/v1/data-logging)
- [Google Cloud Storage: soft delete](https://docs.cloud.google.com/storage/docs/soft-delete)
- [Google Cloud Speech-to-Text pricing](https://cloud.google.com/speech-to-text/pricing)
