---
title: "Blowfish 3.14: Suche und Codeblöcke für alle, Download-Buttons und Drucken im Dark Mode"
description: "Blowfish 3.14 sagt Screenreadern die Suchergebnisse an, macht den Kopier-Button für Code per Tastatur bedienbar, ergänzt Buttons um Icons und Release-Versionen, druckt im Dark Mode in hellen Farben und bringt Optionen für Inline-CSS und Umami."
date: 2026-12-23
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.14 ist da. Es setzt die Arbeit an der Barrierefreiheit in Suche und Codeblöcken fort, gibt dem `button`-Shortcode Icons und eine aktuelle Release-Version, behebt das Drucken aus dem Dark Mode, bringt zwei optionale Einstellungen und enthält keine Breaking Changes.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.14.0" target="_blank" >}}
Versionshinweise auf GitHub
{{< /button >}}

## Die Suche sagt, was sie gefunden hat

Suchergebnisse erschienen bisher, ohne dass Screenreader etwas ansagten, und eine Suche ohne Treffer hinterließ ein leeres Feld, das genauso aussah wie eine Suche, die noch nicht gelaufen war.

Jetzt hören Screenreader nach einer kurzen Tipp-Pause, wie viele Ergebnisse es gibt, zum Beispiel „Ergebnisse: 24". Findet die Suche nichts, steht außerdem „Keine Ergebnisse" auf dem Bildschirm. Beide Meldungen sind in alle 36 Sprachen des Themes übersetzt.

## Der Kopier-Button für Code funktioniert per Tastatur

Der Kopier-Button an Codeblöcken existierte nur für Mausnutzer: Er war so versteckt, dass er auch aus der Tab-Reihenfolge verschwand. Jetzt ist er mit `Tab` erreichbar, erscheint, sobald er den Fokus hat, behält den Fokus nach dem Kopieren, statt an den Seitenanfang zu springen, und sagt Screenreadern „Kopiert" an. Für Mausnutzer ändert sich nichts.

Danke an [Timdebruijn](https://github.com/Timdebruijn) für beides.

## Download-Buttons mit Icons und Release-Version

Der `button`-Shortcode hat vier neue optionale Parameter: `icon`, `iconPosition`, `version` und `repo`. Mit `version="latest"` und einem Repository auf GitHub, Codeberg oder einem anderen Forgejo/Gitea-Server ermittelt Blowfish beim Build das neueste Release und zeigt es als Badge:

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
Download
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
Download
{{< /button >}}

Setze `params.release.version` als Fallback oder `params.release.lookup = false` für Offline-Builds. Alle Optionen stehen in der [Dokumentation des `button`-Shortcodes]({{< ref "docs/shortcodes-layout#button" >}}).

Danke an [head1328](https://github.com/head1328) für diese Funktion.

## Drucken aus dem Dark Mode

Wer eine Seite im Dark Mode druckte, bekam weiße Überschriften auf weißem Papier. Beim Drucken sind jetzt alle Dark-Mode-Stile abgeschaltet, sodass eine Seite aus dem Dark Mode genauso gedruckt wird wie aus dem Light Mode.

## Optionales Inline-CSS

Die neue Option `inlineCSS` schreibt das Stylesheet direkt in die Seite, statt es zu verlinken, und spart so eine Anfrage, die das Rendern blockiert:

```toml
inlineCSS = true
```

Sie ist standardmäßig aus: Jede Seite wird größer und das CSS wird nicht mehr zwischen Seiten gecacht, also miss vorher nach. Die Einschränkungen stehen in der [Konfigurationsdokumentation]({{< ref "docs/configuration" >}}).

Danke an [alrayyes](https://github.com/alrayyes) für diese Option.

## Umami: Daten vor dem Senden ändern

Umami Analytics hat die neue Option `beforeSend`. Sie nennt eine JavaScript-Funktion, die Umami vor jedem Senden aufruft. So kann deine Seite ändern oder verwerfen, was erfasst wird, zum Beispiel Tokens in Query-Strings aus der Statistik heraushalten:

```toml
[umamiAnalytics]
  beforeSend = "umamiBeforeSend"
```

Dafür ist Umami 2.18 oder neuer nötig. Ein vollständiges Beispiel steht in der [Dokumentation der Partials]({{< ref "docs/partials#umami-analytics" >}}).

Danke an [acpuchades](https://github.com/acpuchades) für diese Option und für die Korrektur beim Drucken aus dem Dark Mode.

## Kleinere Korrekturen

- Die niederländische Beschriftung für „Aktualisiert" lautet jetzt richtig „Bijgewerkt".
- Die Dokumentation zu diesen Funktionen gibt es in allen Sprachen der Dokumentation.

## Aktualisierte Bibliotheken

- Mermaid 13.0.0

Der unterstützte Hugo-Bereich ist jetzt 0.170.0 bis 0.173.0.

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

Danke an [Timdebruijn](https://github.com/Timdebruijn), [head1328](https://github.com/head1328), [acpuchades](https://github.com/acpuchades) und [alrayyes](https://github.com/alrayyes) für ihre Beiträge zu diesem Release, und an alle, die Probleme gemeldet und Änderungen geprüft haben.
