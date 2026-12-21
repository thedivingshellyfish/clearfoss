# ClearFOSS

[![ClearFOSS: adopted](static/img/badge-adopted.svg)](READABILITY.md)

**Readable code for free and open source projects.**

> Free code is only truly open when people can understand it.

ClearFOSS gives simple guidelines for readable code: for newcomers who want to
contribute, researchers who want to check what software calculates, and anyone who
wants to learn. Eight criteria (RC-1 to RC-7, with RC-5a) work three ways:

1. **Guidelines** for people: [`content/en/guidelines.md`](content/en/guidelines.md)
   (German summary: [`content/de/leitfaden.md`](content/de/leitfaden.md))
2. **A system prompt** for AI coding assistants, so code is readable from the start
3. **An audit** with traffic lights and badges: *adopted*, *basic*, *exemplary*

The website lets you try all three: build your system prompt, make a
README badge, and check a GitHub repository or a folder on your computer.

ClearFOSS covers readability and accessibility. It is one of three sister projects,
each asking one question of free software built with AI:

| Project | Question |
|---|---|
| [Glass Box](https://thedivingshellyfish.github.io/glassbox/) | Can I look inside? (transparency, licences, AI disclosure, privacy) |
| **ClearFOSS** | Can I understand what I see? (readable code) |
| [ValidFOSS](https://thedivingshellyfish.github.io/validfoss/) | Can I rely on it, now and later? (tests, sources, human review) |

## Try it

The website is built with [Hugo](https://gohugo.io), the same way as the Glass Box
and jellyqda websites: pages from Markdown in `content/`, templates in `layouts/`,
and the interactive tools as plain JavaScript in `static/js/`. The script
`tools/setup_hugo.sh` downloads the pinned Hugo version and checks it by SHA-256.

```bash
export PATH="$(bash tools/setup_hugo.sh):$PATH"
```

```bash
hugo server
```

Then open <http://localhost:1313>. `hugo --gc` builds the site into `public/`.
On GitHub, the workflow in `.github/workflows/pages.yml` builds and publishes the
site to GitHub Pages on every push to `main` (enable it once under
*Settings › Pages › Source: GitHub Actions*).

On a phone, the site can be added to the home screen (*Add to home screen* or
*Install app*). It then opens in its own window with the ClearFOSS icon.
It needs a connection: there is no offline mode.

## Free and private

- ClearFOSS is **free to use**, without a paywall, account or sign-up.
- It **collects no usage data**: no cookies, no tracking, no analytics, so nothing can
  be sold or monetised.
- The website **loads nothing from other servers**: fonts and images are part of it.
- It remembers your colour mode **only in your own browser** (localStorage).
  Clearing site data removes it.
- **Folder check:** files are read in your browser and never leave your computer.
- **GitHub check:** only when you press “Check repository”, your browser asks GitHub
  (`api.github.com`, `raw.githubusercontent.com`) for the file list and files of the
  repository you entered. GitHub sees your IP address, as with any visit to GitHub.
  Don't press the button, and nothing is sent.
- The server that hosts the website can see that the page was opened, like any web server.

## Project files

| Path | What it is |
|---|---|
| `hugo.toml` | website settings: languages, menus |
| `content/en/`, `content/de/` | the pages as Markdown, including the guidelines |
| `layouts/` | page templates (Hugo); header and footer exist only once |
| `data/` | interface texts in English and German, criteria, quiz, demo code, the four ideas of readable code (`steps.json`) and the sister projects (`family.json`) |
| `static/css/`, `static/js/` | look and behaviour of the website (no frameworks) |
| `static/templates/` | templates for the system prompt, READABILITY.md, the Glass Box rules and the ValidFOSS notes |
| `static/img/`, `static/fonts/`, `brand/` | logo, badges, logos of the sister projects (`img/family/`), app icons, fonts, brand preview |
| `static/site.webmanifest` | name, colours and icons for installing the site as a web app |
| `tools/setup_hugo.sh` | downloads the pinned Hugo version, checked by SHA-256 |
| `READABILITY.md` | this project's own ClearFOSS values and exceptions |
| `GLASSBOX.md`, `AI_DISCLOSURE.md` | Glass Box self-assessment and AI disclosure |
| `CLAUDE.md` | the ClearFOSS system prompt with this project's values, for AI assistants |
| `CITATION.cff` | how to cite ClearFOSS |
| `.github/workflows/` | website on GitHub Pages, Glass Box check |

## Licences

Code: [MIT](LICENSE) · Content: [CC0 1.0](LICENSE-CONTENT.md) ·
Fonts: [SIL OFL 1.1](static/fonts/OFL.txt)

## Responsible

Shelly Pröhl | jellyqda\
c/o infinit access g.U.G.\
Franz-Mehring-Platz 1\
10243 Berlin\
Germany

Email: jellyqda @ systemli.org\
ORCID: [0009-0007-8371-9465](https://orcid.org/0009-0007-8371-9465)

Cite ClearFOSS with [`CITATION.cff`](CITATION.cff).
