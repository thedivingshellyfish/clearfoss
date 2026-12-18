# ClearFOSS

[![ClearFOSS: adopted](img/badge-adopted.svg)](READABILITY.md)

**Readable code for free and open source projects.**

> Free code is only truly open when people can understand it.

ClearFOSS gives simple guidelines for readable code: for newcomers who want to
contribute, researchers who want to check what software calculates, and anyone who
wants to learn. Eight criteria (RC-1 to RC-7, with RC-5a) work three ways:

1. **Guidelines** for people: [`docs/readable-code-audit.md`](docs/readable-code-audit.md)
2. **A system prompt** for AI coding assistants, so code is readable from the start
3. **An audit** with traffic lights and badges: *adopted*, *basic*, *exemplary*

The website (`index.html`) lets you try all three: build your system prompt, make a
README badge, and check a GitHub repository or a folder on your computer.

ClearFOSS covers readability and accessibility. For transparency, licences, AI
disclosure and privacy it works together with
[Glass Box](https://thedivingshellyfish.github.io/glassbox/criteria/).

## Try it

The website has no build step. Because it loads its own files, open it through a
small local web server instead of double-clicking `index.html`:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. On GitHub, the workflow in
`.github/workflows/pages.yml` publishes the site to GitHub Pages on every push to
`main` (enable it once under *Settings › Pages › Source: GitHub Actions*).

On a phone, the site can be added to the home screen (*Add to home screen* or
*Install app*). It then opens in its own window with the ClearFOSS icon.
It needs a connection: there is no offline mode.

## Free and private

- ClearFOSS is **free to use**, without a paywall, account or sign-up.
- It **collects no usage data**: no cookies, no tracking, no analytics, so nothing can
  be sold or monetised.
- The website **loads nothing from other servers**: fonts and images are part of it.
- It remembers your language and colour mode **only in your own browser**
  (localStorage). Clearing site data removes it.
- **Folder check:** files are read in your browser and never leave your computer.
- **GitHub check:** only when you press “Check repository”, your browser asks GitHub
  (`api.github.com`, `raw.githubusercontent.com`) for the file list and files of the
  repository you entered. GitHub sees your IP address, as with any visit to GitHub.
  Don't press the button, and nothing is sent.
- The server that hosts the website can see that the page was opened, like any web server.

## Project files

| Path | What it is |
|---|---|
| `index.html`, `css/`, `js/` | the website (no build step, no frameworks) |
| `i18n/`, `data/`, `templates/` | texts in English and German, examples, prompt templates |
| `img/`, `fonts/`, `brand/` | logo, badges, app icons, fonts, brand preview |
| `site.webmanifest` | name, colours and icons for installing the site as a web app |
| `docs/readable-code-audit.md` | the ClearFOSS guidelines and audit |
| `READABILITY.md` | this project's own ClearFOSS values and exceptions |
| `GLASSBOX.md`, `AI_DISCLOSURE.md` | Glass Box self-assessment and AI disclosure |
| `CLAUDE.md` | the ClearFOSS system prompt with this project's values, for AI assistants |
| `CITATION.cff` | how to cite ClearFOSS |
| `.github/workflows/` | website on GitHub Pages, Glass Box check |

## Licences

Code: [MIT](LICENSE) · Content: [CC0 1.0](LICENSE-CONTENT.md) ·
Fonts: [SIL OFL 1.1](fonts/OFL.txt)

## Responsible

Shelly Pröhl | jellyqda\
c/o infinit access g.U.G.\
Franz-Mehring-Platz 1\
10243 Berlin\
Germany

Email: jellyqda @ systemli.org\
ORCID: [0009-0007-8371-9465](https://orcid.org/0009-0007-8371-9465)

Cite ClearFOSS with [`CITATION.cff`](CITATION.cff).
