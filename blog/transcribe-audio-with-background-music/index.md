---
slug: transcribe-audio-with-background-music
title: "How to transcribe audio with background music"
description: "Find a voice-only track, review speech masked by music, and include meaningful music cues in a transcript."
excerpt: "Use a separate voice track when available, then check the words and any music cues against the finished recording."
coverAlt: "Headphones around a waveform and a musical note"
cover: /blog-images/transcribe-audio-with-background-music/cover.webp
category: Guides
date: "2026-12-19"
published: true
featured: false
related:
  - clean-noisy-audio-for-transcription
  - edit-an-audio-transcript
---

If you have the project files for a podcast or video, ask for the original voice track before transcribing the finished mix. Music can cover a name or word ending in the mix even when the voice is clear in the separate track. Keep the final mix too: it tells you where the music appears and what a listener hears.

## Find the voice track and its starting point

Ask the editor for the unmixed dialogue export and the final recording. Confirm that the voice export is from the same edit: cuts, rearranged sentences, or a different take can make it misleading. If both files begin at the same point, a time in one should lead to the corresponding passage in the other. Check the beginning and a later distinctive phrase. If they do not line up, note the offset or ask for an export aligned to the final mix.

If you only have a video file, first [extract the audio track](/blog/extract-audio-from-video-for-transcription/). A single mixed audio track cannot be made into the original separate tracks simply by changing its file format. Ask whether an earlier voice-only export exists before trying processing.

## Make and check a speech draft

Use the voice track to make a draft in [Dictator Studio](/studio/) or transcribe it by hand. Then play the final mix alongside the draft. Check that the edit matches and listen for places where music masks a word. A model can insert words that sound plausible but were not spoken, including fragments of a song. Mark uncertain speech and return to it; do not silently fill the gap from context.

If the mix is the only file, replay short passages with some context on either side. Headphones and a slower playback speed may help you hear a phrase. When speech remains unclear, keep an uncertainty marker such as `[unclear under music]` and a time reference for a reviewer. Follow the style guide for your project if it specifies different notation.

## Record music that carries meaning

For an accessible transcript, include the non-speech sounds needed to understand the recording. The [W3C transcript guidance](https://www.w3.org/WAI/media/av/transcripts/) distinguishes a basic transcript of speech and meaningful audio from a descriptive transcript that also includes necessary visual information. A short music cue can tell a reader why a speaker reacts or where a scene changes. Avoid inventing a song title or lyrics you cannot hear.

For example, this is a **fictional** passage and a reusable convention, not a result from a recording:

```text
[Instrumental music begins]
Host: The next stop is the old station.
[Music becomes louder; one word unclear]
Host: We arrived at [unclear under music] before noon.
[Music fades]
```

If a clearly audible song lyric is necessary to the task, follow the publication's transcription and rights policies. The [Smithsonian audio guide](https://transcription.si.edu/instructions/specialized/audio) provides conventions for significant background sounds and lyrics; another project may use different rules. Keep labels consistent and identify the speaker only when the recording supports it.

## Decide whether to process the mix

A music-reduced copy may make a particular phrase easier to hear, but processing can also alter the voice. Save the original, use the same short passage in both versions, and compare the words against the original before deciding which draft to use. Check the privacy and file-handling terms of any service before sending it a recording. For a test with steady background noise, see the [noise reduction guide](/blog/clean-noisy-audio-for-transcription/); music changes over time, so that guide's noise profile may not suit it.

Read the finished text while playing the final mix once more. Check names and numbers, mark any unresolved words, and [proofread the transcript](/blog/edit-an-audio-transcript/) before sharing it. For video, add the visual information a reader needs as described in the [descriptive transcript guide](/blog/descriptive-transcript-for-video/).

## Sources

- [W3C WAI: Transcripts](https://www.w3.org/WAI/media/av/transcripts/)
- [Smithsonian Transcription Center: How to transcribe audio](https://transcription.si.edu/instructions/specialized/audio)
