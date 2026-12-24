---
slug: "label-speakers-in-a-transcript"
title: "How to label speakers in an interview transcript"
description: "Add consistent speaker labels to a transcript, handle interruptions, and mark unidentified voices without guessing who spoke."
excerpt: "Start each change of speaker on a new line. Use a confirmed name or a stable neutral label, and preserve a timestamp when you cannot identify a voice."
coverAlt: "Three speakers paired with separate lines on a transcript sheet"
cover: /blog-images/label-speakers-in-a-transcript/cover.webp
category: Guides
date: "2026-12-10"
published: true
featured: false
related:
  - split-stereo-interview-audio
  - record-an-interview-for-transcription
---

Listen for a section where the interviewer and the guest introduce themselves. Use that section as your reference before applying names to later lines. If you did not record introductions, work from a role you can establish, such as **Interviewer**, and use a neutral numbered label for the rest.

## Choose a labeling convention

Keep each turn on its own line. Pick labels that stay useful across the whole recording, including when someone leaves or a third person joins. **Speaker 1** should still mean the same voice on the last page. Replace it with a name only after you have a reason to believe they are the same person.

If the transcript will be shared outside a small team, decide whether names are necessary before inserting them. A role can be easier to read and may reveal less. In a short interview with several people in the same role, numbered labels can be clearer than repeating **Participant** for every person.

## Handle changes and interruptions as you review

1. Make a plain text draft from the audio, or download the one you transcribed in [Dictator Studio](/studio/).
2. Play the recording and add a line break and label whenever the speaker changes. Studio gives you the recognized text, so add the speaker names by hand as you listen.
3. When words overlap, put the intelligible speech on separate lines only when you can attribute it. Use a note such as **[overlapping speech at 03:16]** when the recording cannot support confident attribution.
4. For a voice you cannot place, use **[unidentified speaker at 03:19]** or a numbered label if you can recognize that same voice later. Check these sections before replacing any provisional labels.

For example, the following exchange is fictional. It leaves the interruption unresolved instead of filing it under the last person known to have spoken.

> Interviewer [03:13] — When did the delivery arrive?\
> Speaker 1 [03:15] — Tuesday, just before noon.\
> [Overlapping speech at 03:16]\
> Unidentified speaker [03:19] — We should check the receipt.

## Verify the labels independently of the words

Once the text reads smoothly, go back through the high-stakes attributions. An assignment, a promise, and a quote can change meaning when attached to the wrong person. Start playback a few seconds before the line and listen across the change. A separate participant audio track can help if one exists, but you still need to listen rather than assume that a labeled microphone contains one voice.

Save the labeling convention with the file if the transcript will be reviewed by someone else. If there are multiple clips, [keep timestamps tied to the original recording](/blog/transcribe-long-audio/). Give any unresolved label a clear timestamp so another listener can check the same spot. [Review the wording separately](/blog/edit-an-audio-transcript/).

When voices speak at the same time, see [how to transcribe overlapping speech](/blog/transcribe-overlapping-speech/) for a way to mark both lines and keep unclear words visible.

For a group session with several participants, use the [focus group transcription guide](/blog/transcribe-focus-group-discussion/) for recording consent, a participant map, and an anonymized summary template.

## Sources

- [U.S. National Park Service interview transcription guide](https://www.nps.gov/articles/000/oral-history-resources-interview-transcribing.htm)
- [Dictator.bot transcript view and editing controls](https://github.com/rusakoff/dictator/blob/main/src/components/chat-turn.tsx)
