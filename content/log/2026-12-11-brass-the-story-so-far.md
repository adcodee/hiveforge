---
title: "Brass: building real finance software as a non-coder with AI"
date: 2026-12-11
summary: "Four months of building a finance app for self-employed people by directing AI agents: what got built, what broke, whose fault it was, and the rules that came out of it."
project: Brass
outcome: shipped
cause: both
rule: "Nothing is marked fixed until it is live in production, with evidence."
social:
  x: "I'm self-employed and not a coder. In four months I built a finance app by directing AI agents. Here's the honest version: what shipped, the fuck-ups, whose fault each one was, and the rules I added afterwards."
  linkedin: |
    I'm self-employed, and nobody does your tax for you when you are. So I built a finance app, Brass, by directing AI agents. I'm not a coder.

    This is the story so far: about four months, around 370 commits, a web app and a phone app on the same backend.

    It includes the parts that went wrong. A sign-in fault found by an AI attack team. Half the app dark for days because I missed one letter out of my own email address. A mileage sum that both the AI and I got wrong.

    Every one of them ended in a rule. The main one: nothing is fixed until it is live, with evidence.
  instagram: |
    I'm self-employed. Nobody does your tax for you. So I built my own finance app with AI agents. 📱

    Four months in: what shipped, what broke, and whose fault it was. Including the time one missing letter in my email took half the app down.

    #buildinpublic #ai #selfemployed #selfassessment #softwaredevelopment
  facebook: |
    I'm self-employed and not a coder. I built a finance app, Brass, by directing AI agents.

    This is the story so far: what got built, what broke, whose fault it was, and the rules I added so it doesn't happen twice.
---

I'm self-employed, and nobody does your tax for you when you are. That is the whole reason this exists: Self Assessment, and the rest of what you carry when you work for yourself.

There was a version before this one. Pocket Accountant, just for me: bank exports loaded in as files, my tax as a taxi driver, my investments, even a budget. I lost all of it when I moved the computer to a new operating system and couldn't get back into my backups. I gave up on it. I came back when the UK started making tax digital.

The one in this log started on 5 August 2026. Same name, same idea: something to stop me guessing at the tax figure every year from a mess of bank exports and mileage logs. Web app, one user, me. Import statements, categorise, see the profit, the mileage allowance, the rough Self Assessment number. Useful enough that I kept using it.

Then it grew. Multi-tenant. Real accounts. A proper name (it was Pocket Accountant, then Graft for under three hours, then Brass, all on the same day in September). Native mobile app as the main product. Bank feed. HMRC sandbox. A second trade, so my other self-employed work could sit next to the taxi work. A way to connect an AI assistant to your own savings figures, with consent and a switch to turn it off. All of it still sitting on the same core idea: one place for the numbers that actually matter, business and personal, without the usual "pick a category and hope" dance.

I'm not a coder. Self-employed, a taxi driver, self-taught on the bits that mattered (Linux, a bit of Python, how to talk to the tools). The heavy lifting came from AI: mostly Claude, with a second model from a different company reviewing. Specs, plans, implementations, then independent reviews that found the things that would have bitten later. That's the part that still feels like the real unlock.

## The pattern that kept repeating

Write a spec. Get a plan. Build. Review. Find the holes the plan didn't catch. Fix. Repeat.

It started on day two. The first full load of my own bank history failed, and the cause was real life, not a bug in the reader: three identical purchases at the same shop on the same day look like one transaction if you only compare the fields. Fixed so that loading the same statement twice changes nothing. That one check, "run it again and the count must not move", has been reused on everything since.

The bank feed was the big one. Standing orders and direct debits were available, so the "bills this week" idea stopped being a fantasy. Consent clock, a cutover date so old statement imports didn't double up with the feed, tokens kept where only the server can reach them. Looked solid task by task. Then a review of the whole branch caught the thing that would have fired on the first real connection: existing accounts never got linked, so a connect would have created duplicates, and the statement guard failed open on the old rows. Late-evening summer transactions filed a day late, which at the quarter boundary means the wrong tax quarter. No single task owned any of it; every one sat in the gap between two tasks that had each passed review. Fixed the clear parts, left the merge decision as mine. The next day's work found more of the same kind: a buffer figure stuck on a stale balance, and the nightly digest telling me to export the exact file that would duplicate the feed. All of this was found before the feed had touched a real bank.

Same shape elsewhere.

- When the app went from one user to many, parts of it would have shown one user's business records to another. Found two days after the multi-user change went live, while checking something else. I was the only account then, and I still am. The fix came with a sweep of the rest of the app, which found more of the same.
- Diagnostics added during one fix put token values into error text. Adding logging is publishing; the place the log ends up is part of the change.
- Database permissions that looked revoked and weren't.
- Isolation tests that passed even when the read they were testing had failed. That suite was then made to fail on purpose, to prove it could.
- A migration that looked like it dropped five indexes but didn't, because two of them were constraints.
- The mileage line was wrong from both sides. Mine: I was putting the car wash and cleaning through on top of the mileage rate. I thought the rate only covered fuel. It covers maintenance as well. The AI's: its sums said I should be claiming more than I was, and the rate it held for the new tax year was stale. I'm not an accountant and it was only an AI telling me, so I didn't take it. I stuck to plain mileage. That probably means I pay a little more tax than I have to.
- Notifications built for one user. The nightly digest went to one chat, mine. Now each account links its own, and has to prove it with a code before anything is sent there.
- My own setup baked into everyone's. Around 218 categorising rules written for my taxi work applied to every account, and my own notes showed on every dashboard. Fine with one user, wrong with two. Moved behind a fence: each account has its own rules, and a new account gets an honest empty state.

The native app becoming primary made the drift obvious. The phone kept its own copy of the tax maths, and its figure could come out different from the website's: it read at most 1,000 transactions, and a taxi trade passes that well inside a year. The review list had the same limit. A failed PIN check could freeze the splash screen. The fix was to stop duplicating the calculation: the website became the service the phone calls, and the app's copy of the tax code was deleted. That shipped in October.

## The fuck-ups

Most of what goes wrong is ordinary: a mistake, a fix, a rule. These are the few I'd grade higher. I won't describe how to reproduce any of them.

- **A high-severity fault in sign-in.** Found by the attack team below, in November. The attack team's one high: fixed and live. Two pieces of code, each sensible alone, wrong together.
- **The domain.** Half the app dark for days over one letter missing from my own email address. No AI involved. Mine.
- **The fuck-up to be: one user's records, shown to another.** The cross-user fault above. It hurt nobody, because the only user was me. With a second account it would have been the worst thing on this page. An app built for one person carries that assumption into corners nobody thinks to look in. The AI built it that way because I asked for a tool for me; then I asked for a tool for everyone and neither of us went back through the old corners until two days after it was live. Both of us.

## What happened after that

**The domain went dark.** On 5 November the app's domain was suspended by the registrar. The "verify your address" message had never reached me, because I'd missed a letter out of my email address when I typed it in. I spent days looking for that email and asking the provider what was going on. The wrong address was on their website the whole time, staring me in the face. Tax figures, uploads, password resets, the legal pages and the AI connection were all unreachable until it was lifted. The servers were fine the whole time.

**An AI team tried to break in.** I'd been watching government bodies and banks get hacked, and I wanted to know how mine would stand up. So in late November I set Claude's strongest model to attack a copy of the app, twice. We called the team Krypteia. They found one high-severity fault in sign-in, and limits on the connected AI that were not enforced everywhere they needed to be. I'm not going to describe how either worked. Both are fixed and live. It found holes here and there, and the app was mostly secure. I don't take that as the last word. The big providers' models have a lot of guardrails, so there is a limit to how hard they will really attack. Better prompting might have found more. Or the app is secure. It gets tested again before anyone else is let in.

**The fixes had faults too.** Every fix was reviewed by an agent that hadn't written it, and then by a model from a different provider. Those reviews found faults in the fixes, and reviews of those found smaller ones. A large share of what the ledger holds now is this: findings from reviewing our own repairs.

**The phone app crashed at launch.** Nothing in the app had changed for five weeks. The build machine had moved to a newer version of Apple's tools, and the next two builds crashed on opening. One of those two was also built from the wrong branch by mistake. Fixed in the third.

**Android.** First internal release at the end of November. It then showed "Item not found" for most of a day. The fix was waiting.

## What the AI actually changed

Not magic. It still needs direction, and it still invents plausible-sounding plans that are wrong in the details. What it did was let a non-coder keep the whole system in their head while shipping the next piece.

- Specs and plans that were concrete enough to implement against, then get reviewed.
- Implementations that mostly followed the plan, so the bugs that showed up were usually in the plan itself.
- Reviews that treated the code as hostile. Found the critical on the bank feed before any real connect. Found the cross-user reads. Found the places where adding logging created a new leak.
- Iteration speed. Multi-trade support, the tax export screen, the PIN lock that sits on top of real sign-in, the consent clock: none of these were multi-week side quests.

The mistakes were real. Plans that assumed a connection already existed. Checks that failed open on bad data. Diagnostics that published tokens. A rehearsal that passed on a copy of the database that turned out to be one step ahead of the real one, so the same change would have failed live. All of it visible in the history because the process kept the ledger.

## The rules that came out of it

- Every fault a review finds gets a row in a ledger: severity, status, and a reason if I accept it instead of fixing it. An open critical or high finding fails the gate.
- Nothing is marked fixed until it is live in production, with evidence.
- Agents never change the production database. They write the change and the checks; I apply it.
- A rehearsal on a copy proves nothing about the order things must be applied in on the real one. Check the real one.
- Error messages and logs carry a code and a plain message. Never the data.
- New database tables start closed. A check compares production's permissions against what they should be, and it is built to raise an alert if the check itself didn't run.
- The work is reviewed by a seat that didn't build it, and then by a model from another provider.
- I do the merges.

## What it is now

In numbers, on 11 December 2026: a little over four months, about 370 commits and 29 merged pull requests on the web side, 45 database migrations, and around 680 automated tests at the last count in late November.

Web app and native mobile (Expo) talking to the same backend. Private beta; sign-up is closed. Native is the primary product: by late October every page the website then had also had a screen in the app, and tax and dashboard figures are calculated once on the server and served to both. Bank feed built, reviewed and tested against a stand-in; it has not touched a real bank yet. HMRC sandbox chain working. Multi-tenant with isolation checks that actually fail when they should. iOS on TestFlight, Android on internal testing.

Still a lot left. Production bank access. Live filing windows. Payments. The newest settings screens, which exist on the website and not yet on the phone. The bits that only matter once other people are using it.

The interesting part isn't the feature list. It's that a self-employed taxi driver who is not a developer could keep a real finance app moving (bank sync, tax logic, multi-tenant data, native mobile, the security surface that comes with all of it) by treating AI as the implementer and reviewer, and staying responsible for the decisions and the mistakes. The reviews caught things. The decisions stayed human. The thing shipped.

That's the showcase. Not "AI built my app." More: here's what becomes possible when the non-coder owns the product and the AI owns the next implementation pass, and both of them get checked.
