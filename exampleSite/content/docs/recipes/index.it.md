---
title: "Ricette"
weight: 155
draft: false
description: "Impostazioni complete per i tipi di sito più comuni, pronte da copiare."
featureimage: "images/v3/recipes.jpg"
slug: "recipes"
tags: ["config", "docs"]
---

Ogni ricetta elenca solo ciò che cambia rispetto ai valori predefiniti. Le impostazioni vanno in `config/_default/params.toml`. Se tutto il sito è configurato in un unico `hugo.toml`, metti `params.` davanti al nome di ogni tabella, per esempio `[params.homepage]`.

## Blog con una prima pagina

Una testata, un grande articolo di apertura e gli altri come schede.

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

## Documentazione

Pagine nell'ordine che vuoi, un indice dei contenuti e un link per modificare ogni pagina.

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

Dai a ogni pagina un `weight` e una `description` nel front matter. I link precedente e successivo seguono lo stesso ordine.

## Portfolio

Progetti come schede. Se un progetto si trova altrove, la scheda porta direttamente al suo sito.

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
title: "Lemonade"
description: "Un'app di ricette per frutti aspri."
externalUrl: "https://example.com/lemonade"
showReadingTime: false
build:
  render: "never"
  list: "local"
```

## Pagina di foto

Una pagina a tutta larghezza, con una galleria di tutte le immagini nella sua cartella `photos`.

```md
---
title: "Islanda"
date: 2026-06-01
contentWidth: "full"
showTableOfContents: false
---

{{</* gallery images="photos/*" columns="3" /*/>}}
```

## Note in cartelle annidate

Un unico elenco di tutte le note, per quanto profonda sia la loro cartella. Metti questo nel front matter di `content/notes/_index.md`:

```yaml
title: "Note"
includeSubsections: true
cascade:
  showDescription: true
```

## Commenti con giscus

Crea le impostazioni su [giscus.app](https://giscus.app), poi incolla lo script che ti fornisce in `layouts/partials/comments.html`:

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

Imposta `showComments: false` nel front matter delle pagine che non devono avere commenti.
