---
title: "No card payment was ever marked paid by itself"
date: 2026-12-03
summary: "Not one. The code was waiting for a message the payment provider never sends, and the tests passed because they sent the same invented message."
project: Patch Access
outcome: fixed
cause: both
rule: "Check a payment provider's message names against a real captured message. Never from memory."
social:
  x: "No card payment in my taxi app was ever marked paid by itself. Not one. The code was waiting for a message the payment provider never sends. The tests passed because the tests sent the same invented message."
  linkedin: |
    No card payment in my taxi app was ever marked paid by itself. Not one. The code was waiting for a message the payment provider never sends. The tests passed because the tests sent the same invented message.

    The rule I added so it doesn't happen twice: Check a payment provider's message names against a real captured message. Never from memory.

    The full entry is in the build log.
  instagram: |
    Not one. The code was waiting for a message the payment provider never sends, and the tests passed because they sent the same invented message.

    #buildinpublic #ai #taxi #smallbusiness #softwaredevelopment
  facebook: |
    Not one. The code was waiting for a message the payment provider never sends, and the tests passed because they sent the same invented message.

    The rule I added afterwards: Check a payment provider's message names against a real captured message. Never from memory.
---

No card payment was ever marked paid by itself. Not one.

The code was waiting for a message the payment provider never sends. The tests passed because the tests sent the same invented message. Payment links had the same root: they came back with nothing to say which booking they were for.

The payment listener also said "all fine" when it wasn't, so the provider never tried again.

Those findings were marked fixed in November. Then the rule changed: nothing is fixed until it is live, with evidence. I reopened them and left the gate red on purpose until a real card had gone through.

It went through on 3 December. And that same test found another one: production was making practice payment links. My own £1 test job opened a pretend checkout. A real customer would have "paid" nothing. A setting that defaulted the wrong way and that nobody had checked on the live server.

All of it is fixed and live now, proven with a real card.

**Whose fault.** Both of us. The AI wrote the payment code from memory. I never put a real card through it. The practice links are mine as much as anyone's.
