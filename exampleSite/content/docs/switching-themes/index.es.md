---
title: "Cambiar desde otro tema"
weight: 25
draft: false
description: "Cómo se llaman en Blowfish los ajustes de PaperMod, Congo y Stack."
featureimage: "images/v3/switching-themes.jpg"
slug: "switching-themes"
tags: ["instalación", "documentación"]
---

Tu Markdown se queda como está. Lo que cambia es la configuración, algunas claves del front matter y los shortcodes que venían con el tema anterior.

1. Trabaja en una rama, para que tu sitio publicado siga funcionando.
2. Aparta tus antiguas carpetas `layouts/` y `assets/`. Los archivos que contienen sustituyen a los de Blowfish.
3. Instala Blowfish y parte de la configuración mínima de [Inicio rápido]({{< ref "docs/quick-start" >}}).
4. Cambia los nombres de los ajustes y del front matter según las tablas de abajo.
5. Ejecuta `hugo server`. Hugo indica cada shortcode que no encuentra, con el archivo y la línea.

## Imágenes

Los tres temas definen la imagen principal de un artículo de formas distintas. Blowfish busca en la carpeta del artículo una imagen cuyo nombre empiece por `feature`. Para ello, el artículo debe estar en su propia carpeta, como `posts/hello/index.md`. Para usar una imagen de otro lugar, usa `featureimage` en el front matter.

## Desde PaperMod

| PaperMod | Blowfish |
| --- | --- |
| `cover.image` | Una imagen llamada `feature*` junto al artículo, o `featureimage` |
| `cover.caption` | `featureimagecaption`, visible con `heroStyle: "big"` |
| `cover.hiddenInSingle` | `showHero: false` |
| `ShowToc` | `showTableOfContents` |
| `ShowReadingTime`, `ShowWordCount` | `showReadingTime`, `showWordCount` |
| `ShowPostNavLinks` | `showPagination` |
| `ShowBreadCrumbs` | `showBreadcrumbs` |
| `ShareButtons` | `sharingLinks` |
| `ShowCodeCopyButtons` | `enableCodeCopy` |
| `editPost.URL`, `editPost.appendFilePath` | `editURL`, `editAppendPath`, con `showEdit` activado |
| `searchHidden` | `excludeFromSearch` |
| `defaultTheme` | `defaultAppearance` y `autoSwitchAppearance` |
| `profileMode` | `homepage.layout = "profile"` |
| `homeInfoParams` | `homepage.layout = "page"`, con el texto en `content/_index.md` |
| `socialIcons` | `links` dentro de `params.author` |
| `content/search.md` | No hace falta. Activa `enableSearch` y mantén `JSON` en `outputs.home` |
| `content/archives.md` | No hace falta. Activa `list.groupByYear` |

En PaperMod la mayoría se definen para todo el sitio en `params`. En Blowfish los relativos a artículos van en `params.article` y se pueden cambiar en cada página desde el front matter.

## Desde Congo

Blowfish nació a partir de Congo, así que la mayoría de los ajustes se llaman igual y la carpeta `config/_default` tiene la misma estructura.

| Congo | Blowfish |
| --- | --- |
| Imágenes llamadas `feature*`, `cover*` o `thumbnail*` | Funcionan los mismos nombres |
| `enableImageWebp` | `enableWebP` |
| `header.layout = "hamburger"` o `"hybrid"` | `header.layout = "basic"`. Las pantallas pequeñas muestran el botón de menú automáticamente |
| `homepage.recentLimit` | `homepage.showRecentItems` |
| `header.logo` | `logo` en el archivo de idioma |
| `plausibleAnalytics` | Añade el script en `layouts/partials/extend-head.html` |
| `profile` (shortcode) | Ninguno. Usa el diseño de página de inicio `profile` |

Los shortcodes `alert`, `badge`, `button`, `chart`, `figure`, `gist`, `icon`, `katex`, `lead` y `mermaid` existen en ambos temas.

## Desde Stack

| Stack | Blowfish |
| --- | --- |
| `image` | Una imagen llamada `feature*` junto al artículo, o `featureimage` |
| `toc` | `showTableOfContents` |
| `math` | El shortcode [`katex`]({{< ref "docs/shortcodes-code#katex" >}}), una vez en cualquier parte de la página |
| `readingTime` | `showReadingTime` |
| `comments` | `showComments`, con el código de tu proveedor en `layouts/partials/comments.html` |
| `widgets` con `search` | `enableSearch` |
| `widgets` con `archives` | `list.groupByYear` |
| `widgets` con `categories` o `tag-cloud` | Una entrada de menú con `pageRef = "categories"` o `"tags"` |
| `youtube` (shortcode) | El `youtube` propio de Hugo, o `youtubeLite` |
| `quote` (shortcode) | Una cita de Markdown |

Blowfish no tiene barra lateral con widgets.

## Comprobar el resultado

- Las direcciones dependen de tu contenido y del ajuste `permalinks` de Hugo, no del tema. Conserva ese ajuste y los enlaces antiguos seguirán funcionando.
- Compara la lista de páginas de `/sitemap.xml` antes y después.
- Abre un artículo con imágenes, código y una tabla en modo claro y en modo oscuro.
