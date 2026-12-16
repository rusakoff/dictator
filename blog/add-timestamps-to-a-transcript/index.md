---
slug: add-timestamps-to-a-transcript
title: How to add timestamps to a transcript
description: Add playback times to a plain-text transcript, choose where to put them, and check your work with a short audio sample and matching TXT file.
excerpt: Put each timestamp before the words it points to, using elapsed time from the recording your reader will open. For an interview, start with the first line of each speaker turn.
coverAlt: A stopwatch with a lime pointer aimed at a line on a transcript.
cover: /blog-images/add-timestamps-to-a-transcript/cover.webp
category: Guides
date: "2026-12-16"
published: true
featured: false
related:
  - label-speakers-in-a-transcript
  - turn-transcript-into-captions
---

Open the recording you’ll share alongside the transcript. Put its filename at the top of the transcript. If you send the raw interview and the edited cut to the same person, that filename tells them which one to open.

## Choose where to put each timestamp

For an interview someone will review against the audio, give each speaker turn its own paragraph and put the time before the speaker’s name. Linfield University’s oral history guide uses that convention. If your readers mostly want to find a particular answer, mark the start of each question. W3C’s transcript guidance recommends adding timestamps where they help readers navigate.

Pick one format for the file. Use `[MM:SS]` for a short clip or `[HH:MM:SS]` throughout a recording that runs an hour or more. For example, `[01:02:00]` means one hour and two minutes into the file. A single start time is enough for a reader to find a passage. If you need timed text that appears and disappears during playback, [build an SRT or WebVTT file](/blog/turn-transcript-into-captions/).

## Copy times from the player

1. Open the text beside the audio player. If you used [Dictator Studio](/studio/) to transcribe the recording, select **Download transcript** on the result to get a TXT copy you can edit.
2. Listen for the first word of the turn you want to mark. If you paused after the sentence, back up until you can hear its first word. For whole-second markers, round down so the reader hears that word on playback.
3. Type the elapsed time in brackets. Some players also show time remaining, which counts down as the file plays.

A long answer can use a second marker at a paragraph break. For example, if the interviewee moves from describing the gate to explaining who has a key, mark where the discussion of the key starts.

## Try it on a 15-second recording

Open the [practice recording](/blog-data/add-timestamps-to-a-transcript/west-gate-practice.wav) and jump to `00:06`. At six seconds, you’ll hear the start of Eli’s answer from the example below. The clip uses synthesized voices. The time Eli says out loud is part of his answer and stays in the transcript.

~~~text
Recording: west-gate-practice.wav
Times: elapsed from the start of this file

[00:01] Nora: When did the west gate reopen?
[00:06] Eli: At nine fifteen, after the safety check.
[00:11] Nora: Who had the spare key?
~~~

Download the [matching TXT example](/blog-data/add-timestamps-to-a-transcript/west-gate-transcript.txt) to reuse the format. Replace the filename at the top when you apply it to a different recording.

## Check the first and last marked lines

Save the transcript and reopen the same audio file a reader will get. Seek to an early marker and a late one. If both are off by the same amount, compare the starts of the two recordings for an added introduction or a trim. If the mismatch starts partway through, look for a cut or inserted passage between the last marker that works and the first one that doesn’t. Check any marker you’re giving an editor to [verify a quotation](/blog/verify-a-quote-against-a-recording/).

## Sources

- [Linfield University oral history transcription style guide](https://digitalcommons.linfield.edu/DCatLTranscriptGuidelines.pdf)
- [W3C Web Accessibility Initiative guidance on transcripts](https://www.w3.org/WAI/media/av/transcripts/#making-transcripts-more-useful)
