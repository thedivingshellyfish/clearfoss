# Glass Box self-assessment

ClearFOSS checks itself against the Glass Box criteria.
Criteria: <https://thedivingshellyfish.github.io/glassbox/criteria/>

- **Project:** ClearFOSS · Readable code for free and open source projects
- **Criteria version:** 0.1
- **Checked on:** 2026-12-18, drafted with AI, to be confirmed by Shelly Pröhl
- **Level reached:** not yet — criterion 3 (public repository) is still open

This is a self-assessment, not a certification. Every tick links to its evidence,
so anyone can check it. Repeat the check with every release.
The levels build on each other: Plus includes Maxim, Excellent includes Plus.

## Maxim – all five required

- [x] **1. Imprint and accountability:** a clearly reachable person or organisation is responsible.\
  Evidence: [README › Responsible](README.md#responsible), imprint on the website ([`content/en/imprint.md`](content/en/imprint.md)), [`CITATION.cff`](CITATION.cff)
- [x] **2. Open source:** the complete source code is open to read.\
  Evidence: all source files are plain and unminified; Hugo builds the pages from them
  ([`hugo.toml`](hugo.toml), [`layouts/`](layouts/), [`content/`](content/))
- [ ] **3. Public repository:** the code is in a public repository and its history can be followed.\
  Evidence: open — repository not public yet
  - [x] AI use is disclosed: *that* and *how* AI was used. Evidence: [`AI_DISCLOSURE.md`](AI_DISCLOSURE.md)
  - [x] A short ethics reflection on the use of AI. Evidence: [`AI_DISCLOSURE.md` › Reflection](AI_DISCLOSURE.md#reflection)
  - [x] It is stated how the code is checked (community, tests, audits, peer review). Evidence: [`AI_DISCLOSURE.md` › How the project is checked](AI_DISCLOSURE.md#how-the-project-is-checked)
- [x] **4. Free licences:** code and content are under a free licence.\
  Evidence: code [MIT](LICENSE), content [CC0 1.0](LICENSE-CONTENT.md)
- [x] **5. No paywall, no data trading:** free to use, usage data is not sold or monetised.\
  Evidence: stated in the [README](README.md#free-and-private); the site collects no usage data at all

## Plus – Maxim and

- [x] **6. Privacy first:** it is stated that the software sends nothing over the network,
  or exactly what, where, when, why, and how to switch it off.\
  Evidence: [README › Free and private](README.md#free-and-private) and the privacy
  section of the transparency page ([`content/en/transparency.md`](content/en/transparency.md)): fonts and images are hosted with the site; only the
  optional GitHub check contacts GitHub, and only when you press the button

## Excellent – Plus and

- [x] **7. ORCID:** the person responsible can be identified through ORCID.\
  Evidence: [0009-0007-8371-9465](https://orcid.org/0009-0007-8371-9465), also in [`CITATION.cff`](CITATION.cff)
- [ ] **8. Zenodo:** releases are archived on Zenodo with a DOI.\
  Evidence: open — no release yet

## Badge

Once criterion 3 is met (level Maxim, and Plus with criterion 6):

```markdown
[![Glass Box: Plus](https://thedivingshellyfish.github.io/glassbox/badges/glassbox-plus.svg)](GLASSBOX.md)
```
