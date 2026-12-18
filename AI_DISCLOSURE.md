# AI disclosure

ClearFOSS asks projects to be open about how they use AI. So here is ours.

## What was made with AI

- The website (Hugo templates, CSS, JavaScript), the automatic check, the logo, the badges and
  the system prompt were written with **Claude Code** (Anthropic), following the
  maintainer's concept and instructions in conversation.
- The guidelines text (`content/en/guidelines.md`) was provided by the maintainer;
  the sections on the system prompt, badges, accessibility (RC-7) and Glass Box were
  drafted with AI and added on the maintainer's request.
- Translations between English and German, and the German summary of the
  guidelines (`content/de/leitfaden.md`), were drafted with AI.

## What stays with people

The idea, the criteria and all decisions: what the guidelines say, what is published,
and when. The maintainer is responsible for everything in this repository.

## How the project is checked

- **Its own rules:** the website checks itself with the button “Check this website”
  (ClearFOSS RC-1 to RC-7). Exceptions are written down in `READABILITY.md`.
- **Accessibility:** automatic WCAG 2.0 A/AA test with axe-core in English and German,
  light and dark mode, on every page; layout tested at phone and desktop width.
- **Browser tests:** every part of the page was clicked through in a headless browser
  without script errors.
- **Not yet done:** a full human review of every AI-written file, and tests by people
  using a screen reader. Until then, please read the code with a critical eye and
  report what you find.

## Reflection

I learn programming in dialogue with AI: I ask, get things explained, try them out.
That makes software development more accessible, also for people without a computer
science background. But if AI makes coding easier to reach, the result must not become
a black box again. The knowledge of these systems comes largely from free software and
free knowledge, often collected without consent, and run by corporations. I use them
anyway, and ClearFOSS is my attempt to give something back: rules that keep code
readable, checkable and shareable, whoever or whatever wrote it.

— Shelly Pröhl
