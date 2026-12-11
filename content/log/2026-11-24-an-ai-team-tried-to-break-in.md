---
title: "I set an AI team to break into my own app"
date: 2026-11-24
summary: "I'd been watching government bodies and banks get hacked, so I set an AI team to attack a copy of my finance app. They found one high-severity fault in sign-in."
project: Brass
outcome: fixed
cause: both
rule: "The work is reviewed by a seat that didn't build it, and then by a model from another provider."
social:
  x: "I'd been watching banks and government bodies get hacked, and wanted to know how my own app would stand up. So I set Claude's strongest model to attack a copy of it. We called the team Krypteia. They found one high-severity fault in sign-in."
  linkedin: |
    I'd been watching banks and government bodies get hacked, and wanted to know how my own app would stand up. So I set Claude's strongest model to attack a copy of it. We called the team Krypteia. They found one high-severity fault in sign-in.

    The rule I added so it doesn't happen twice: The work is reviewed by a seat that didn't build it, and then by a model from another provider.

    The full entry is in the build log.
  instagram: |
    I'd been watching government bodies and banks get hacked, so I set an AI team to attack a copy of my finance app. They found one high-severity fault in sign-in.

    #buildinpublic #ai #selfemployed #selfassessment #softwaredevelopment
  facebook: |
    I'd been watching government bodies and banks get hacked, so I set an AI team to attack a copy of my finance app. They found one high-severity fault in sign-in.

    The rule I added afterwards: The work is reviewed by a seat that didn't build it, and then by a model from another provider.
---

I'd been watching government bodies and banks get hacked, and I wanted to know how mine would stand up.

So I set Claude's strongest model to attack a copy of the app, twice. We called the team Krypteia.

They found one high-severity fault in sign-in, and limits on the connected AI that were not enforced everywhere they needed to be. I'm not going to describe how either worked. Both are fixed and live.

The sign-in one was two pieces of code, each sensible alone, wrong together.

It found holes here and there, and the app was mostly secure. I don't take that as the last word. The big providers' models have a lot of guardrails, so there is a limit to how hard they will really attack. Better prompting might have found more. Or the app is secure. It gets tested again before anyone else is let in.

**The fixes had faults too.** Every fix was reviewed by an agent that hadn't written it, and then by a model from a different provider. Those reviews found faults in the fixes, and reviews of those found smaller ones.

**Whose fault.** Both of us.
