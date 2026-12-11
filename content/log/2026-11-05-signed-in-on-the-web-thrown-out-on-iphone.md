---
title: "Sign-in worked on the web and threw you out on an iPhone"
date: 2026-11-05
summary: "Sign-in worked on the web and bounced you straight back out on an iPhone. It only showed once a build reached TestFlight."
project: Patch Access
outcome: fixed
cause: both
rule: "A change is proven by a signed build on a real device, not by the build passing."
social:
  x: "Sign-in on my taxi app worked on the web and bounced you straight back out on an iPhone. It only showed once a build reached TestFlight. Packaging an app for phones found a whole class of fault that never shows on a desk."
  linkedin: |
    Sign-in on my taxi app worked on the web and bounced you straight back out on an iPhone. It only showed once a build reached TestFlight. Packaging an app for phones found a whole class of fault that never shows on a desk.

    The rule I added so it doesn't happen twice: A change is proven by a signed build on a real device, not by the build passing.

    The full entry is in the build log.
  instagram: |
    Sign-in worked on the web and bounced you straight back out on an iPhone. It only showed once a build reached TestFlight.

    #buildinpublic #ai #taxi #smallbusiness #softwaredevelopment
  facebook: |
    Sign-in worked on the web and bounced you straight back out on an iPhone. It only showed once a build reached TestFlight.

    The rule I added afterwards: A change is proven by a signed build on a real device, not by the build passing.
---

Sign-in worked on the web and bounced you straight back out on an iPhone. It only showed once a build reached TestFlight.

Native packaging had its own version of the same cycle. Build workflows, signing, permission wording, two different ways of managing iOS dependencies depending on the version.

First Android builds failed because the build file pointed at a folder that only exists on my own machine. First iOS builds failed on missing schemes or wrong flags.

Each one got root-caused, fixed in the repo, then proven by an actual signed build that reached a device.

**Whose fault.** Both of us.
