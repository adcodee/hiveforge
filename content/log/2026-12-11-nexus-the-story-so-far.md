---
title: "Nexus: building a local AI system as a non-coder with AI"
date: 2026-12-11
summary: "How one local assistant turned into a table of AI agents with one person over all of them: the governance, the fuck-ups, and why a different company's model reviews the work."
project: Nexus
outcome: shipped
cause: both
rule: "A backup is not a backup until something has been restored from it. Prove it again after the machine changes."
social:
  x: "I started with one local AI assistant. It became a table of agents, each with one job, and me over all of them. Over 1,000 commits since late August. The honest version, fuck-ups included: two months with no backups, and an auditor that always said PASS."
  linkedin: |
    I started with one local AI assistant on my own machine. It turned into a table of agents, each with one job, a desktop app to oversee them and a phone app for when I'm away from the desk.

    There is no boss AI. One short page of principles sits above every agent. The agent that builds does not mark its own work: a model from a different company reviews it. And nothing that matters happens without my word.

    Over 1,000 commits since late August. I'm not a coder, and I don't think one person could have done that by hand in the same time.

    The post has the fuck-ups too: two months with no backups, an auditor that always said PASS, and a test that blamed the assistant for the test's own bug.
  instagram: |
    One local AI assistant turned into a whole table of them. Each has one job. None of them is the boss. I am. 🤖

    Over 1,000 commits since late August, and the honest list of what went wrong along the way.

    #buildinpublic #ai #localai #aiagents #softwaredevelopment
  facebook: |
    I started with one local AI assistant on my own machine. It turned into a table of AI agents, each with one job, and one person over all of them.

    This is the story so far: how it is governed, what went wrong, and what I'd carry forward.
---

Started in the summer of 2026 as a local companion. Something that could talk on the desktop and over Telegram, remember my notes, and report what had actually happened instead of inventing it. G. Then the pieces around it: a watcher that doesn't use a model, a research agent that only sends questions out, a design agent that only sends scrubbed briefs, a containment lab that tries to break the same rules the live system uses, and a sandbox for when generated code actually has to run.

Then it stopped being one assistant and became a table. Seats, each an agent with one job. Chambers, each a workspace where a fixed set of seats does one kind of work. A desktop app, the Hub, where I see who is at the table, what they did, and what is waiting for my word. A phone app for when I'm away from the desk. G stayed as the one voice that tells me what the others did.

There is no boss AI. One short page of principles sits above every agent, whichever company's model it runs on. Each area runs its own work and none of them directs the others. When work crosses from one area to another it goes as a written hand-off. The agent that builds does not mark its own work: a model from a different company reviews it. And over all of it, one person. Every agent answers to me, and nothing that matters happens without my word.

The constraint was the same throughout. Local-first. No model where plain code will do. Outside actions only behind an explicit grant. Secrets never reach the model. The model proposes; a layer that is not a model enforces.

I'm not a coder. I say what I want in plain English, look at what comes back, say what is wrong with it, and go again. The system got built the same way as the others: plans with the stronger models, implementation and iteration, then reviews that treated the code and the running machine as hostile. Most of the real progress came from those reviews finding the things that were built but never proven, or proven only in the easy case.

## The pattern that kept repeating

Write the spec. Build the thin slice. Verify against the running machine, not the docs. Find the hole. Fix the root cause so the next check fails if it regresses. Rinse. Repeat.

The July audit was the clearest version. One backup snapshot existed; nothing had ever been restored from it. The watcher could alert on dead services but nothing watched the watcher. The search index could go stale and nothing reloaded it. Flags piled up forever. An outside audit passed while wrong on the facts, because it audited a stale plan. Each one got a concrete fix: a restore drill, a dead-man timer on the watcher's heartbeat, a safe reindex, an expiry on flags, one command that self-tests the whole thing, and an auditor whose "revise" raises a flag instead of quietly updating.

Containment followed the same shape. Sealed-off scenarios that push on the real boundaries and come back PASS or ESCAPE. The first run of all ten, on 23 July, did not pass: one scenario failed and one crashed. Ten of ten on every recorded run since. The lab never touches my real notes.

The sandbox was a new class of risk. Everything before it was text in, text out. A script that gets run is code that executes. So two gates: review the exact script, then an explicit go that re-checks it hasn't changed. The escape test found two real bugs before the sandbox was trusted. A passing test is not a standing guarantee; it gets re-run after any change.

## What happened after that

**The control panel lost its hands.** The first Hub could run commands. In October it was rebuilt to read, show and ask, and redesigned again in November around how I actually use it.

**The table.** Seats got written job cards and a pinned version of the tool they run on. Each seat can reach what its job needs and no more. Seats send nothing themselves: notices come through one place, in one calm voice.

**Chambers.** A content chamber that takes a history topic from research to script, voice, pictures and a finished short video, with my approval at each stage. Every step is a seat with a name I gave it: the History Researcher, the Script Writer, the Sound Producer, the Visual Director, and a Compliance Checker that flags anything I should look at twice. It makes real published Shorts. An arena where two or more models do the same task blind and I judge before I know whose is whose. A factory: live coding sessions from two companies' models inside the Hub, where a session shows a card before it runs a command or edits a file, and I answer yes or no.

**The watcher learned the machine.** Since October it watches the computer's own health as well as the notes, and writes a monthly page of what went wrong.

**Telegram went.** I switched it off in late November. Its place is taken by the Hub and by my own iPhone app, which I use through TestFlight: the morning brief, health, a chat with G, notices, and approving a voice, pictures or a video from anywhere. The phone reaches my machine over a private network, not the open internet.

**Research left the local model.** G used to do a weekly round of research itself. I retired that in October. A small local model reading the open web is the easiest kind to talk into something it shouldn't do, and it sits on the same machine as my notes. So the reading moved to seats that run on a big provider's model, which reasons better about what it is being fed: the History Researcher for the content chamber, and the Market Watcher.

**The hand-offs moved.** The coordination ledger started as hand-off and state notes kept with my own notes. It now lives in a private place on GitHub: findings, hand-offs and state, where cloud sessions can read the same record and stay in step with each other.

**G got smaller and better.** On 1 December G was reworked to run well on a small local model, with a benchmark that scores what G actually did, not how it sounded. The assistant that reads my private notes runs on my own machine.

**N is a work in progress.** A clean, small version of the assistant, meant for other people to start from. It is built and tested. It is not released.

## Why Grok reviews Claude

Claude does most of the coding. Grok reviews it. I found that a Grok review catches things a review by Claude's strongest model misses, and I put that down to context. Grok gets one batch of changed code and nothing else, so all it looks for is where the holes are. The session that wrote the code is carrying everything it has done that day, squeezed down again and again. It is cheaper as well, because the reviewer reads the change and not the whole history.

The same thinking is where the factory is going. One main session that opens other sessions as agents, each with a clear brief and only the context its job needs. The small jobs go to the small models: Haiku for comments and simple lines, Sonnet to write the code, Opus for the harder security work, Fable for research, planning and anything critical. That only works because the cheap end of AI got good this year.

## The fuck-ups

Most of what goes wrong is ordinary: a mistake, a fix, a rule. These are the ones I'd grade higher. None of them is a way into the machine, and I won't write about those here.

- **Two months with no backups, and the old ones locked.** July's audit made me prove a restore. In late August I moved the machine to a new operating system. The backup job stopped, and the health check that should have shouted was still looking where the old system kept things, so nobody told me until October. That wasn't the only move. The machine went from Windows to Ubuntu to Arch, and somewhere along the way the old backups ended up locked behind a password I couldn't find. The AI had told me what to do with it. I didn't press save on my password ledger. I lost a fair bit of what was on the old system. I found the password later, on a post-it note, I think. Backups run again now, read back and verified, and the health check watches the right place. The password is mine. The check that looked in the wrong place was the AI's.
- **An auditor that always said PASS.** A review that cannot fail is decoration.
- **A sandbox that looked contained because nothing ran in it.** Nothing escaped because nothing started.
- **A tool updated itself, and the video line stopped.** One of the command-line AI tools the seats run on updated when I opened it by hand in October. The seats refused to run on a version they weren't pinned to, which is what a pin is for, so no video was made the next day. The first check of the new version came back "clean" and was wrong; it had looked at the wrong thing. A few days later the research seat failed every run for four days with nothing more than "reported an error". The first fix landed the next day and the last of it in early November. Auto-update is off, and the watcher tells me when that tool changes under a pin. Mine for opening it; the AI's for the wrong "clean".
- **G was running with part of its instructions missing.** The program that runs the local model has a default limit on how much it reads, and G's instructions were longer than that. It cut them from the front and said nothing. G's character and rules went first, and G started making reminder calls nobody had asked for. Graded high. Found on 30 November, fixed on 1 December.
- **The test that blamed G for the test's own bug.** The benchmark built to measure that rework reported that G couldn't find the day's task list. G could. The test was reading a folder it had already deleted. Graded high "for the evidence": it never touched G, but its results were what the rework was being judged on.

## What the AI actually changed

Not magic. The local model still fabricates, still prints formatting marks as literal stars, still produces authoritative-looking patches that are wrong. What it changed was the ability to keep a full local system moving (companion, watcher, containment, a table of seats, a desktop app and a phone app) without being the person who writes every line or keeps every boundary in their head.

- Specs and job cards concrete enough to implement against, then get reviewed against the running machine.
- Implementations that mostly followed the plan, so the bugs that survived were usually in the assumptions or the untested edge.
- Reviews that found the untested backup, the silent failures, the checks that could not fail.
- Speed on the practical pieces: the workspace that refuses to overwrite, the two-step send on the design agent, a grant that can be withdrawn in one move.

The mistakes were real. Holdings G made up. Search that lost the subject on a follow-up question. A coordination plan that assumed the desktop panel could become the hub and keep a live terminal. A reminder that needed G to read a time the way I say it, so "half six" now gets a question back instead of a guess. A post missed because a note had the wrong Monday in it. All of it visible because the checks actually ran against the machine.

## What I'd carry forward

- Check the running machine, not the document that describes it.
- A backup is not a backup until something has been restored from it. Prove it again after the machine changes.
- A check that cannot fail is not a check. That goes for the test harness too.
- Seats run on pinned tools, and something watches the pins.
- Seats send nothing. One voice tells me what happened.
- G changes something only on my own words, and asks when it isn't sure what I said.
- The local model no longer does the web research. A bigger one does.
- The model proposes. A layer that is not a model enforces.
- A different company's model reviews the work. I do the merge.

## What it is now

Over 1,000 commits across seven repositories since late August. I don't think one person could have done that by hand in the same time.

In daily use: the Round Table, the Hub, the content chamber, the factory on the desktop, and G, which reads my notes, writes a daily brief, keeps reminders and watches the machine's health. In use through TestFlight: the phone app. Built and used now and then: the arena. One command still self-tests the whole thing.

Parked: the design agent. It was good at the code sketches it made, but I haven't been doing much design, I couldn't get the subscription for the model it ran on, and the open version I was waiting for never came out, as far as I know. It would be too big for my desktop anyway. Beside the main machine sits an old laptop, where G first started, kept as the clean pair of hands. The containment lab is still there. It checks that what G does with my notes is safe and that none of it can end up on the internet, and it doesn't get run as often as it should.

Still a lot left. Nobody else can install it today. The factory tried on more real work. The old code sandbox is turning into the coding chamber, and that is still in the works. A bigger machine, so I can run a bigger local model, something around 70 billion parameters. That is expensive with RAM and GPU prices where they are. The sensitive tier, the part of my notes that gets the closest watch, is there and I don't use it as much as I should. Continuous learning for G, so it gets better at the programs it uses, was planned and never started.

The interesting part is the same as the other projects. A non-coder kept a local AI system moving (companion, watcher, containment, a table of agents, and the governance that makes the rest safe) by owning the product decisions and letting AI handle the next implementation and review pass. The reviews caught things. The grants stayed explicit. The decisions stayed human.

That's the showcase. Not "AI built my local assistant." More: here's what becomes possible when the person who wants the system owns the boundaries, and the AI owns the next careful pass, and both get checked against the running machine before anything is trusted.
