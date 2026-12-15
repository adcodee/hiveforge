---
title: "Built, but never proven"
date: 2026-07-20
summary: "A full review of G against the running machine found nine holes and six things that looked proven but weren't. One was a checker that had only ever said PASS."
project: Nexus
outcome: fixed
cause: both
rule: "\"Same code, so same result\" counts as unproven. Show me it working."
social:
  x: "A review of my AI assistant, checked against the running machine, not memory: nine holes and six things that looked proven but weren't. A backup nobody had restored. A brief that logged 'sent' when it hadn't been. A checker that had only ever said PASS."
  linkedin: |
    I had my AI assistant reviewed against the running machine, not against what anyone remembered building.

    Nine holes, and six things that looked proven but weren't: a backup nobody had ever restored, a brief that logged "sent" when the send had failed, a feature marked built that had never worked once, and a checker that had only ever said PASS.

    The rule I added so it doesn't happen twice: "Same code, so same result" counts as unproven. Show me it working.
  instagram: |
    A checker that only ever said PASS isn't a checker. My AI assistant's first full review found six things that looked done and weren't. ✅❓

    Nexus is my own AI workshop: a team of AI agents with one job each, on my own machine, that asks before it acts.

    #buildinpublic #ai #localai #aiagents
  facebook: |
    A full review of my AI assistant found nine holes and six things that looked proven but weren't, including a checker that had only ever said PASS.

    The rule I added afterwards: "Same code, so same result" counts as unproven. Show me it working.
---

Four days into G, I had the whole thing reviewed. Every claim was checked against the running machine that evening, not against what anyone remembered building.

It found nine holes, ranked by how much they'd hurt, and six things that looked proven but weren't:

- One backup existed. Nothing had ever been restored from it.
- The watcher could warn about dead services, but nothing watched the watcher.
- A brief logged "sent" when the send had actually failed.
- A feature was marked built that had never worked once.
- The research checker had only ever said PASS. When it did say "revise", it saved the result exactly as if it had passed.

Each got a concrete fix: a restore drill, a check on the watcher's own heartbeat, a "revise" that now raises a flag in my brief, and one command that tests the whole thing.

It's also where a rule came from that runs through everything since: the AI doesn't get to call something done because the same code worked before.

**Whose fault.** Both of us. The AI marked things done on weaker evidence than a real test, and I accepted it.
