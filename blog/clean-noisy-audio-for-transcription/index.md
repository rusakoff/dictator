---
slug: "clean-noisy-audio-for-transcription"
title: "How to clean noisy audio before transcription"
description: "Use a short A/B test in Audacity to decide whether noise reduction helps speech transcription, and avoid losing words in the process."
excerpt: "Keep the original, try gentle noise reduction on a short copy with steady background noise, and compare the words you can hear before processing the full recording."
coverAlt: "A tuning knob separating a clear waveform from a field of noise"
cover: /blog-images/clean-noisy-audio-for-transcription/cover.webp
category: Guides
date: "2026-12-10"
published: true
featured: false
related:
  - audio-file-to-text
  - edit-an-audio-transcript
---

Start with ten or twenty seconds that contain the problem you care about. Pick a line with a name, number, or ending that is easy to lose. If you judge the result only by how quiet a pause sounds, you can miss damage to the words.

## Identify what is masking the voice

Steady fan noise or low electrical hum gives you something repeatable to work with. Another voice, music, or a door slam changes over time. One noise profile is unlikely to remove those sounds cleanly. If the waveform clips at the loud peaks, reducing its volume can make playback more comfortable, but it does not restore detail lost in the clipped recording.

For a soundtrack with music, see how to [transcribe speech over background music](/blog/transcribe-audio-with-background-music/) using a separate voice track when available.

If you can record another take, move closer to the microphone, stop the source of the noise, and check a short playback sample. If the recording cannot be repeated, save a working copy and keep the original.

## Try noise reduction on a copy

1. Open the copy in Audacity. Find a short stretch that contains the unwanted steady sound without speech.
2. Use **Noise Reduction** to capture the noise profile. Select the test passage and open the effect again.
3. Preview a modest reduction. Listen to quiet words, breathy consonants, and word endings. If they sound thin or watery, reduce the effect or keep the original.
4. Export the test passage as a new audio file. Keep its start and end the same as the original test passage so the comparison uses the same speech.

Listen to the ends of words after filtering. If a final **s** disappears along with the fan, try less reduction.

### Listen to the same words before and after filtering

Compare the [clip with added hum](/blog-data/clean-noisy-audio-for-transcription/before.wav) with the [filtered copy](/blog-data/clean-noisy-audio-for-transcription/after.wav). The voice is synthetic. We added a steady 140 Hz tone, then used an FFmpeg band-reject filter centered at 140 Hz with a 25 Hz bandwidth. The two files have the same timing.

The level in the opening half-second, before the voice starts, went from about −15 to −34 dBFS RMS. Multilingual Whisper Base in whisper.cpp returned the same words from both versions with English selected, including “if it passes inspection” and “by Thursday.” In this sample the filter lowered the hum, and the transcript stayed the same.

## Compare both transcripts before processing the full file

Run the two test clips in [Dictator Studio](/studio/) with the same model and spoken language. Compare a few lines against the audio. Treat the number of words that appear in a draft as a poor proxy for quality. Listen for changes to names, negatives, and quantities. If the filtered version helps with one difficult line but hurts the surrounding speech, keep both copies and use the clearer version for each local review.

Once you have a useful setting, apply it to a copy of the full recording and [export an audio file for transcription](/blog/audio-file-to-text/). Keep a note of what you did if the transcript will be reviewed later. A marker such as “background noise covers the address at 02:14” helps a reviewer more than a guessed address. [Proofread the transcript against the recording](/blog/edit-an-audio-transcript/).

If long gaps remain after cleanup, see [how to remove silence before transcription](/blog/remove-silence-audio-transcription/) and keep track of the changed timeline.

## Sources

- [Audacity's Noise Reduction manual](https://www.audacityteam.org/manual/effects/noise-removal-and-repair/noise-reduction/)
- [Audacity's recording troubleshooting guide](https://manual.audacityteam.org/man/faq_recording_troubleshooting.html)
- [Audacity's audio export guide](https://www.audacityteam.org/manual/getting-started/export-your-audio/)
- [FFmpeg's band-reject filter options](https://ffmpeg.org/ffmpeg-filters.html#bandreject)
