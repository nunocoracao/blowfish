---
title: "Blowfish 3.12: barrierefreie externe Links und ein reichhaltigeres llms.txt"
description: "Blowfish 3.12 teilt Screenreader-Nutzern mit, wenn sich ein Link in einem neuen Tab öffnet, ergänzt llms.txt um Seitenbeschreibungen und aktualisiert die mitgelieferten Bibliotheken."
date: 2026-12-04
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.12 ist da. Es ist ein kleines Release: eine Verbesserung der Barrierefreiheit, ein nützlicheres `llms.txt`, aktualisierte mitgelieferte Bibliotheken und keine Breaking Changes.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.12.0" target="_blank" >}}
Release Notes auf GitHub
{{< /button >}}

## Externe Links kündigen den neuen Tab an

Standardmäßig öffnet Blowfish externe Markdown-Links in einem neuen Tab. Bisher erfuhren Screenreader-Nutzer davon nichts und landeten unter Umständen in einem neuen Tab, in dem die Zurück-Schaltfläche nicht mehr funktioniert.

Ab 3.12 tragen diese Links den übersetzten Hinweis „(öffnet in einem neuen Tab)“, den Screenreader nach dem Linktext vorlesen. Der Hinweis ist auf der Seite unsichtbar und taucht weder im Suchindex noch im RSS-Feed oder in Zusammenfassungen auf. Er ist in allen 36 Sprachen des Themes verfügbar.

Der Hinweis richtet sich nach der bestehenden Option `article.externalLinkForceNewTab`. Wird sie deaktiviert, entfallen sowohl der neue Tab als auch der Hinweis:

```toml
[article]
  externalLinkForceNewTab = false
```

Vielen Dank an [Timdebruijn](https://github.com/Timdebruijn) für diesen Beitrag.

## Seitenbeschreibungen in llms.txt

Wenn Ihre Website ein `llms.txt` veröffentlicht, endet jeder Eintrag jetzt mit einer kurzen Notiz aus der `description` der Seite oder, falls keine vorhanden ist, aus ihrer Zusammenfassung:

```text
- [Installation](https://example.com/docs/installation/): So installieren Sie das Blowfish-Theme.
```

Seiten ohne beides werden wie bisher aufgeführt. Für das beste Ergebnis geben Sie Ihren Seiten eine knappe `description`. Danke an [PierreMesure](https://github.com/PierreMesure).

## Aktualisierte Bibliotheken

Die mit dem Theme ausgelieferten Bibliotheken wurden aktualisiert:

- Mermaid 12.4.0
- Chart.js 4.6.2
- lite-youtube-embed 0.4.0 (diese Version ändert, wie die Wiedergabe in Safari auf iPhone und iPad startet)

Der unterstützte Hugo-Bereich ist jetzt 0.168.0 bis 0.171.0.

## Ein Blog für diese Website

Der Bereich „Anleitungen“ dieser Website ist jetzt der Blog, den Sie gerade lesen, und alte `/guides/`-Links leiten hierher weiter. Beiträge aus der Community sind willkommen: [So schreiben Sie einen Beitrag]({{< ref "blog/template" >}}).

## So aktualisieren Sie

Wenn Sie Blowfish als Hugo-Modul installiert haben:

```shell
hugo mod get -u
```

Wenn Sie es als Git-Submodul installiert haben:

```shell
git submodule update --remote --merge
```

Sie kommen von Blowfish 2? Folgen Sie zuerst der [Upgrade-Anleitung]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Danke

Vier Personen haben mit diesem Release zum ersten Mal beigetragen: [mario-ebenhofer](https://github.com/mario-ebenhofer), [steve-legere](https://github.com/steve-legere), [sebastianolmos](https://github.com/sebastianolmos), [Timdebruijn](https://github.com/Timdebruijn). Vielen Dank, auch an alle, die Probleme gemeldet und Änderungen geprüft haben.
