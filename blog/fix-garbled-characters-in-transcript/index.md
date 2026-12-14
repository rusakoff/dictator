---
slug: "fix-garbled-characters-in-transcript"
title: "How to fix garbled characters in a transcript TXT file"
description: "Tell a text encoding problem from a transcription error, then reopen or import the original TXT file as UTF-8."
excerpt: "Compare the transcript in the browser with the downloaded TXT file. If only the file shows broken accents or symbols, reopen the original export with UTF-8 encoding."
coverAlt: "Scattered shapes beside neat rows of repeating symbols"
cover: /blog-images/fix-garbled-characters-in-transcript/cover.webp
category: Guides
date: "2026-12-14"
published: true
featured: false
related:
  - edit-an-audio-transcript
  - on-device-transcription
---

Keep the original download before you change any settings. If an editor opens the file with the wrong character encoding and then saves the result, it can replace the original bytes with the broken text you see on screen.

## Find where the text first goes wrong

Compare the same sentence in [Dictator Studio](/studio/) and the downloaded file. A word like “café” that appears as “cafÃ©” in an editor is a common clue that the same bytes were read with a different encoding. If the word is already spelled incorrectly in Studio, revisit the recording and correct the text there. [Review the transcript against the audio](/blog/edit-an-audio-transcript/).

Squares or empty boxes may indicate a font with missing glyphs. Open the text in another editor with a font that supports the language. The replacement character � may appear when bytes cannot be decoded. If you see it after saving over the original in another app, start again with a fresh export.

## Reopen the original as UTF-8

1. Download the file again from Studio, if the original transcript is still available. Dictator.bot exports plain text in UTF-8.
2. Open that original in a text editor with an encoding control and choose **UTF-8** when reopening or importing. Try this before using a command such as **Save with Encoding**.
3. Check accents, apostrophes, and a sentence near the end. Save a separate verified copy so the original stays available.
4. If another application needs the text, use its text import dialog and explicitly select UTF-8 when it asks for a character set. You can also paste into an editable document and check how that document displays the text.

The extension tells the app to expect plain text. The encoding tells it how to interpret the bytes. Renaming a file does not convert it. If a recipient requires a specific encoding, keep your UTF-8 source and make a separate copy for that recipient.

## Check the copy before sending it

Reopen your final copy in the same kind of app the recipient will use. For example, an older editor might display the body correctly but turn a curly apostrophe into unexpected characters. Check a line that contains unusual accents or a different script. If the application has no working import option, share a verified document format your recipient can open.

Keep a local copy of the clean transcript and retain the original audio if the words themselves may need review later. [See how Dictator.bot stores transcript text](/blog/on-device-transcription/).

## Sources

- [Unicode Consortium FAQ on UTF-8 and Unicode text](https://www.unicode.org/faq/utf_bom.html)
- [Unicode Consortium guide to character and font display problems](https://www.unicode.org/help/display_problems.html)
- [Dictator.bot TXT export implementation](https://github.com/rusakoff/dictator/blob/main/src/components/chat-turn.tsx)
