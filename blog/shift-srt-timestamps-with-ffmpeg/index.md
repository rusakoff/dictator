---
slug: shift-srt-timestamps-with-ffmpeg
title: "How to shift SRT timestamps with FFmpeg"
description: "Move SRT subtitles earlier or later with FFmpeg, check cue times against a downloadable sample, and handle a cue that would start before zero."
excerpt: "Use FFmpeg’s -itsoffset to fix a constant subtitle delay. A negative value moves captions earlier and a positive value moves them later."
coverAlt: "A white-gloved hand slides a lime caption block into place on a film timeline"
cover: /blog-images/shift-srt-timestamps-with-ffmpeg/cover.webp
category: Guides
date: "2026-12-17"
published: true
featured: false
related:
  - convert-srt-to-txt
  - add-timestamps-to-a-transcript
---

Play the final cut and find a line you can place by ear. Subtract the start time in the SRT from the time you hear the line. If the subtitle starts at `00:00:02,350` and the line begins at `00:00:01,100`, the correction is `1.100 - 2.350 = -1.250` seconds. Check a line near the end too. Use one offset for the file if both lines need roughly the same correction.

## Move subtitles earlier or later

Run this in the folder containing `relay.srt` to bring every cue forward by 1.25 seconds.

~~~sh
ffmpeg -n -itsoffset -1.25 -i relay.srt -c copy relay-earlier.srt
~~~

Put `-itsoffset` before `-i relay.srt` so it applies to that input. FFmpeg takes decimal seconds with a period even though SRT uses a comma before milliseconds. `-c copy` copies the subtitle stream without re-encoding it. `-n` stops the command if the output file already exists.

If the captions appear 1.25 seconds before the matching audio, delay them with a positive offset.

~~~sh
ffmpeg -n -itsoffset 1.25 -i relay.srt -c copy relay-later.srt
~~~

Open the new SRT with the final video. Reset any subtitle delay you set in the player so it doesn’t apply a second correction.

## Check the cue times against a sample

Run both commands on the [three-cue practice SRT](/blog-data/shift-srt-timestamps-with-ffmpeg/relay.srt). The dialogue is fictional and the sample is for checking timestamps. With FFmpeg 8.0 on macOS, both output files kept the text and cue durations. The second cue, for example, lasts 1.250 seconds in all three files.

| Second cue | Start | End |
| --- | --- | --- |
| Original | `00:00:08,100` | `00:00:09,350` |
| [1.25 seconds earlier](/blog-data/shift-srt-timestamps-with-ffmpeg/relay-earlier.srt) | `00:00:06,850` | `00:00:08,100` |
| [1.25 seconds later](/blog-data/shift-srt-timestamps-with-ffmpeg/relay-later.srt) | `00:00:09,350` | `00:00:10,600` |

## When a cue would start before zero

The sample’s first cue starts at `00:00:02,350`. A three-second shift earlier would put it 650 milliseconds before the video. To see what the SRT output actually contains, run the same command with `-itsoffset -3` and a fresh output filename.

With the default timestamp handling in FFmpeg 8.0, the first cue started at `00:00:00,000`. The second started at `00:00:05,750`. Subtracting three seconds from its original `00:00:08,100` gives `00:00:05,100`, so the second cue landed 650 milliseconds later than intended too.

When a cue would go past zero, open the original SRT with the final video in a subtitle editor. Set each affected opening cue against what’s audible in the cut. For a cue that spans the cut, set its start to zero and check the end against the remaining audio. Remove a cue if the cut took out the entire line. Confirm that the later cues land at the offset you measured.

## When the offset changes during playback

If the gap grows steadily, compare the same lines near the start and end. Use [two sync points in Subtitle Edit](https://subtitleedit.github.io/subtitleedit/features/point-sync.html) when the same content plays at a different speed, then check a cue between those points. If the gap jumps at a cut, check which dialogue survived the edit and time that section against the new video. If you have to rebuild a passage, [use the corrected transcript to write new cues](/blog/turn-transcript-into-captions/).

## Sources

- [FFmpeg command options for input offset and stream copy](https://ffmpeg.org/ffmpeg.html)
- [FFmpeg format options for negative timestamps](https://ffmpeg.org/ffmpeg-formats.html)
- [Subtitle Edit documentation for point sync](https://subtitleedit.github.io/subtitleedit/features/point-sync.html)
