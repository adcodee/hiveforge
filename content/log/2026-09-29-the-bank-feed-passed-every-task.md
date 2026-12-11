---
title: "The bank feed passed every task and failed as a whole"
date: 2026-09-29
summary: "The bank feed looked solid task by task. Then a review of the whole branch caught the thing that would have fired on the first real connection."
project: Brass
outcome: fixed
cause: both
rule: "Review the whole branch, not only each task. The faults sit in the gaps between tasks."
social:
  x: "My app's bank feed looked solid task by task. Every piece had passed review. Then a review of the whole branch caught what would have gone wrong on the first real connection. Every fault sat in the gap between two tasks that had each passed."
  linkedin: |
    My app's bank feed looked solid task by task. Every piece had passed review. Then a review of the whole branch caught what would have gone wrong on the first real connection. Every fault sat in the gap between two tasks that had each passed.

    The rule I added so it doesn't happen twice: Review the whole branch, not only each task. The faults sit in the gaps between tasks.

    The full entry is in the build log.
  instagram: |
    The bank feed looked solid task by task. Then a review of the whole branch caught the thing that would have fired on the first real connection.

    #buildinpublic #ai #selfemployed #selfassessment #softwaredevelopment
  facebook: |
    The bank feed looked solid task by task. Then a review of the whole branch caught the thing that would have fired on the first real connection.

    The rule I added afterwards: Review the whole branch, not only each task. The faults sit in the gaps between tasks.
---

The bank feed was the big one. Standing orders and direct debits were available, so the "bills this week" idea stopped being a fantasy. A consent clock. A cutover date so old statement imports didn't double up with the feed. Tokens kept where only the server can reach them.

It looked solid task by task.

Then a review of the whole branch caught the thing that would have fired on the first real connection. Existing accounts never got linked, so a connect would have created duplicates. Late-evening summer transactions filed a day late, which at the quarter boundary means the wrong tax quarter.

No single task owned any of it. Every one sat in the gap between two tasks that had each passed review.

The next day's work found more of the same kind: a buffer figure stuck on a stale balance, and the nightly digest telling me to export the exact file that would duplicate the feed.

All of this was found before the feed had touched a real bank.

**Whose fault.** Both of us. The AI built each task to its brief. I had split the work so that nobody owned the joins.
