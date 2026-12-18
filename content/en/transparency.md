---
title: "A glass box: how ClearFOSS itself works"
linkTitle: "Glass box"
description: "Where ClearFOSS stands on the Glass Box criteria, how AI was used, what is sent where, and a reflection by the responsible person."
translationKey: transparency
---

ClearFOSS follows the [Glass Box criteria](https://thedivingshellyfish.github.io/glassbox/criteria/)
for transparent, free software.
{.lead}

## AI disclosure {#disclosure}

The website, the automatic check, the logo, the badges and the system prompt
were written with Claude Code (Anthropic), following the concept and
instructions of the responsible person. Translations were drafted with AI.
The full statement is in AI_DISCLOSURE.md in the repository.

The idea, the criteria and all decisions stay with people: what the
guidelines say, what is published, and when.

Checked so far: the site's own ClearFOSS check, automatic WCAG 2.0 tests with
axe-core, browser tests at phone and desktop width. Not yet done: a full human
review of every file and tests with screen reader users.

## Privacy {#privacy}

This site loads nothing from other servers: fonts and images are part of it.
No cookies, no tracking, no analytics.

Your colour mode is kept only in your own browser. Folder checks never leave
your computer.

Only when you press “Check repository” on the tools page does your browser ask
GitHub (api.github.com, raw.githubusercontent.com) for that repository's
files. GitHub then sees your IP address. Don't press it, and nothing is sent.

## Reflection {#reflection}

I learn programming in dialogue with AI: I ask, get things explained, try
them out. That makes software development more accessible, also for people
without a computer science background. But if AI makes coding easier to
reach, the result must not become a black box again. The knowledge of these
systems comes largely from free software and free knowledge, often collected
without consent, and run by corporations. I use them anyway, and ClearFOSS is
my attempt to give something back: rules that keep code readable, checkable
and shareable, whoever or whatever wrote it.

— Shelly Pröhl
