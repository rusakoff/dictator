---
slug: remove-silence-audio-transcription
title: How to remove long silences from audio before transcription
description: Shorten long pauses in Audacity, check for lost speech, and keep a record of changes to the original timeline.
excerpt: Audacity can shorten quiet passages before transcription. Test a short selection first and retain the original recording, since removing time changes later timestamps.
coverAlt: Scissors shortening a silent gap in an audio waveform.
cover: /blog-images/remove-silence-audio-transcription/cover.webp
category: Guides
date: "2026-12-20"
published: true
featured: false
related:
  - clean-noisy-audio-for-transcription
  - add-timestamps-to-a-transcript
---

Long gaps in an interview or dictated note can make review slow. Before you remove silence from audio for transcription, save the original file and decide whether your transcript needs timestamps that match it. Cutting a pause moves everything after it earlier in the edited copy.

## Choose whether to shorten the recording

Use the original audio if you need captions synchronized to a video, an exact record of pauses, or timestamps that another person can locate in the source. A pause can carry meaning in an interview. Shortening it may change how an answer sounds.

A separate working copy can be useful for a plain text draft when long gaps contain no material you need. Listen to the result: an automatic effect detects low volume, not the difference between silence and a quiet speaker. Removing silence does not guarantee a more accurate transcript.

## Test a short passage in Audacity

1. Open a copy of the recording in Audacity. Keep the original file untouched.
2. Select a passage with a long pause and the quietest speech nearby. Listen to it before editing.
3. Open **Effect → Special → Truncate Silence**. Audacity identifies passages below a volume threshold for at least the specified duration and shortens them according to the selected action. Menu names can vary between versions.
4. Start conservatively: choose a duration long enough to leave ordinary pauses alone. Set the threshold above the background level of a pause but below the quietest speech. If the two overlap, an automatic threshold cannot reliably separate them.
5. Apply the effect to the selection, then listen at both sides of each shortened gap. Undo and adjust the settings if a word, breath, or relevant sound was cut. Compare with the original passage.
6. Once the test is acceptable, apply the same approach to the working copy. Review the joins and export a new audio file with a different name.

Audacity's [Truncate Silence documentation](https://manual.audacityteam.org/man/truncate_silence.html) describes its threshold, duration, and actions. Its [current effect guide](https://www.audacityteam.org/manual/effects/special/truncate-silence/) explains how to set a threshold and inspect the result. If noise makes the pauses hard to detect, try the [audio cleanup guide](/blog/clean-noisy-audio-for-transcription/) first, and compare the cleaned copy with the original.

## Keep timestamps tied to the original

For a small number of manual cuts, record the original start and end of each removed section. Here is a hypothetical edit log:

| Original interval removed | Time removed | Cumulative time removed |
| --- | --- | --- |
| 00:01:00 to 00:01:10 | 10 seconds | 10 seconds |
| 00:03:00 to 00:03:05 | 5 seconds | 15 seconds |

A word at 00:03:30 in the original would appear at 00:03:15 in the edited copy, assuming those are the only cuts and playback speed is unchanged. To locate that word in the original, add the 15 seconds removed before it. This offset changes at each cut; one fixed offset cannot correct the whole recording.

Automatic truncation can make many cuts, and the settings alone do not provide a complete time map. If source timestamps matter and you cannot document every edit, keep the original timing and transcribe the original instead. See [how to add timestamps to a transcript](/blog/add-timestamps-to-a-transcript/) for a review workflow.

## Transcribe and check the copy

Upload the exported working copy to [Dictator's studio](/studio/) or use your preferred transcription tool. Save the text, then compare uncertain words and edited joins against the original audio. Check names and numbers in context. Label any timestamps from the shortened file as edited-copy times until you have verified them against the source.

For long recordings that still need smaller files, [split the audio into sections](/blog/transcribe-long-audio/) and note each section's original start time.

## Sources

- [Audacity: Truncate Silence](https://manual.audacityteam.org/man/truncate_silence.html)
- [Audacity: Truncate silence effect](https://www.audacityteam.org/manual/effects/special/truncate-silence/)
- [Audacity: Cut audio](https://www.audacityteam.org/features/cut/)
