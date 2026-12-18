---
title: "ClearFOSS: Lesbarer Code für freie Open-Source-Projekte"
linkTitle: "Leitfaden"
description: "Kurzfassung der ClearFOSS-Leitlinien auf Deutsch: acht Kriterien für lesbaren Code, Stufen, Systemprompt und Badges."
translationKey: guidelines
toc: true
---

**Version 1.0 · Dezember 2026** · Frei nutzbar, anpassbar und teilbar.

Dies ist die deutsche Kurzfassung. Die vollständigen Leitlinien mit
Prüfanleitung, Berichtsvorlage und Linter-Tipps gibt es
[auf Englisch](../guidelines.html).
{.lead}

> Freier Code ist erst wirklich offen, wenn Menschen ihn verstehen.

## Wozu?

ClearFOSS gibt einfache Leitlinien für Quellcode, den **auch Neue lesen
können**: Menschen, die mitmachen wollen, Forschende, die prüfen wollen, was
eine Software berechnet, und alle, die lernen wollen. Für jede
Programmiersprache und jede Projektgröße.

Wenn KI-Werkzeuge beim Schreiben helfen, bleiben die Menschen verantwortlich,
die den Code veröffentlichen. Das geht nur, wenn sie jeden Teil lesen und
verstehen können.

ClearFOSS deckt **nicht** Sicherheit, Lizenzen oder Community ab. Dafür gibt
es den OpenSSF Best Practices Badge, die OSPS Baseline, die OpenSSF Scorecard
und für Transparenz die
[Glass-Box-Kriterien](https://thedivingshellyfish.github.io/glassbox/criteria/).

## Die acht Kriterien

Alle Zahlen sind **Empfehlungen**. Jedes Projekt schreibt seine eigenen Werte
in eine `READABILITY.md`.

| ID | Kriterium | Empfehlung |
|---|---|---|
| RC-1 | Einfacher Code, wenig Verschachtelung | höchstens 3 Ebenen in einer Funktion |
| RC-2 | Verständliche Namen | der Name sagt, was eine Funktion tut oder ein Wert ist |
| RC-3 | Überschaubare Dateilänge | etwa 120 Codezeilen; mindestens 75 % der Dateien bleiben darunter |
| RC-4 | Modularer Code | eine Aufgabe pro Funktion, ein Thema pro Datei |
| RC-5 | Jede Sprache in eigenen Dateien | kein Inline-CSS/-JS in HTML, kein HTML/CSS als String im Code |
| RC-5a | Keine langen Strings im Code | SVG, Base64, HTML, SQL, UI-Texte und Daten in eigene Dateien |
| RC-6 | Kommentare überall, in einfachen Worten | jede Datei und Funktion hat einen kurzen Kommentar; das *Warum* wird erklärt |
| RC-7 | Barrierefreie Oberfläche | Oberflächen erfüllen WCAG 2.0 Stufe AA |

Projekte ohne Oberfläche (eine Bibliothek, ein Kommandozeilen-Werkzeug)
markieren RC-7 als *nicht zutreffend*.

## Ampeln und Stufen

Jedes Kriterium bekommt bei einem Audit eine Ampel: grün (erfüllt), gelb
(meist erfüllt), rot (nicht erfüllt) oder weiß (nicht zutreffend).

| Stufe | Bedeutung | Wer entscheidet |
|---|---|---|
| **adopted** | `READABILITY.md` mit eigenen Werten, KI-Assistenten bekommen den Systemprompt | das Projekt selbst |
| **basic** | RC-1, RC-3, RC-5 und RC-5a grün oder gelb, Kopfkommentar in jeder Datei | ein Audit |
| **exemplary** | alle Kriterien grün (RC-7 darf *nicht zutreffend* sein), Stichprobe von einem Menschen gelesen | ein Audit |

Ein Badge verlinkt immer auf seinen Nachweis und fällt eine Stufe zurück,
wenn eine Stufe nicht mehr erfüllt ist.

## Mit einem KI-Assistenten bauen

Der ClearFOSS-Systemprompt gibt KI-Assistenten die acht Regeln, bevor sie
Code schreiben. Auf der [Startseite](index.html#prompt) kannst du ihn mit den
Werten deines Projekts füllen, auf Deutsch oder Englisch, wahlweise mit den
Glass-Box-Regeln für Impressum, Lizenzen, KI-Offenlegung und Datenschutz.
Speichere ihn dort, wo dein Werkzeug Anweisungen liest, zum Beispiel in
`CLAUDE.md`, `AGENTS.md` oder `.github/copilot-instructions.md`.

## Prüfen

Die [Prüfung auf der Startseite](index.html#check) nimmt sich ein öffentliches
GitHub-Repository oder einen Ordner auf deinem Rechner vor, direkt im Browser. Das Ergebnis ist
eine erste Schätzung, kein Audit: RC-2 und RC-4 kann nur ein Mensch beurteilen.
