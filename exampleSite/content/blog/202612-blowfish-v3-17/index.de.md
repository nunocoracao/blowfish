---
title: "Blowfish 3.17: lesbare Zahlen, einfachere Navigation und Galerien, die an ihrem Platz bleiben"
description: "Blowfish 3.17 formatiert große Zahlen in der Sprache der Seite, macht Kopfzeile und Brotkrümelnavigation mit Screenreader und Tastatur leichter bedienbar und behebt Fehler bei Galerien in Tabs."
date: 2026-12-30
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.17 ist da. Es macht große Zahlen leichter lesbar, vereinfacht Kopfzeile und Brotkrümelnavigation für Screenreader und Tastatur und behebt Galerien, die den Inhalt darunter verdeckten. Keine Option und kein Template wurde entfernt, beachte aber den Hinweis zu eigenem CSS weiter unten.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.17.0" target="_blank" >}}
Versionshinweise auf GitHub
{{< /button >}}

## Zahlen, die man lesen kann

Eine GitHub-Karte für ein großes Repository zeigte bisher `1341123`. Große Zahlen haben jetzt Tausendertrennzeichen, und zwar passend zur Sprache der Seite: `1.341.123` auf Deutsch, `1,341,123` auf Englisch.

Das gilt für die Repository- und Hugging-Face-Karten, die Wortzahl, die Anzahl der Artikel pro Tag sowie Aufrufe und Likes aus Firebase. Buttons mit Sternzahl auf der Startseite kürzen eine Million Sterne jetzt zu `1M` ab. Du musst nichts einstellen.

## Ein Link statt zwei

Logo und Website-Titel in der Kopfzeile waren zwei Links zur selben Seite. Mit der Tastatur musste man an beiden vorbei, und Screenreader lasen den Titel zweimal vor. Jetzt sind sie ein einziger Link, und die Kopfzeile sieht aus wie zuvor.

## Brotkrümelnavigation zum Anspringen

Die Brotkrümelnavigation ist jetzt ein beschrifteter Navigationsbereich. Wer einen Screenreader nutzt, kann direkt dorthin springen und hört den `/` zwischen den Links nicht mehr. Die Beschriftung ist in alle 36 Sprachen des Themes übersetzt.

Danke an [Timdebruijn](https://github.com/Timdebruijn) für beides.

## Galerien in Tabs

In 3.16 konnte eine Galerie in einem geschlossenen Tab nach dem Öffnen den Text und die Buttons darunter verdecken. Galerien ordnen sich jetzt an, sobald sie sichtbar werden, und Bildgrößen aus deinem eigenen CSS funktionieren wieder.

Danke an [0zunu](https://github.com/0zunu) für die Meldung.

## Hintergrundunschärfe auf Smartphones

Bei aktiver Hintergrundunschärfe blieb ein Streifen am unteren Bildschirmrand scharf, während die Adressleiste des Browsers verschwand. Die Unschärfe bedeckt jetzt den ganzen Bildschirm.

Danke an [tiennm99](https://github.com/tiennm99) für die Korrektur.

## Wenn du eigenes CSS verwendest

Zwei Selektoren brauchen eventuell eine kleine Änderung:

- **Titel in der Kopfzeile:** Aus `.main-menu > a.truncate` wird `.main-menu > a .truncate`.
- **Brotkrümelnavigation:** Die Liste liegt jetzt in einem `<nav>`, aus `header > ol` wird also `header > nav > ol`.

## Kleinere Korrekturen

- Die Beschriftungen „Nach oben scrollen“ auf Französisch und „Zum Inhalt springen“ auf vereinfachtem Chinesisch sagen jetzt das Richtige.
- Der Suchdialog enthält kein überflüssiges `ZgotmplZ`-Attribut mehr im HTML.
- KaTeX ist auf 0.19.3 und Chart.js auf 4.6.4 aktualisiert.

## So aktualisierst du

Wenn du Blowfish als Hugo-Modul installiert hast:

```shell
hugo mod get -u
```

Wenn du es als Git-Submodul installiert hast:

```shell
git submodule update --remote --merge
```

Du kommst von Blowfish 2? Dann folge zuerst der [Upgrade-Anleitung]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Danke

Danke an [Timdebruijn](https://github.com/Timdebruijn), [tiennm99](https://github.com/tiennm99) und [ahugais](https://github.com/ahugais) für ihre Beiträge zu diesem Release, und an alle, die Probleme gemeldet und Änderungen geprüft haben.
