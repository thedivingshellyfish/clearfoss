---
title: "Eine gläserne Box: So arbeitet ClearFOSS selbst"
linkTitle: "Glass Box"
description: "Wo ClearFOSS bei den Glass-Box-Kriterien steht, wie KI genutzt wurde, was wohin gesendet wird, und eine Reflexion der verantwortlichen Person."
translationKey: transparency
---

ClearFOSS folgt den [Glass-Box-Kriterien](https://thedivingshellyfish.github.io/glassbox/criteria/)
für transparente, freie Software.
{.lead}

## KI-Offenlegung {#disclosure}

Website, automatische Prüfung, Logo, Badges und Systemprompt wurden mit
Claude Code (Anthropic) geschrieben, nach dem Konzept und den Anweisungen der
verantwortlichen Person. Übersetzungen wurden mit KI entworfen. Die
vollständige Erklärung steht in AI_DISCLOSURE.md im Repository.

Idee, Kriterien und alle Entscheidungen bleiben bei Menschen: was in den
Leitlinien steht, was veröffentlicht wird und wann.

Bisher geprüft: die eigene ClearFOSS-Prüfung der Seite, automatische
WCAG-2.0-Tests mit axe-core, Browsertests in Handy- und Desktopbreite. Noch
nicht erledigt: eine vollständige menschliche Durchsicht jeder Datei und
Tests mit Screenreader-Nutzenden.

## Datenschutz {#privacy}

Diese Seite lädt nichts von anderen Servern: Schriften und Bilder gehören zu
ihr. Keine Cookies, kein Tracking, keine Statistik.

Dein Farbmodus wird nur in deinem eigenen Browser gespeichert.
Ordner-Prüfungen verlassen deinen Rechner nie.

Nur wenn du auf der Werkzeug-Seite „Repository prüfen“ drückst, fragt dein
Browser GitHub (api.github.com, raw.githubusercontent.com) nach den Dateien
dieses Repositorys. GitHub sieht dann deine IP-Adresse. Drückst du nicht,
wird nichts gesendet.

## Reflexion {#reflection}

Ich lerne Programmieren im Dialog mit KI: Ich frage nach, lasse mir
erklären, probiere aus. Das macht Software-Entwicklung zugänglicher, auch für
Menschen ohne Informatik-Ausbildung. Aber wenn KI das Programmieren
niedrigschwelliger macht, darf das Ergebnis nicht wieder zur Blackbox werden.
Das Wissen dieser Systeme stammt zu großen Teilen aus freier Software und
freiem Wissen, gesammelt oft ohne Zustimmung, betrieben von Konzernen. Ich
nutze sie trotzdem, und ClearFOSS ist mein Versuch, etwas zurückzugeben:
Regeln dafür, dass Code lesbar, prüfbar und weitergebbar bleibt, wer oder was
ihn auch geschrieben hat.

— Shelly Pröhl
