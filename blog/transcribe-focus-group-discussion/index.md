---
slug: "transcribe-focus-group-discussion"
title: "How to transcribe a focus group discussion"
description: "Prepare consent and recording labels, split a long group session into clips, mark who said what, and turn the checked transcript into a discussion summary."
excerpt: "Record the group with consent, split a long session into clips under Dictator.bot's 10-minute and 64 MB limits, and use stable participant labels to check attribution, disagreement, and unclear speech against the audio."
coverAlt: "Six white participant silhouettes sit around a round table, with a pale lime microphone at the center sending sound waves toward a white transcript sheet."
cover: /blog-images/transcribe-focus-group-discussion/cover.webp
category: Guides
date: "2026-12-24"
published: true
featured: false
related:
  - label-speakers-in-a-transcript
  - transcribe-overlapping-speech
---

A focus group transcript is only useful if you can tell which participant made each point and where the group disagreed. Automatic speech recognition gives you a draft with turns, but it does not know your participant labels, your consent terms, or which side of a disagreement belongs to which speaker. Plan those before the session starts.

## Confirm consent and set up the recording

The GSA model participant agreement published on Digital.gov asks participants to approve recording separately, says they can ask to stop recording or end the session, and explains how recordings, notes, and quotes will be used and deleted. Use your organization's approved consent form before the session. If participants cannot sign, the same resource suggests discussing an alternative such as informed verbal agreement with your legal or research team.

At the start of the session, confirm that everyone agrees to the recording, point out where the microphone is, and remind the group that they can ask you to pause. Keep the consent record with the project files rather than inside the transcript.

Nielsen Norman Group describes a focus group as 6 to 9 participants, usually run by a moderator with a preplanned script, and notes that a session typically lasts about 2 hours. Place one microphone where it can hear the moderator and the quieter participants, or use separate table microphones if your recorder supports them. Record a 30-second test with people seated in their real positions. Play it back and check that voices from the far end of the table are audible before the discussion begins.

If you record separate channels for the moderator and participants, keep a copy of the mixed file as well. The [stereo splitting guide](/blog/split-stereo-interview-audio/) explains how to preserve the shared timing reference when you work with separate channels. Do not assume a single room microphone captured every side comment; note any speaker you cannot hear clearly.

## Split a long session into clips

Dictator.bot accepts audio files up to 64 MB and 10 minutes per file. A two-hour focus group will need several clips. Cut at pauses in the discussion rather than in the middle of a sentence, and keep the original recording unchanged.

Here is an invented clip plan for a 95-minute session, with each clip lasting 9 minutes 30 seconds:

| Clip file | Range in the original recording | Duration |
| --- | --- | --- |
| `focus-group-clip-01.m4a` | 00:00 to 09:30 | 9:30 |
| `focus-group-clip-02.m4a` | 09:30 to 19:00 | 9:30 |
| `focus-group-clip-03.m4a` | 19:00 to 28:30 | 9:30 |
| `focus-group-clip-04.m4a` | 28:30 to 38:00 | 9:30 |
| `focus-group-clip-05.m4a` | 38:00 to 47:30 | 9:30 |
| `focus-group-clip-06.m4a` | 47:30 to 57:00 | 9:30 |
| `focus-group-clip-07.m4a` | 57:00 to 66:30 | 9:30 |
| `focus-group-clip-08.m4a` | 66:30 to 76:00 | 9:30 |
| `focus-group-clip-09.m4a` | 76:00 to 85:30 | 9:30 |
| `focus-group-clip-10.m4a` | 85:30 to 95:00 | 9:30 |

If a clip is still over 64 MB, export it as MP3 or a mono WAV at a lower sample rate. The [WAV vs MP3 guide](/blog/wav-vs-mp3-for-transcription/) covers the size and decoding tradeoffs. The [long recording guide](/blog/transcribe-long-audio/) shows how to check joins and map every clip back to the full session.

## Build a participant map before you read the transcript

Give each participant a stable label such as **P1**, **P2**, or **Moderator**. Keep a private key connecting labels to names if you need one, and store it separately from any transcript you share. Replace names in the transcript with the labels before distribution.

A participant map helps you recognize voices across clips without guessing:

| Label | Voice or seat cue | How confirmed | Still uncertain |
| --- | --- | --- | --- |
| Moderator | Introduces each question | Opening remarks | None |
| P1 | Sits left of moderator; slower pace | Self-introduction | Whether P1 spoke during the overlap at 30:45 |
| P2 | Sits opposite moderator; speaks softly | Said name during introductions | A short remark at 61:10 may be P2 or P3 |
| P3 | Sits right of moderator | Answered second question first | None |

Update the map while you listen. A label that changes meaning partway through the session is worse than an honest "unidentified speaker" note. The separate [speaker labeling guide](/blog/label-speakers-in-a-transcript/) covers conventions for ordinary interviews.

## Transcribe each clip in Dictator Studio

1. Open [Dictator Studio](/studio/) and choose **Attach audio** for the first clip.
2. Set **Spoken language** to the language the group used, or leave **Auto-detect** for a multilingual model. Auto-detect compares languages from up to the first 30 seconds, so a bilingual introduction can affect the choice. If the group switched languages, check the [bilingual recording guide](/blog/transcribe-bilingual-audio/).
3. Choose a model and select **Transcribe**. The first use of a model downloads its weights into the browser. A Web Worker then processes the audio locally, so the recording is not uploaded to a transcription service. The [on-device transcription guide](/blog/on-device-transcription/) explains what is downloaded and stored.
4. When the draft appears, choose **Edit transcript** to replace names with labels and correct obvious punctuation. Choose **Save**, then **Download transcript** to keep a TXT copy.
5. Repeat for every clip. Store the TXT files with the clip numbers so each one can be traced back to its starting offset.

Dictator.bot keeps transcript history in the browser's local site storage. Download the files before clearing site data or switching browsers; the [browser transcript guide](/blog/save-browser-transcripts/) shows how to check that the saved copies are readable.

## Check attribution and preserve disagreement

Read one clip at a time with the audio playing. When a line contains a name, number, price, date, or decision, replay the passage and confirm the words and the speaker. A first draft can merge two voices into one turn, especially when participants interrupt each other.

The following invented example shows a correction in clip 4, which starts at 28:30 in the original recording:

```text
Draft at 02:15 in clip 4:
P2: We stopped using the paper form and moved everyone to the online portal in March.

Checked against the audio:
P1: We stopped using the paper form in March.
P2: [overlapping speech at 30:45] The online portal came later, in June.
Original time: 28:30 + 02:15 = 30:45
```

The draft gave both claims to P2. Listening with the participant map shows that P1 made the first statement and P2 corrected the date during an overlap. Keep the overlap marker, because neither the transcript nor the summary should present the exchange as one uninterrupted quote.

Use [overlapping speech notation](/blog/transcribe-overlapping-speech/) when two people speak at once, and mark an inaudible word as `[unclear]` instead of filling it from context. When a passage is going to be quoted in a report, follow the [quote verification guide](/blog/verify-a-quote-against-a-recording/) and keep enough surrounding text to show whether the speaker was agreeing, objecting, or describing a condition.

## Turn the checked transcript into a discussion summary

Keep two separate outputs: an anonymized transcript with labels and timestamps, and a short summary that names themes, evidence, and unresolved questions. Do not let the summary become the only record of what participants said; a reader should be able to follow each summary point back to a labeled passage.

Use a template like this one:

```text
Session:
Date, duration, and moderator:
Consent record location:
Participant labels used in transcript:
Original recording and clip list:
Transcript file names:

Theme 1:
Short claim:
Supporting passages (clip + original time + label):
Dissent or condition:
Unresolved question:

Theme 2:
Short claim:
Supporting passages (clip + original time + label):
Dissent or condition:
Unresolved question:

Follow-up:
```

Before sharing, remove details that could identify a participant. Digital.gov's model agreement notes that recordings and quotes can be shared without names or faces and that identifying details should be removed. Replace participant names with labels, check the summary for quotes that reveal a workplace or a rare event, and keep the original recording and private key in restricted storage. The [redaction guide](/blog/redact-a-transcript-before-sharing/) shows how to produce and verify a separate copy for a specific audience.

If the session needs decisions and owners, convert the checked summary into minutes with the [meeting minutes guide](/blog/turn-transcript-into-meeting-minutes/). For a research report, keep the discussion themes separate from action items; participants may describe a problem without agreeing on a solution.

## Sources

- [Nielsen Norman Group: Focus Groups in UX Research](https://www.nngroup.com/articles/focus-groups/)
- [Digital.gov: How to develop user testing participant agreements](https://digital.gov/resources/how-develop-user-testing-participant-agreements)
- [Dictator.bot README: models, formats, limits, and browser processing](https://github.com/rusakoff/dictator/blob/main/README.md)
- [Dictator.bot audio limits and decoding checks](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
- [Dictator.bot English interface labels](https://github.com/rusakoff/dictator/blob/main/src/lib/i18n.ts)
- [Dictator.bot transcript storage](https://github.com/rusakoff/dictator/blob/main/src/lib/records.ts)
