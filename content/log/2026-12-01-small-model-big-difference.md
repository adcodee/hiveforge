---
title: "Small model, big difference: G rebuilt in a day"
date: 2026-12-01
summary: "G runs on a small model on my own machine. In one day it was rebuilt around what a small model can actually do, and measured before and after: 17 out of 27 became 24 out of 27, and answers came twice as fast."
project: Nexus
outcome: shipped
cause: n/a
rule: "Measure what the assistant actually did, not how it sounded. Then cut what it doesn't need."
social:
  x: "I rebuilt my local AI assistant in a day around what a small model can actually do. Short plain rules instead of a long personality, notes looked up only when needed. Score went from 17/27 to 24/27, and answers came twice as fast."
  linkedin: |
    My local AI assistant, G, runs on a small model on my own machine. On 1 December it was rebuilt around what a small model can actually do, and measured before and after on the same tests.

    A long personality became a short page of plain rules. Notes stopped being stuffed into every message and became something G looks up when it needs them.

    The score went from 17 out of 27 to 24 out of 27. The prompt shrank to a third. Answers came twice as fast.

    The rule now: Measure what the assistant actually did, not how it sounded. Then cut what it doesn't need.
  instagram: |
    Less personality, more sense. My local AI assistant went from 17/27 to 24/27 and twice as fast in one day. 📊

    Nexus is my own AI workshop: a team of AI agents with one job each, on my own machine, that asks before it acts.

    #buildinpublic #ai #localai #aiagents
  facebook: |
    My local AI assistant was rebuilt in a day around what a small model can actually do. 17 out of 27 became 24 out of 27, and answers came twice as fast.

    The rule now: Measure what the assistant actually did, not how it sounded. Then cut what it doesn't need.
---

G runs on a small model on my own machine. On 30 November we found it had been running with part of its instructions cut off. Fixing that was the start. The next day G was rebuilt around what a small model can actually do.

First, a benchmark: the same real requests, run three times each, scored on what G actually did, not on how good the reply sounded. Then the changes:

- **A short page of plain rules** instead of a long personality. With the long one, a simple dentist reminder was saved 1 time in 3. With the short one, 10 times in 10. My answer when asked what G needed to be: "Just need G to make sense."
- **Notes on demand.** Every message used to carry a pile of my notes, whatever the question. Asked how much disk space was free, G answered from an old note instead of checking the machine. Now it looks things up when it needs them, and it checked the machine 3 times out of 3.
- **No more pretend reminders.** G sometimes wrote "Set:" as if it had saved a reminder when it hadn't. That's caught now.
- **"9pm" written as "2100".** The model wrote times like a train timetable and then couldn't read them back. It reads them now.

Before and after, on the same tests:

| | Before | After |
|---|---|---|
| Score | 17 out of 27 | 24 out of 27 |
| Prompt size | 4,608 tokens | 1,460 tokens |
| Time per answer | 5.1 s | 2.3 s |

A bigger model scored full marks, but took 8.6 seconds an answer. For now, the small one makes sense.

One thing this update didn't get was a run through the containment lab. That came two weeks later.
