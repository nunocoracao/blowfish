---
title: "Recettes"
weight: 155
draft: false
description: "Des configurations complètes pour les types de sites courants, prêtes à copier."
featureimage: "images/v3/recipes.jpg"
slug: "recipes"
tags: ["configuration", "documentation"]
---

Chaque recette ne liste que ce qui diffère des valeurs par défaut. Les paramètres vont dans `config/_default/params.toml`. Si tout votre site est configuré dans un seul `hugo.toml`, ajoutez `params.` devant chaque nom de table, par exemple `[params.homepage]`.

## Blog avec une page de une

Un en-tête, un grand article principal et le reste en cartes.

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

## Documentation

Des pages dans l'ordre que vous choisissez, une table des matières et un lien pour éditer chaque page.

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

Donnez à chaque page un `weight` et une `description` dans son front matter. Les liens précédent et suivant respectent le même ordre.

## Portfolio

Des projets en cartes. Un projet hébergé ailleurs renvoie directement vers son site.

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
description: "Une application de recettes pour les fruits acides."
externalUrl: "https://example.com/lemonade"
showReadingTime: false
build:
  render: "never"
  list: "local"
```

## Page de photos

Une page qui occupe toute la largeur, avec une galerie de toutes les images de son dossier `photos`.

```md
---
title: "Islande"
date: 2026-06-01
contentWidth: "full"
showTableOfContents: false
---

{{</* gallery images="photos/*" columns="3" /*/>}}
```

## Notes dans des dossiers imbriqués

Une seule liste de toutes les notes, quelle que soit la profondeur de leur dossier. Placez ceci dans le front matter de `content/notes/_index.md` :

```yaml
title: "Notes"
includeSubsections: true
cascade:
  showDescription: true
```

## Commentaires avec giscus

Créez la configuration sur [giscus.app](https://giscus.app), puis collez le script obtenu dans `layouts/partials/comments.html` :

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

Définissez `showComments: false` dans le front matter des pages qui ne doivent pas avoir de commentaires.
