---
title: "Blowfish 3.13: zugänglichere Navigation und eine aufgeräumtere Suche"
description: "Blowfish 3.13 kündigt neue Tabs bei den eigenen Links des Themes an, korrigiert den Tastaturfokus im mobilen Menü, räumt die Suche auf und bringt eine Option, um den Website-Titel aus den Seitentiteln zu entfernen."
date: 2026-12-17
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.13 ist da. Die Version setzt die Arbeit an der Barrierefreiheit aus 3.12 fort, behebt einige Fehler in der Suche, in Shortcodes und bei Sprachweiterleitungen, bringt eine neue Option und enthält keine inkompatiblen Änderungen.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.13.0" target="_blank" >}}
Versionshinweise auf GitHub
{{< /button >}}

## Die eigenen Links des Themes kündigen den neuen Tab an

Seit Blowfish 3.12 erfahren Nutzer von Screenreadern, wenn ein Markdown-Link in einem neuen Tab geöffnet wird. Bei den eigenen Links des Themes war das nicht so: Social-Icons, Teilen-Schaltflächen, externe Menüeinträge, Repository-Karten, die Hinweise in der Fußzeile sowie die Avatare von Mitwirkenden und Sponsoren öffneten einen neuen Tab, ohne es zu sagen.

Ab Version 3.13 tragen sie alle denselben übersetzten Hinweis „(öffnet in einem neuen Tab)“. Bei Links mit sichtbarem Text ist der Hinweis unsichtbar und wird nur von Screenreadern vorgelesen. Bei reinen Icon-Links ist er Teil der Beschriftung und erscheint deshalb auch im Tooltip, zum Beispiel „Github (öffnet in einem neuen Tab)“. E-Mail-Links bleiben unverändert, weil sie keinen Tab öffnen.

Danke an [Timdebruijn](https://github.com/Timdebruijn) für diese Arbeit.

## Tastaturfokus im mobilen Menü

Das mobile Menü ist ein Dialog, aber der Tastaturfokus folgte ihm bisher nicht. Beim Öffnen des Menüs springt der Fokus jetzt auf die Schließen-Schaltfläche, und beim Schließen kehrt er zu der Schaltfläche zurück, die das Menü geöffnet hat. So behalten Tastatur- und Screenreader-Nutzer ihre Position auf der Seite.

## Eine aufgeräumtere Suche

Zwei Fehler in der Suche sind behoben:

- Wer die Suche mit `/` oder `Ctrl K` öffnet oder die Suchanfrage löscht, bekommt nicht mehr alle Seiten der Website aufgelistet. Ein leeres Suchfeld zeigt keine Ergebnisse.
- `Enter` ohne Ergebnisse lädt die Seite nicht mehr neu.

## Korrekturen an Shortcodes

- **Formatierung in Schritten:** Text im Shortcode `steps` kann wieder Fettdruck, Links, Listen und Inline-Code verwenden.
- **Links auf dieselbe Seite:** Ein Link wie `[siehe unten](#section)` innerhalb von `alert`, `lead`, `step`, `stat`, `feature`, `keyword`, `accordionItem` oder `timelineItem` zeigt jetzt auf die aktuelle Seite. Bisher zeigte er auf die Startseite.

Danke an [drupol](https://github.com/drupol) für die Korrektur von `steps` und an [comnam90](https://github.com/comnam90) für die Meldung des Link-Fehlers.

## Seitentitel ohne den Namen der Website

Standardmäßig endet der Browsertitel jeder Seite mit dem Titel der Website, etwa „Installation · Blowfish“. Eine neue Option entfernt diesen Zusatz:

```toml
[seo]
  disableTitleSuffix = true
```

Sie gilt für das HTML-Element `<title>` und das Tag `<meta name="title">` aller Seiten außer der Startseite. Zusammen mit dem Front-Matter-Parameter `seoTitle` lassen sich Seitentitel damit vollständig steuern.

## Sprachweiterleitungen respektieren direkte Links

Mit `languageRedirect.enabled` wurde ein Besucher, der einem Link zur Startseite einer anderen Sprache folgte, etwa `/es/`, zurück zur Startseite seiner Browsersprache geschickt. Die Weiterleitung nach Browsersprache greift jetzt nur noch auf der Startseite der Standardsprache. Direkte Links und Suchmaschinen-Crawler landen also dort, wohin sie zeigen. Eine von Hand gewählte Sprache wird weiterhin überall gemerkt.

Danke an [acpuchades](https://github.com/acpuchades) für diese Korrektur und für die nächste.

## Umami-Ereignisse laden in der richtigen Reihenfolge

Der Umami-Tracker wird jetzt mit `defer` geladen, wie im Code-Schnipsel von Umami selbst. Eigene Ereignisse, die nach dem Laden der Seite gesendet werden, gehen nicht mehr verloren, weil der Tracker noch nicht bereit war.

## Aktualisierte Bibliotheken

Die mit dem Theme ausgelieferten Bibliotheken wurden aktualisiert:

- Mermaid 12.4.1
- Chart.js 4.6.3

Unterstützt werden jetzt die Hugo-Versionen 0.169.0 bis 0.172.3. Die beiden Veraltungswarnungen, die Hugo ab 0.169 für die `head.html` des Themes ausgab, sind verschwunden.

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

Drei Personen haben in dieser Version zum ersten Mal beigetragen: [acpuchades](https://github.com/acpuchades), [aeciopires](https://github.com/aeciopires), [ChetanThapliyal](https://github.com/ChetanThapliyal). Vielen Dank, und danke an alle, die Probleme gemeldet und Änderungen geprüft haben.
