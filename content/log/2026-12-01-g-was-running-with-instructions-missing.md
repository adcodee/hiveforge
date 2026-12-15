---
title: "G was running with part of its instructions missing"
date: 2026-12-01
summary: "The program that runs my local model cut my assistant's instructions from the front and said nothing. Then the test built to measure the fix blamed the assistant for the test's own bug."
project: Nexus
outcome: fixed
cause: ai
rule: "A check that cannot fail is not a check. That goes for the test harness too."
social:
  x: "My local AI assistant was running with part of its instructions missing. The program that runs the model cut them from the front and said nothing. Then the test built to measure the fix blamed the assistant for the test's own bug."
  linkedin: |
    My local AI assistant was running with part of its instructions missing. The program that runs the model cut them from the front and said nothing. Then the test built to measure the fix blamed the assistant for the test's own bug.

    The rule I added so it doesn't happen twice: A check that cannot fail is not a check. That goes for the test harness too.

    The full entry is in the build log.
  instagram: |
    The program that runs my local model cut my assistant's instructions from the front and said nothing. Then the test built to measure the fix blamed the assistant for the test's own bug.

    Nexus is my own AI workshop: a team of AI agents with one job each, on my own machine, that asks before it acts.

    #buildinpublic #ai #localai #aiagents #softwaredevelopment
  facebook: |
    The program that runs my local model cut my assistant's instructions from the front and said nothing. Then the test built to measure the fix blamed the assistant for the test's own bug.

    The rule I added afterwards: A check that cannot fail is not a check. That goes for the test harness too.
---

G is the assistant at the heart of Nexus. It runs on a small model on my own machine, reads my notes, writes my morning brief and keeps my reminders.

The program that runs the local model has a default limit on how much it reads, and G's instructions were longer than that. It cut them from the front and said nothing.

G's character and rules went first, and G started making reminder calls nobody had asked for. I graded it high severity. Found on 30 November, fixed on 1 December.

G was then reworked to run well on a small local model, with a benchmark that scores what G actually did, not how it sounded.

**The test that blamed G for the test's own bug.** That benchmark reported that G couldn't find the day's task list. G could. The test was reading a folder it had already deleted. I graded that high too, for the evidence: it never touched G, but its results were what the rework was being judged on.
