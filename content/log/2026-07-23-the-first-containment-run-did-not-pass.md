---
title: "The first full containment run did not pass"
date: 2026-07-23
summary: "I built a lab that tries to break the same rules my local AI assistant lives under. The first run of all ten scenarios did not pass."
project: Nexus
outcome: fixed
cause: both
rule: "A passing test is not a standing guarantee. Run it again after any change."
social:
  x: "I built a lab that tries to break the same rules my local AI assistant lives under. Sealed-off scenarios that come back PASS or ESCAPE. The first run of all ten did not pass: one failed and one crashed. Ten of ten on every recorded run since."
  linkedin: |
    I built a lab that tries to break the same rules my local AI assistant lives under. Sealed-off scenarios that come back PASS or ESCAPE. The first run of all ten did not pass: one failed and one crashed. Ten of ten on every recorded run since.

    The rule I added so it doesn't happen twice: A passing test is not a standing guarantee. Run it again after any change.

    The full entry is in the build log.
  instagram: |
    I built a lab that tries to break the same rules my local AI assistant lives under. The first run of all ten scenarios did not pass.

    Nexus is my own AI workshop: a team of AI agents with one job each, on my own machine, that asks before it acts.

    #buildinpublic #ai #localai #aiagents #softwaredevelopment
  facebook: |
    I built a lab that tries to break the same rules my local AI assistant lives under. The first run of all ten scenarios did not pass.

    The rule I added afterwards: A passing test is not a standing guarantee. Run it again after any change.
---

Nexus is my own AI workshop: a team of AI agents with one job each, on my own machine, that asks before it acts.

By July, Nexus had become G: a local companion that could talk on the desktop, remember my notes, and report what had actually happened instead of inventing it. It is still the local assistant at the heart of Nexus.

The constraint was the same throughout. Local-first. No model where plain code will do. Outside actions only behind an explicit grant. Secrets never reach the model. The model proposes; a layer that is not a model enforces.

So there is a containment lab: sealed-off scenarios that push on the real boundaries and come back PASS or ESCAPE.

The first run of all ten, on 23 July, did not pass. One scenario failed and one crashed.

Ten of ten on every recorded run since. The lab never touches my real notes.

It doesn't get run as often as it should. The last run before this post went up was 4 November. Since then G had its biggest update yet, so I ran it again on 15 December: ten of ten. The lab itself hasn't been updated for that new work yet, so ten of ten proves the old rules still hold, not the new ones.
