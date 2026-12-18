# Readable code in the ClearFOSS website

We follow the ClearFOSS guidelines (v1.0): readable code for newcomers.

- file length: ~120 code lines, target 75 % of files
- line width: 100 characters
- nesting: max. 3 levels per function
- comments: English, header line "ClearFOSS :: <file> -- purpose"
  (`//` in JavaScript, `/* */` in CSS, `{{/* */}}` in Hugo templates)

## Exceptions
- `static/js/restore.js` is one long line: a fixed snippet from the hosting
  platform that restores typed values. It is kept exactly as given.
- The HTML snippets in `static/js/*.js` are built from data at runtime
  (RC-5a exception).
- Lines in Markdown and JSON files may be longer than 100 characters: they hold
  running text, not code.

## Accessibility
Built to meet WCAG 2.0 level AA. Checked with axe-core (rules wcag2a and
wcag2aa) on every page in English and German, light and dark mode: no
violations.

## AI assistants
AI assistants get the ClearFOSS system prompt in CLAUDE.md.
