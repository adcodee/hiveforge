---
title: "Patch: building a taxi operator platform as a non-coder with AI"
date: 2026-12-11
summary: "A year of building the booking and dispatch system I use for my own taxi work, with AI agents doing the coding: the pattern, the seven high-severity faults, and the rules they left behind."
project: Patch Access
outcome: shipped
cause: both
rule: "Check a payment provider's message names against a real captured message. Never from memory."
social:
  x: "A year of building my own taxi booking and dispatch system with AI agents. The honest version includes this: no card payment was ever marked paid by itself. Not one. It took a real £1 job to prove the fix. The rules that came out of it are in the post."
  linkedin: |
    I drive a taxi, and I built the booking and dispatch system I run the work on. AI agents write the code. I set the rules and check the work.

    This is the story of the first year: about 680 commits, staff apps on iPhone and Android, card payments, and the start of opening it to other operators.

    It also covers the seven faults I graded high, all fixed and live. The worst: no card payment was ever marked paid by itself. The tests passed because the tests used the same invented message the code was waiting for. I found the last piece with my own £1 test job.

    The rule that came out of it: check against the real thing, never from memory.
  instagram: |
    Taxi driver. Built my own booking and dispatch system with AI agents. 🚕

    One year in, the honest version: what works, and the day I found out no card payment had ever been marked paid by itself.

    #buildinpublic #ai #taxi #smallbusiness #softwaredevelopment
  facebook: |
    I built the booking and dispatch system I use for my own taxi work, with AI agents doing the coding.

    This is the first year: what got built, the faults I graded high, whose fault each was, and the rules I added afterwards.
---

Started as Dash, in November 2025. A working tool for the actual job: logging operator jobs, tracking settlements, handling inbound booking texts, a staff app for the day-to-day, a customer booking side. The first commits are files I uploaded by hand, one at a time. I was moving the computer to another operating system and put the project on GitHub as a backup. That move went smoothly and I lost nothing. Useful enough that it stayed in production and kept growing with the work. It was renamed Patch Access in June 2026.

Then the direction shifted. Multi-tenant software for other drivers and operators, following the same shape as my finance app. One account is one business. Members with roles. The existing data stays under the original business. The customer booking portal becomes a feature you turn on once documents are approved. Staff and admin sides continue for my own use even when public intake is closed.

I'm not a coder. The platform got built the same way as the rest: specs, plans, implementations, then independent reviews that treated the code as hostile. Most of the real progress came from that loop, not from any single clever prompt.

## The pattern that kept repeating

Write the spec. Get the plan. Build on a branch. Review. Find the holes. Fix. Rehearse on a real copy before touching production. Repeat.

The multi-tenant move was the big one. Data ownership, row-level rules, triggers, and a careful runbook that rehearses the whole migration on a hosted copy first. Snapshot the counts, apply the migrations, verify, probe the API, then the production day with the same checks. The rehearsal caught a gap in the test harness that would have failed the assertion suite on the day. The production run used the same steps.

Security reviews did the same job elsewhere. September had three separate sweeps that each found doors with no lock on them: things that changed data or showed personal details without asking who was calling. An outside pass in early October found more, all confirmed against the code and fixed test-first, and a review of the whole branch then found further instances of the same patterns. A booking reference on its own was enough to look a booking up, and references could be guessed. Sign-in that worked on the web and bounced you straight back out on an iPhone, which only showed once a build reached TestFlight.

Native packaging had its own version of the same cycle. Build workflows, signing, permission wording, two different ways of managing iOS dependencies depending on the version. First Android builds failed because the build file pointed at a folder that only exists on my own machine. First iOS builds failed on missing schemes or wrong flags. Each one got root-caused, fixed in the repo, then proven by an actual signed build that reached a device.

And real data kept finding what tests didn't. The job history screen broke once the real list of jobs grew long enough. The parser for booking texts needed real messages to learn that people write "18.45", misspell weekdays and say "for tomorrow". A test run on real phones on 18 November produced one large pull request of fixes on its own.

## The fuck-ups

Most of what goes wrong is ordinary: a mistake, a fix, a rule. These are the ones I'd grade higher. The ledger has seven findings marked high for this project, and every one is fixed and live. I won't describe how to reproduce any of them.

- **No card payment was ever marked paid by itself.** Not one. The code was waiting for a message the payment provider never sends. The tests passed because the tests sent the same invented message. Payment links had the same root: they came back with nothing to say which booking they were for. The AI wrote both from memory; I never put a real card through it. Both of us.
- **The payment listener said "all fine" when it wasn't**, so the provider never tried again.
- **Production was making practice payment links.** I found this with my own £1 test job on 3 December: the link opened a pretend checkout. A real customer would have "paid" nothing. A setting that defaulted the wrong way and that nobody had checked on the live server. Mine as much as anyone's.
- **The website's chat assistant answered nobody.** A setting was missing on the host. Found on 7 December, in a test session on production. For however long it had been like that, it looked fine from where I sat.
- **A fix that needed fixing.** I asked for a daily spending cap on the paid services the app calls. The review of that cap found it could be got round. High severity, in the repair.
- **A phone feature that would have broken in the next build.** The plumbing between the phone and the server dropped the one thing the feature needed. Caught in review before that build went out.
- **I switched off the only alarm.** In late November I turned Telegram off, on purpose. New customer bookings had only ever been announced there, and it was also where I got my invoices for the paid account jobs. Both were put right quickly. New bookings now reach me in the staff app as push notifications, on iPhone and Android, and the invoices can be pulled up inside the app. In the end, turning Telegram off was not a big problem.

The payments one changed how the whole operation works. Those findings were marked fixed in November. Then the rule changed: nothing is fixed until it is live, with evidence. I reopened them and left the gate red on purpose until a real card had gone through. It went through on 3 December, and that same test is what found the practice-links fault.

## What the AI actually changed

Not magic. It still produces plans that assume a connection already exists, or that a permission did what the comment said it did. What it changed was the ability to keep moving a production system that has customer apps, staff apps, a booking chatbot and a multi-tenant backend, without being the person who writes every line.

- Specs and runbooks concrete enough to rehearse on a copy and then execute against production.
- Implementations that mostly followed the plan, so the bugs that survived were usually in the assumptions.
- Reviews that found the guessable references, the unlocked doors, the iPhone sign-in gap, the places where adding a feature created a new hole.
- Speed on the practical pieces: the booking-closed switch that fails closed, the cancel button that was missing on the phone layout, the consent wording for location sharing, the purge job for old pending texts.

The mistakes were real too. Stacked pull requests that conflicted. A migration number that collided. A chatbot that told a real customer their booking for the following week was completed, and gave the time an hour early. Income counted twice when a booking was moved to a personal job. The website describing a car I no longer drive. A database history that said nine migrations had never been applied when all nine were plainly there, run by hand. Tests that passed on a newer version of Python than the live server runs. All of it visible because the process kept the ledger and the reviews actually ran.

## The rules that came out of it

- Check a provider's message names against a real captured message. Never from memory.
- Test lists against a database the size of the live one.
- Nothing is fixed until it is live, with evidence. If that means the gate stays red, it stays red.
- To know what production has, look at production. Not at the history, and not at a passing local run.
- Agents write the runbook. We go through it together, step by step, and I run it on production. You could let the AI do it. But then it needs far more freedom over production, and when it makes a mistake there it can be a very big one: a whole load of things wired together, one pin missing, and nobody can find it, the AI included. Doing it myself is also how I understand how everything works.
- The most critical changes get a mock first. A database change is run on a branch, we note how the database reacts, and that can change how we do it on production.
- A test step handed to me says which screen and which side, and has been checked to be reachable.
- I do the merges, after a model from another provider has reviewed.

## What it is now

In numbers, on 11 December 2026: just over a year, about 680 commits, pull requests numbered up to 114, database migrations numbered up to 99.

Staff apps on both platforms: iPhone on TestFlight, Android on Play internal testing, with push notifications, a home-screen widget, voice shortcuts and live job tracking on the lock screen. Admin back office. Booking intake that can be closed with a switch and fails closed if the setting is missing. Card payments proven end to end with a real card. A money record of who collected what, and a weekly settlement with each operator that says who paid whom. Alerts in the staff app; Telegram is off. Multi-tenant foundation applied and the data moved, with the new backend running in shadow beside the old one. A findings ledger and a gate on every pull request since late November.

Still a lot left. The rest of the multi-tenant cutover. The customer iPhone app, which is parked. Return journeys. Customer bookings, which are closed for now: taking bookings from the public means holding people's personal details, and the data protection paperwork has to be in place first. The bits that only matter once other operators are actually using it. One thing was built and then parked: a digital taxi rank.

The interesting part is the same as the other project. A non-coder kept a live operator platform moving (mobile apps on both platforms, booking flows, payments, multi-tenant data, the security and packaging work that comes with it) by owning the product decisions and letting AI handle the next implementation and review pass. The reviews caught things. The runbooks got rehearsed. The decisions stayed human.

That's the showcase. Not "AI built the taxi app." More: here's what becomes possible when the person who actually drives the work owns the product, and the AI owns the next careful pass, and both get checked before anything touches production.
