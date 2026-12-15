---
slug: "split-stereo-interview-audio"
title: "How to split stereo interview audio into two mono tracks"
description: "Check whether each speaker occupies a separate channel, split the stereo track in Audacity, and export files that stay aligned."
excerpt: "Listen to the left and right channels separately. If they contain different microphones, split them to mono and export both tracks from the same start time."
coverAlt: "Headphones above two separate waveform tracks"
cover: /blog-images/split-stereo-interview-audio/cover.webp
category: Guides
date: "2026-12-15"
published: true
featured: false
related:
  - audio-file-to-text
  - transcribe-long-audio
---

A stereo file can contain two different microphones, a mixed stereo recording, or two nearly identical copies of the same signal. Splitting helps with the first layout. The other layouts may sound essentially the same on both tracks or still contain multiple voices on each.

## Listen to each channel before exporting

Open a copy in Audacity. Use the track’s menu to choose **Split Stereo to Mono**, which creates two centered mono tracks. Use **Solo** to hear the first one, then the second. Play a place where each person speaks and note what you hear. If one channel carries the interviewer and the other usually carries the guest, label them based on the verified passages.

Some voice bleed is normal when the microphones are in the same room. A voice present on both tracks should be assigned based on what you can establish from listening. When both tracks contain the same mix, separating them gives you little extra evidence about the speakers.

## Export working files from the same timeline

1. Name the tracks in a way that survives handoff, such as **left-mic** and **right-mic**.
2. Choose a time range that starts and ends at the same points for both tracks. Avoid trimming silence separately from the top of each track.
3. Export one mono WAV per channel. If exporting one at a time, play each output to confirm it contains only the intended track.
4. Write down the start of the exported range in the original file. If you must make shorter clips for transcription, record the offsets. [Work with long recordings in sections](/blog/transcribe-long-audio/).

If your export starts at 05:00 and the answer begins 00:17 into the exported left channel, the original reference time is 05:17. If you cut additional silence from the top of that channel, update its offset before sharing the timestamp.

## Use the isolated tracks for the lines they clarify

Keep a mixed playback copy when you need to follow the flow of the conversation. To verify a quiet answer or an overlap, listen to the channel that makes it clearest. You can transcribe a selected channel in [Dictator Studio](/studio/) with **Attach audio**. The app produces plain text for the submitted clip, so add speaker labels while comparing against the source.

Keep both aligned audio files beside your transcript until you have verified the passages you plan to use. For file preparation and browser limits, see the [audio-file transcription guide](/blog/audio-file-to-text/).

## Sources

- [Audacity manual on splitting stereo tracks](https://manual.audacityteam.org/man/splitting_and_joining_stereo_tracks.html)
- [Audacity manual on audio export](https://www.audacityteam.org/manual/getting-started/export-your-audio/)
- [Dictator.bot browser audio preparation](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
