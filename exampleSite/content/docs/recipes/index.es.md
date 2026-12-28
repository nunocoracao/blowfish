---
title: "Recetas"
weight: 155
draft: false
description: "Configuraciones completas para tipos de sitio habituales, listas para copiar."
featureimage: "images/v3/recipes.jpg"
slug: "recipes"
tags: ["configuración", "documentación"]
---

Cada receta muestra solo lo que difiere de los valores predeterminados. Los ajustes van en `config/_default/params.toml`. Si todo tu sitio se configura en un único `hugo.toml`, pon `params.` delante de cada nombre de tabla, por ejemplo `[params.homepage]`.

## Blog con portada

Una cabecera, un artículo principal grande y el resto como tarjetas.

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

## Documentación

Páginas en el orden que elijas, una tabla de contenidos y un enlace para editar cada página.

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

Añade un `weight` y una `description` al front matter de cada página. Los enlaces a la página anterior y siguiente respetan el mismo orden.

## Portafolio

Proyectos como tarjetas. Un proyecto alojado en otro lugar enlaza directamente a su sitio.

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
title: "Limonada"
description: "Una app de recetas para frutas ácidas."
externalUrl: "https://example.com/lemonade"
showReadingTime: false
build:
  render: "never"
  list: "local"
```

## Página de fotos

Una página que usa todo el ancho, con una galería de todas las imágenes de su carpeta `photos`.

```md
---
title: "Islandia"
date: 2026-06-01
contentWidth: "full"
showTableOfContents: false
---

{{</* gallery images="photos/*" columns="3" /*/>}}
```

## Notas en carpetas anidadas

Una sola lista con todas las notas, por muy profunda que sea su carpeta. Pon esto en el front matter de `content/notes/_index.md`:

```yaml
title: "Notas"
includeSubsections: true
cascade:
  showDescription: true
```

## Comentarios con giscus

Crea la configuración en [giscus.app](https://giscus.app) y pega el script que te da en `layouts/partials/comments.html`:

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

Establece `showComments: false` en el front matter de las páginas que no deban tener comentarios.
