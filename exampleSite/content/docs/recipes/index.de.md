---
title: "Rezepte"
weight: 155
draft: false
description: "Vollständige Einstellungen für gängige Arten von Websites, fertig zum Kopieren."
featureimage: "images/v3/recipes.jpg"
slug: "recipes"
tags: ["konfiguration", "dokumentation"]
---

Jedes Rezept enthält nur, was von den Standardwerten abweicht. Die Einstellungen gehören in `config/_default/params.toml`. Wenn Ihre gesamte Website in einer einzigen `hugo.toml` konfiguriert ist, stellen Sie jedem Tabellennamen `params.` voran, zum Beispiel `[params.homepage]`.

## Blog mit Titelseite

Ein Titelkopf, ein großer Leitartikel und der Rest als Karten.

```toml
mainSections = ["posts"]

[homepage]
  layout = "editorial"
  showRecent = true
  showRecentTitle = false
  showRecentItems = 7
  magazineView = true
  showMoreLink = true
  showMoreLinkDest = "/posts/"

[list]
  magazineView = true

[taxonomy]
  showArticles = true
  orderByCount = true
```

## Dokumentation

Seiten in Ihrer eigenen Reihenfolge, ein Inhaltsverzeichnis und ein Link zum Bearbeiten jeder Seite.

```toml
[header]
  layout = "fixed"

[article]
  showDate = false
  showAuthor = false
  showTableOfContents = true
  showBreadcrumbs = true
  showEdit = true
  editURL = "https://github.com/you/your-site/edit/main/content"

[list]
  orderByWeight = true
  groupByYear = false
  showDescription = true
```

Geben Sie jeder Seite im Front Matter ein `weight` und eine `description`. Die Links zur vorherigen und nächsten Seite folgen derselben Reihenfolge.

## Portfolio

Projekte als Karten. Ein Projekt, das anderswo zu Hause ist, verlinkt direkt auf seine Website.

```toml
mainSections = ["projects"]

[homepage]
  layout = "profile"
  showRecent = true
  cardView = true

[list]
  cardView = true
  groupByYear = false
  showDescription = true
```

```yaml
# content/projects/lemonade/index.md
title: "Limonade"
description: "Eine Rezept-App für saure Früchte."
externalUrl: "https://example.com/lemonade"
showReadingTime: false
build:
  render: "never"
  list: "local"
```

## Fotoseite

Eine Seite in voller Breite mit einer Galerie aller Bilder im Ordner `photos`.

```md
---
title: "Island"
date: 2026-06-01
contentWidth: "full"
showTableOfContents: false
---

{{</* gallery images="photos/*" columns="3" /*/>}}
```

## Notizen in verschachtelten Ordnern

Eine Liste aller Notizen, egal wie tief ihr Ordner liegt. Fügen Sie dies in das Front Matter von `content/notes/_index.md` ein:

```yaml
title: "Notizen"
includeSubsections: true
cascade:
  showDescription: true
```

## Kommentare mit giscus

Erstellen Sie die Einstellungen auf [giscus.app](https://giscus.app) und fügen Sie das Skript, das Sie dort erhalten, in `layouts/partials/comments.html` ein:

```html
<script
  src="https://giscus.app/client.js"
  data-repo="you/your-site"
  data-repo-id="..."
  data-category="Comments"
  data-category-id="..."
  data-mapping="pathname"
  data-theme="preferred_color_scheme"
  crossorigin="anonymous"
  async></script>
```

```toml
[article]
  showComments = true
```

Setzen Sie `showComments: false` im Front Matter jeder Seite, die keine Kommentare haben soll.
