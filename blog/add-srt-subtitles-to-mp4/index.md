---
slug: add-srt-subtitles-to-mp4
title: "How to add SRT subtitles to MP4 with FFmpeg"
description: "Embed an SRT as a selectable MP4 subtitle track with FFmpeg. Copy the video and audio, then check the track language, cue times, and text."
excerpt: "Use FFmpeg to turn your SRT into a selectable mov_text track inside the MP4. Copy the video and audio streams and verify the captions before sharing the file."
coverAlt: "A hand slides a lime caption strip into the bottom of a halftone film frame"
cover: /blog-images/add-srt-subtitles-to-mp4/cover.webp
category: Guides
date: "2026-12-18"
published: true
featured: false
related:
  - convert-vtt-to-srt
  - shift-srt-timestamps-with-ffmpeg
---

Open the final cut with your SRT and check the first and last captions before you package the files. If the editor trimmed the opening after you timed the captions, fix the SRT against the finished video first. If you have only a transcript, [turn it into timed SRT cues](/blog/turn-transcript-into-captions/).

## Add a selectable subtitle track

With FFmpeg installed, run this in the folder containing your video and SRT. Choose a new output filename. With `-n`, FFmpeg stops if that file already exists.

~~~bash
ffmpeg -n -i "final.mp4" -i "captions.srt" \
  -map 0:V:0 -map "0:a?" -map 1:s:0 \
  -c:v copy -c:a copy -c:s mov_text \
  -metadata:s:s:0 language=eng "final-captioned.mp4"
~~~

The first map takes the first video stream from `final.mp4`, skipping any attached cover art. The second takes every audio track. Its question mark lets the command run when there is no audio stream. The last map takes the subtitles from `captions.srt`. If your source MP4 already contains subtitle tracks you need to keep, map those streams separately.

FFmpeg copies the selected video and audio streams and encodes the SRT as `mov_text`, an MP4 timed text track. The language tag `eng` identifies this track as English. Set it to the three-letter code for your captions. A player that supports the embedded track can show or hide it from its subtitle menu.

## Check the track in the new MP4

Ask `ffprobe` to print the subtitle codec and language from the output file.

~~~bash
ffprobe -v error -select_streams s \
  -show_entries stream=codec_name:stream_tags=language \
  -of default=noprint_wrappers=1 "final-captioned.mp4"
~~~

~~~text
codec_name=mov_text
TAG:language=eng
~~~

Open `final-captioned.mp4` in the player your recipient will use. For this check, put the MP4 in a folder by itself so the player has to read the embedded track. Select the track from the subtitle menu, play through the first and last cues, then turn the track off. If `ffprobe` lists the track and the player cannot select it, check what the delivery platform accepts. A platform that asks for a separate caption upload should get the original SRT too.

## Reproduce the check with two cues

Save these two fictional cues as `captions.srt` in an empty folder.

~~~srt
1
00:00:00,500 --> 00:00:01,350
[Doorbell]

2
00:00:02,100 --> 00:00:03,600
The courier is here.
~~~

Make a four-second black clip with silent audio for the test. This command uses an FFmpeg build with the `libx264` encoder.

~~~bash
ffmpeg -n -f lavfi -i "color=c=black:s=320x180:r=25:d=4" \
  -f lavfi -i "anullsrc=r=48000:cl=mono" -t 4 \
  -c:v libx264 -c:a aac "final.mp4"
~~~

Run the embedding and probe commands above, then extract the subtitle track to compare it with the original SRT.

~~~bash
ffmpeg -n -i "final-captioned.mp4" -map 0:s:0 -c:s srt "embedded-check.srt"
~~~

In FFmpeg 8.0 on macOS, the probe returned `mov_text` and `eng`. Both extracted cues kept their numbers, text, and start and end times. The first cue still ran from 0.500 to 1.350 seconds. The only difference was a blank line at the end of the extracted file. If your own captions use italics or custom positioning, check how those cues look in the receiving player before sending the MP4.

## Sources

- [FFmpeg documentation on stream mapping and stream copy](https://ffmpeg.org/ffmpeg.html)
- [FFprobe documentation on selecting streams and fields](https://ffmpeg.org/ffprobe.html)
