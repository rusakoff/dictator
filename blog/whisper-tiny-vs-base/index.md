---
slug: "whisper-tiny-vs-base"
title: "Whisper Tiny vs Base for browser transcription"
description: "Compare the Whisper Tiny and Base downloads in Dictator.bot, then test both models on the same audio to see which takes less time to review."
excerpt: "Start with Tiny for a smaller download. Try Base on the same excerpt when Tiny leaves you correcting names, numbers, or missing phrases."
coverAlt: "Two round speakers of different sizes sit on the same lime line."
category: "Whisper"
date: "2026-12-03"
related: ["measure-transcription-speed", "calculate-word-error-rate"]
published: true
featured: false
order: 60
cover: "/blog-images/whisper-tiny-vs-base/cover.webp"
---

Model choice matters most when a transcript takes longer to fix than you expected. A short dictated reminder with one clear speaker puts different demands on Whisper than a call with unfamiliar product names and several voices. Pick a sample that resembles the recordings you actually need to use.

## What changes between Whisper Tiny and Base

Tiny and Base are two sizes of OpenAI’s Whisper speech recognition model. Dictator.bot uses multilingual versions of both. Choose the spoken language in the composer or use **Auto-detect**. In either case, the app transcribes into the language spoken in the recording.

| Detail | Whisper Tiny | Whisper Base |
| --- | --- | --- |
| Parameters in OpenAI’s model card | 39 million | 74 million |
| Quantized weights fetched by Dictator.bot | About 41 MB | About 77 MB |
| When to give it the first run | Short, clear speech or a connection where download size matters | Recordings where missed phrases or terms add time to review |

Parameter counts describe the model size. The browser also fetches resources such as the runtime and tokenizer, so the weights alone do not describe the whole first visit. A cached model can remove much of that wait on later runs. [OpenAI’s Whisper model card](https://github.com/openai/whisper/blob/main/model-card.md)

For an English-only alternative within the Tiny size, see our [Whisper Tiny vs Whisper Tiny.en test](/blog/whisper-tiny-vs-tiny-en/), with exact transcripts and separate loading and recognition measurements.

## Compare the same clip on the same device

1. Pick a 30- to 60-second excerpt that includes material you care about. For a planning call, include a name, a deadline, and a passage with normal room noise rather than taking only the greeting.
2. Select the same spoken language for both runs in [Dictator Studio](/studio/). Transcribe the same file with Tiny and Base. Save the two drafts with the model names in the filenames.
3. Listen to the clip against both transcripts. Mark words that changed meaning, missing phrases, wrong names or numbers, and text you cannot find in the audio.
4. Note download time separately from transcription time. Compare how much work you had to do to get each result into a state you would send to someone.

If both drafts need the same two spelling corrections, Tiny may be the practical choice for that kind of recording. If Base preserves a deadline and a full sentence that Tiny dropped, compare the time saved in review with the extra wait on your device. A sample from one recording gives you evidence for that recording and similar material.

## When a different recording matters more

Both models can mishear names, make up plausible text, or lose words where speakers overlap. OpenAI reports that recognition performance varies by language, accent, and recording conditions. Where possible, try a copy with the target speaker closer to the microphone or less background sound. If the clip starts in a different language from the main speech, set the language manually or split it at a clear break.

Once you have the stronger draft, [proofread the details you plan to use](/blog/edit-an-audio-transcript/). Keep a record of what you compared if you will repeat the same workflow. The sample filename, language setting, model, and approximate correction time are enough to explain why you picked it.

## Sources

- [OpenAI Whisper model card](https://github.com/openai/whisper/blob/main/model-card.md)
- [ONNX Community’s Whisper Tiny model files](https://huggingface.co/onnx-community/whisper-tiny)
- [ONNX Community’s Whisper Base model files](https://huggingface.co/onnx-community/whisper-base)
