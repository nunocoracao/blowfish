---
title: "Wechsel von einem anderen Theme"
weight: 25
draft: false
description: "Wie die Einstellungen von PaperMod, Congo und Stack in Blowfish heißen."
featureimage: "images/v3/switching-themes.jpg"
slug: "switching-themes"
tags: ["installation", "dokumentation"]
---

Ihr Markdown bleibt, wie es ist. Was sich ändert, sind die Konfiguration, einige Schlüssel im Front Matter und alle Shortcodes, die das alte Theme mitgebracht hat.

1. Arbeiten Sie in einem Branch, damit Ihre Live-Website weiterläuft.
2. Verschieben Sie Ihre alten Ordner `layouts/` und `assets/` an einen anderen Ort. Dateien darin ersetzen die von Blowfish.
3. Installieren Sie Blowfish und beginnen Sie mit der kleinen Konfiguration aus dem [Schnellstart]({{< ref "docs/quick-start" >}}).
4. Benennen Sie die Einstellungen und das Front Matter wie unten beschrieben um.
5. Führen Sie `hugo server` aus. Hugo nennt jeden Shortcode, den es nicht findet, mit Datei und Zeile.

## Bilder

Die drei Themes legen das Hauptbild eines Artikels auf unterschiedliche Weise fest. Blowfish sucht im Ordner des Artikels nach einem Bild, dessen Name mit `feature` beginnt. Dafür muss der Artikel in einem eigenen Ordner liegen, zum Beispiel `posts/hello/index.md`. Um auf ein Bild an einem anderen Ort zu verweisen, verwenden Sie `featureimage` im Front Matter.

## Von PaperMod

| PaperMod | Blowfish |
| --- | --- |
| `cover.image` | Ein Bild namens `feature*` neben dem Artikel oder `featureimage` |
| `cover.caption` | `featureimagecaption`, wird mit `heroStyle: "big"` angezeigt |
| `cover.hiddenInSingle` | `showHero: false` |
| `ShowToc` | `showTableOfContents` |
| `ShowReadingTime`, `ShowWordCount` | `showReadingTime`, `showWordCount` |
| `ShowPostNavLinks` | `showPagination` |
| `ShowBreadCrumbs` | `showBreadcrumbs` |
| `ShareButtons` | `sharingLinks` |
| `ShowCodeCopyButtons` | `enableCodeCopy` |
| `editPost.URL`, `editPost.appendFilePath` | `editURL`, `editAppendPath`, mit aktiviertem `showEdit` |
| `searchHidden` | `excludeFromSearch` |
| `defaultTheme` | `defaultAppearance` und `autoSwitchAppearance` |
| `profileMode` | `homepage.layout = "profile"` |
| `homeInfoParams` | `homepage.layout = "page"`, mit dem Text in `content/_index.md` |
| `socialIcons` | `links` unter `params.author` |
| `content/search.md` | Nicht nötig. Setzen Sie `enableSearch` und behalten Sie `JSON` in `outputs.home` bei |
| `content/archives.md` | Nicht nötig. Setzen Sie `list.groupByYear` |

In PaperMod werden die meisten dieser Einstellungen unter `params` für die gesamte Website gesetzt. In Blowfish stehen die Einstellungen für Artikel unter `params.article` und lassen sich pro Seite im Front Matter ändern.

## Von Congo

Blowfish ist aus Congo entstanden, daher heißen die meisten Einstellungen gleich. Auch der Ordner `config/_default` ist gleich aufgebaut.

| Congo | Blowfish |
| --- | --- |
| Bilder namens `feature*`, `cover*` oder `thumbnail*` | Dieselben Namen funktionieren |
| `enableImageWebp` | `enableWebP` |
| `header.layout = "hamburger"` oder `"hybrid"` | `header.layout = "basic"`. Kleine Bildschirme erhalten die Menüschaltfläche automatisch |
| `homepage.recentLimit` | `homepage.showRecentItems` |
| `header.logo` | `logo` in der Sprachdatei |
| `plausibleAnalytics` | Fügen Sie das Skript in `layouts/partials/extend-head.html` ein |
| `profile`-Shortcode | Keine Entsprechung. Verwenden Sie das Homepage-Layout `profile` |

Die Shortcodes `alert`, `badge`, `button`, `chart`, `figure`, `gist`, `icon`, `katex`, `lead` und `mermaid` gibt es in beiden Themes.

## Von Stack

| Stack | Blowfish |
| --- | --- |
| `image` | Ein Bild namens `feature*` neben dem Artikel oder `featureimage` |
| `toc` | `showTableOfContents` |
| `math` | Der Shortcode [`katex`]({{< ref "docs/shortcodes-code#katex" >}}), einmal an beliebiger Stelle auf der Seite |
| `readingTime` | `showReadingTime` |
| `comments` | `showComments`, mit dem Code Ihres Anbieters in `layouts/partials/comments.html` |
| `widgets` mit `search` | `enableSearch` |
| `widgets` mit `archives` | `list.groupByYear` |
| `widgets` mit `categories` oder `tag-cloud` | Ein Menüeintrag mit `pageRef = "categories"` oder `"tags"` |
| `youtube`-Shortcode | Hugos eigener Shortcode `youtube` oder `youtubeLite` |
| `quote`-Shortcode | Ein Markdown-Zitat |

Blowfish hat keine Seitenleiste mit Widgets.

## Das Ergebnis prüfen

- Adressen ergeben sich aus Ihren Inhalten und Hugos Einstellung `permalinks`, nicht aus dem Theme. Behalten Sie diese Einstellung bei, dann funktionieren alte Links weiterhin.
- Vergleichen Sie die Liste der Seiten in `/sitemap.xml` vorher und nachher.
- Öffnen Sie einen Artikel mit Bildern, Code und einer Tabelle im hellen und im dunklen Modus.
