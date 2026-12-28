---
title: "Blowfish 3.16: schnellere Seiten, neue Layouts und eine Doku für den schnellen Einstieg"
description: "Blowfish 3.16 liefert responsive WebP-Bilder aus, räumt alle Layouts auf, bringt eine Editorial-Homepage, Magazinlisten, Randnotizen und Linkkarten, erneuert Galerie und Karussell und enthält einen Schnellstart in fünf Minuten."
date: 2026-12-28T12:00:00Z
tags: ["blowfish", "hugo", "release", "performance"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.16 ist da, das größte Update seit Version 3. Seiten mit großen Bildern laden deutlich schneller, alle Layouts wurden aufgeräumt, es gibt neue Layouts und Shortcodes, und die Dokumentation beginnt jetzt mit einer Anleitung für fünf Minuten. Keine Option und kein Template wurde entfernt.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.16.0" target="_blank" >}}
Versionshinweise auf GitHub
{{< /button >}}

## Schnellere Seiten

Vor allem Bilder haben Blowfish ausgebremst. Hero-Bilder, Karten, Hintergründe, Avatare und Bilder in deinen Artikeln werden jetzt in WebP umgewandelt und in mehreren Größen angeboten, sodass ein Smartphone kein Bild mehr lädt, das für einen Desktop-Bildschirm gemacht ist. Außerdem wird ihr Platz auf der Seite reserviert, damit der Text beim Laden nicht springt.

Du musst nichts ändern: Hugo erzeugt die Bilder beim Bauen deiner Website. Hier sind die Lighthouse-Werte für die mobile Leistung und die Zeit, bis das größte Element sichtbar ist (LCP):

| Seite | Wert | LCP | Download |
| --- | --- | --- | --- |
| Doku, Startseite | 75 → 98 | 12,9 s → 2,3 s | 2,2 MB → 190 KB |
| Doku, Erste Schritte | 75 → 98 | 9,8 s → 2,3 s | 1,6 MB → 167 KB |
| Kleines Blog, Startseite | 100 → 100 | 1,7 s → 1,7 s | 1,4 MB → 472 KB |
| Kleines Blog, Artikel | 99 → 100 | 1,8 s → 1,4 s | 115 KB → 71 KB |

Die Dokumentation verwendet große PNG-Bilder und hat deshalb am meisten gewonnen. Das kleine Blog war schon vorher schnell, und seine Startseite lädt jetzt nur noch ein Drittel der Daten.

Jeder Wert ist der Median aus drei Durchläufen von Lighthouse 13.2 auf demselben Computer. Analysedienste und Firebase waren für beide Versionen blockiert. Das kleine Blog hat sechs Beiträge mit Fotos von bis zu 24 Megapixeln. Deine eigenen Werte hängen von deinen Bildern, deinem Hosting und den eingebundenen Skripten von Drittanbietern ab.

Der erste Build dauert länger, weil Hugo mehr Bilder erzeugen muss. Um die ursprünglichen Formate zu behalten, setze `enableWebP = false` in `params.toml`.

## Alle Layouts aufgeräumt

Homepages, Listen und Artikel hatten sich über die Jahre auseinanderentwickelt: unterschiedliche Breiten, Abstände und Bildformate. Jetzt folgen sie einem gemeinsamen System. Deine Website bleibt wiedererkennbar, aber Kanten liegen auf einer Linie, Karten haben dieselben Proportionen, und Artikel ohne Inhaltsverzeichnis sind zentriert.

Mit `article.contentWidth` kannst du außerdem die Textbreite festlegen und bestimmen, wie Vorschaubilder und Hero-Bilder zugeschnitten werden. Wie das geht, zeigt die [Anleitung zu Vorschaubildern]({{< ref "docs/thumbnails" >}}).

## Neue Layouts zum Ausprobieren

- **Editorial-Homepage:** ein Kopfbereich mit deinem Logo, einem großen Titel und einer kurzen Beschreibung, direkt darunter deine Artikel. Setze `homepage.layout = "editorial"`.
- **Magazinlisten:** ein großer Aufmacher, gefolgt von einem Raster aus Karten. Setze `magazineView = true` für die Homepage, Listen oder Begriffe.
- **Verschachtelte Bereiche:** `list.includeSubsections = true` listet die Artikel aller Ordner unterhalb eines Bereichs auf, die neuesten zuerst.
- **Reichhaltigere Tag-Seiten:** `taxonomy.showArticles = true` zeigt die neuesten Artikel jedes Tags.
- **Beschreibungen auf Karten:** `list.showDescription = true` zeigt die Beschreibung eines Artikels statt der Zusammenfassung.

Die Einzelheiten stehen in der [Dokumentation der Homepage-Layouts]({{< ref "docs/homepage-layout" >}}).

## Galerie und Karussell, neu gebaut

Das Karussell folgt jetzt deinem Finger, lässt sich mit den Pfeiltasten bedienen und hält an, sobald jemand selbst blättert oder reduzierte Bewegung bevorzugt. Die Galerie kann mit einer Zeile einen ganzen Ordner mit Bildern samt Bildunterschriften zeigen:

```md
{{</* gallery images="gallery/*" columns="3" /*/>}}
```

Bestehende Galerien und Karussells funktionieren weiter. Mehr dazu bei den [Shortcodes für Bilder und Video]({{< ref "docs/shortcodes-media" >}}).

## Randnotizen und Linkkarten

Der neue Shortcode `sidenote` legt eine Notiz hinter eine kleine Schaltfläche{{< sidenote >}}So wie diese. Sie funktioniert ohne JavaScript.{{< /sidenote >}} im Text. Beim Drucken erscheint die Notiz in Klammern.

`linkCard` zeigt eine andere Seite als Vorschaukarte. Titel, Beschreibung und Bild werden beim Bauen deiner Website geholt, deine Leser laden also nichts von der anderen Website:

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

## Diagramme in einfachem Markdown

Ein `mermaid`-Codeblock wird jetzt als Diagramm dargestellt, genau wie auf GitHub. Der Shortcode `mermaid` funktioniert weiterhin.

## Suche für große Websites

Fuse.js bleibt die Standardsuche. Für große Websites kannst du jetzt im selben Dialog die eigene Suche von Hugo nutzen: Sie lädt ihren Index in kleinen Teilen statt auf einmal. Sie braucht Hugo 0.173 oder neuer und ist in Hugo noch experimentell. Wie du sie einschaltest, steht in der [Konfigurationsdokumentation (auf Englisch)]({{< ref path="docs/configuration#theme-parameters" lang="en" >}}).

## Analysedienste, die auf die Einwilligung warten

Mit `requireConsent = true` hält Blowfish Analysedienste und Firebase zurück, bis die Leser zustimmen. Ein Banner ist nicht enthalten: Verbinde das Banner deiner Wahl, wie in der [Partials-Dokumentation]({{< ref "docs/partials#einwilligung-einholen" >}}) gezeigt.

## Eine Dokumentation für den Einstieg

- Der [Schnellstart]({{< ref "docs/quick-start" >}}) führt dich in fünf Minuten von null zum ersten Beitrag.
- Die [Rezepte (auf Englisch)]({{< ref path="docs/recipes" lang="en" >}}) sind vollständige Konfigurationen zum Kopieren: Blog, Dokumentation, Portfolio, Fotoseite und mehr.
- Der [Leitfaden zum Themewechsel (auf Englisch)]({{< ref path="docs/switching-themes" lang="en" >}}) hilft beim Umstieg von PaperMod, Congo oder Stack.
- Die sehr lange Shortcode-Seite ist jetzt auf fünf Seiten aufgeteilt. Alte Links funktionieren weiter.
- Die [Benutzerseite]({{< ref "users" >}}) lässt sich nach Art der Website filtern, und du fügst deine eigene Website mit einem kurzen Formular statt mit einem Pull Request hinzu.

## Kleinere Korrekturen

- Mehrere Farben haben mehr Kontrast, und Screenreader sagen jetzt, was Symbole, Aufrufe und Likes bedeuten.
- Durch Menüs und fixierte Kopfzeilen scheint die Seite nicht mehr hindurch.
- Ohne eingestelltes Limit werden drei verwandte Artikel gezeigt.
- Artikel ohne Datum zeigen nicht mehr den 1. Januar des Jahres 1 an.
- Seiten mit einem Bild namens `feature.*` verwenden es in der Linkvorschau.

## Nach dem Update prüfen

- `mermaid`-Codeblöcke, die bisher als Code erschienen, sind jetzt Diagramme.
- Wenn du eigenes CSS für Breiten, Abstände oder Bildgrößen hast, sieh dir deine Homepage, eine Liste und einen Artikel an.

Blowfish braucht jetzt Hugo 0.169.0 oder neuer und warnt nicht mehr vor Hugo-Versionen, die neuer sind als das Theme.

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

Viele dieser Funktionen begannen als eure Ideen. Danke an [chris-gillatt](https://github.com/chris-gillatt) (Editorial-Homepage und Beschreibungen auf Karten), [stilicho2011](https://github.com/stilicho2011) (verschachtelte Bereiche), [ferstar](https://github.com/ferstar) (Mermaid-Codeblöcke), [hyamanieu](https://github.com/hyamanieu) (Randnotizen), [juanbretti](https://github.com/juanbretti) (Linkkarten) und [GabrielClmcn](https://github.com/GabrielClmcn) (Einwilligung), und an alle, die Probleme gemeldet haben.
