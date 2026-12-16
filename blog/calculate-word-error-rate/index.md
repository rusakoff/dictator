---
slug: "calculate-word-error-rate"
title: "How to calculate word error rate for a transcript"
description: "Calculate word error rate (WER) with a worked example and a short Python check. Learn how to compare transcripts from the same recordings."
excerpt: "Divide the number of substituted, deleted, and inserted words by the number of words in a verified transcript. Three edits against a ten-word reference give a word error rate of 30%."
coverAlt: "A magnifying glass over two lines of word-shaped blocks, with one block highlighted in pale green"
cover: /blog-images/calculate-word-error-rate/cover.webp
category: Guides
date: "2026-12-16"
published: true
featured: false
related:
  - measure-transcription-speed
  - edit-an-audio-transcript
---

Pick a short recording and write down what you hear as you replay it. That transcript is your reference. Keep a copy of the speech recognizer's draft before you start correcting it, so you can calculate word error rate (WER) on the original output.

## Count the edits and divide by the reference length

Line up the words in the two transcripts in the order they were spoken. Find the fewest edits needed to turn the draft into the reference. Count a wrong word as a substitution, a missing word as a deletion, and an extra word as an insertion. If the draft skips the second word, line up the words that follow before counting another error.

`WER (%) = 100 × (substitutions + deletions + insertions) ÷ reference words`

This example uses invented text. Both lines are lowercase, with sentence punctuation removed.

| Version | Text |
| --- | --- |
| Reference | please send the revised budget to maya before noon today |
| Draft | please send the budget to mia before noon today thanks |

The draft drops `revised` (deletion), changes `maya` to `mia` (substitution), and adds `thanks` (insertion). The reference has 10 words, so `100 × (1 + 1 + 1) ÷ 10 = 30%`. Insertions can push the score above 100% when the total edits outnumber the reference words.

## Check the example with Python

Install JiWER with `python -m pip install jiwer` and run the code below. JiWER returns `0.3` for this pair of transcripts. The percent format prints it as `30%`.

```python
from jiwer import process_words

reference = "please send the revised budget to maya before noon today"
draft = "please send the budget to mia before noon today thanks"
result = process_words(reference, draft)
print(result.substitutions, result.deletions, result.insertions)
print(f"{result.wer:.0%}")
# 1 1 1
# 30%
```

Use the same scorer for each draft. When several alignments use the same number of edits, the counts by error type can differ even when the WER is identical.

## Compare models on the same recordings

1. Use the kind of audio you plan to transcribe. [Check each reference against the audio](/blog/edit-an-audio-transcript/). If a word is unintelligible, use a shorter excerpt you can verify and score that same excerpt for every model.
2. Save an unedited draft from each model for every clip. In [Dictator Studio](/studio/), use **Attach audio** to select the file and **Download transcript** to save each result. Record the model and language settings alongside each draft.
3. Set the scoring rules before you compare drafts. For a test of spoken words, lowercase the reference and drafts and strip sentence punctuation. Decide how to treat fillers and forms such as `12` and `twelve`. Apply those rules to copies of all the texts so the original formatting is available for review.
4. Align and score each clip against its own reference. To report one score for the set, add up the edits and reference words before dividing. For example, 3 edits in a 10-word clip and 9 in a 90-word clip give 12 edits across 100 words, or 12% WER.

## Replay words that can change the meaning

Change `before` to `after` in the ten-word reference and the score is 10%. Anyone following the draft would send the budget too late. If someone will act on a transcript, replay those passages and check details such as who gets the file and when it's due. If two models give you equally usable text, [time both on the same clip](/blog/measure-transcription-speed/) before choosing one.

## Sources

- [Hugging Face Audio Course on speech recognition metrics and normalization](https://huggingface.co/learn/audio-course/chapter5/evaluation)
- [JiWER usage documentation for word scoring and alignment](https://jitsi.github.io/jiwer/usage/)
