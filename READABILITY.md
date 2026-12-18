# Readable code in the ClearFOSS demo site

We follow the ClearFOSS guidelines (v1.0): readable code for newcomers.

- file length: ~120 code lines, target 75 % of files
- line width: 100 characters
- nesting: max. 3 levels per function
- comments: English, header line "// ClearFOSS demo :: <file> -- purpose"

## Exceptions
- `index.html` is longer than 120 code lines: the whole page structure stays in
  one place, so it works without a build step and reads from top to bottom.
- `js/restore.js` is one long line: a fixed snippet from the hosting platform
  that restores typed values. It is kept exactly as given.
- The HTML snippets in `js/*.js` are built from data at runtime (RC-5a exception).

## Accessibility
Built to meet WCAG 2.0 level AA. Checked with axe-core (rules wcag2a and
wcag2aa) in English and German, light and dark mode: no violations.

## AI assistants
AI assistants get the ClearFOSS system prompt in CLAUDE.md.
