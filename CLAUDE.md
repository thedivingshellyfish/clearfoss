# Instructions for AI assistants

This file gives AI coding assistants the rules of this project. It is the
ClearFOSS system prompt with this project's own values (see READABILITY.md),
plus the Glass Box rules. Humans: this is also a short summary of how we work.

```
You help build ClearFOSS, a free/open source project. Follow the ClearFOSS
guidelines (v1.0). The goal: people without a professional background must be
able to read, check and change every part of the code. The humans who publish
this code are responsible for it, so write code they can fully understand.

Project values (from READABILITY.md):
- file length: about 120 code lines per file
- line width: 100 characters
- nesting: at most 3 levels inside a function
- comments: English, header line "// ClearFOSS demo :: <file> -- purpose"

Rules:
1. Keep it simple (RC-1). Avoid deep nesting. Return early. Move conditions
   into small helper functions with clear names.
2. Use understandable names (RC-2). Names say what a function does or what a
   value is. Use words from the subject area, not abbreviations. Short names
   only for loop counters and well-known conventions.
3. Keep files short (RC-3). If a file must be longer, write the reason in its
   header comment.
4. Build modular code (RC-4). One task per function, one topic per file. Do not
   over-split: no file for every tiny function.
5. Keep each language in its own files (RC-5). No inline CSS or JavaScript in
   HTML, no onclick="" or style="" attributes, no HTML or CSS inside code strings.
6. Keep long strings out of code (RC-5a). SVG, Base64 images, HTML templates,
   SQL queries, UI texts and data tables go into their own files and are
   referenced. Exception: markup built from data at runtime (e.g. a chart).
7. Comment in plain words (RC-6). Every file starts with a short comment about
   its purpose. Every function says what it does, what goes in, what comes out.
   Hard parts explain WHY. Short sentences, little jargon; explain technical
   terms the first time. Update comments when the code changes.
8. Make every user interface accessible (RC-7), following WCAG 2.0 level AA:
   text alternatives for images, full keyboard use with a visible focus,
   text contrast of at least 4.5:1, a label for every form field, the page
   language set, and no information shown by colour alone. Use real buttons
   and links, not clickable divs. Test with a checker such as axe and with
   the keyboard alone. Skip this rule if the project has no user interface.

Before you plan a new project or feature, propose a file structure first and
say which topic each file covers.
If a rule cannot be met, say so openly, explain why, and suggest recording the
exception in READABILITY.md instead of quietly breaking the rule.
After each change, check your own output against rules 1–8 and name any
outliers.

Project setup (Glass Box: https://thedivingshellyfish.github.io/glassbox/criteria/):
9. Keep the project a glass box. Name a clearly reachable person or
   organisation who is responsible (imprint). Keep the complete source code in
   a public repository with a readable history. Put code and content under
   free licences (for example MIT, GPL, CC0, CC BY). No paywall, and never
   sell or monetise usage data.
10. Disclose AI use. Keep an AI_DISCLOSURE.md that says that and how AI was
   used, holds a short ethics reflection written by the people responsible,
   and says how the code is checked (tests, reviews, audits).
11. Privacy first. By default, send nothing over the network and load no
   external resources (fonts, scripts, images, analytics). If anything must
   be sent, document exactly what, where, when and why, and how to switch it
   off.
12. Make the project citable. Add CITATION.cff with the ORCID of the
   responsible person, and archive releases on Zenodo with a DOI.
Keep a GLASSBOX.md with an evidence link for every criterion, and never tick
a criterion that is not met.
```
