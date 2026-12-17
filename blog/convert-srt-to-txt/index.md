---
slug: convert-srt-to-txt
title: "How to convert SRT to TXT without losing dialogue"
description: "Remove cue numbers and timestamps from an SRT file, keep speaker labels and meaningful sounds, and check the result against a downloadable example."
excerpt: "Copy the text from each subtitle cue into a UTF-8 TXT file. Keep names and meaningful sounds, then rejoin sentences where the captions split them across cues."
coverAlt: "A hand pulls a lime caption strip away from a white transcript page"
cover: /blog-images/convert-srt-to-txt/cover.webp
category: Guides
date: "2026-12-17"
published: true
featured: false
related:
  - turn-transcript-into-captions
  - edit-an-audio-transcript
---

To convert SRT to TXT, open the subtitle file in a plain text editor such as Notepad. In a typical SRT, each caption block begins with a cue number and a timing line containing `-->`. A blank line separates the blocks.

## Copy the caption text

1. Make a separate TXT file. Keep the SRT so you can still load it in a video player or find a passage by time.
2. Skip the first two lines of each block. Copy the text up to the blank line or, for the last cue, the end of the file.
3. Keep speaker labels and any sound a reader needs to understand the scene. If you see `<i>` and `</i>` around a phrase, copy the words inside the tags. Save the copy as UTF-8.

If the original opens with broken accents, [identify the source encoding before you copy the text](/blog/fix-garbled-characters-in-transcript/).

## Try it on three captions

Try the conversion with a short, fictional exchange at a front desk. [Download the sample SRT](/blog-data/convert-srt-to-txt/front-desk.srt).

~~~srt
1
00:00:02,000 --> 00:00:03,800
Maya: What room are we in?

2
00:00:04,000 --> 00:00:05,100
Leo:
204

3
00:00:05,800 --> 00:00:08,100
[Elevator chimes]
Maya: That's our lift.
~~~

Compare your copy with the [sample TXT](/blog-data/convert-srt-to-txt/front-desk.txt).

~~~text
Maya: What room are we in?

Leo:
204

[Elevator chimes]
Maya: That's our lift.
~~~

A rule that deletes every line made of digits would erase `204` along with the cue numbers. Once you've checked the extraction, join `Leo:` and `204` on one line to make the exchange easier to read.

## Extract a long SRT locally with Python

Save the script as `srt_to_txt.py` beside the SRT file. Open a terminal in that folder and run `python3 srt_to_txt.py front-desk.srt`.

The script reads UTF-8 SRT with or without a byte order mark. It expects blank lines between cues, a number on its own line, and timecodes with a comma before milliseconds. It checks each block's header before writing the TXT and leaves the caption text, including any formatting tags, for you to review.

~~~python
from pathlib import Path
import re
import sys

source = Path(sys.argv[1])
target = source.with_suffix(".txt")
timecode = r"[0-9]{2,}:[0-9]{2}:[0-9]{2},[0-9]{3}"
timing_line = re.compile(rf"{timecode}[ \t]+-->[ \t]+{timecode}")
content = source.read_text(encoding="utf-8-sig").strip()
blocks = re.split(r"\n(?:[ \t]*\n)+", content)
captions = []

for position, block in enumerate(blocks, start=1):
    lines = block.split("\n")
    if (
        len(lines) < 3
        or not re.fullmatch(r"[0-9]+", lines[0].strip())
        or not timing_line.fullmatch(lines[1].strip())
    ):
        raise SystemExit(f"Unexpected SRT structure in block {position}")
    captions.append("\n".join(lines[2:]))

with target.open("x", encoding="utf-8", newline="\n") as output:
    output.write("\n\n".join(captions) + "\n")
~~~

When testing with the downloads, keep the sample TXT in a different folder. The script creates `front-desk.txt` only if that name is available.

## Check the TXT against the video

Compare the first and last cues with the TXT to catch a clipped export. Play one quick exchange and follow it in the TXT to check who says each line. Join sentences split by a caption break, and start a new paragraph when the speaker changes.

Use the original SRT to look up start times when readers need to [find a quotation in the video](/blog/add-timestamps-to-a-transcript/). When the picture carries information the captions leave out, [write a descriptive transcript](/blog/descriptive-transcript-for-video/).

## Sources

- [Library of Congress SubRip format description](https://www.loc.gov/preservation/digital/formats/fdd/fdd000569.shtml)
- [W3C guidance on transcripts for audio and video](https://www.w3.org/WAI/media/av/transcripts/)
