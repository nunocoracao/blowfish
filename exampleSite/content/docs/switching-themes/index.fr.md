---
title: "Venir d'un autre thème"
weight: 25
draft: false
description: "Le nom des paramètres de PaperMod, Congo et Stack dans Blowfish."
featureimage: "images/v3/switching-themes.jpg"
slug: "switching-themes"
tags: ["installation", "documentation"]
---

Votre Markdown reste tel quel. Ce qui change, c'est la configuration, quelques clés du front matter et les shortcodes fournis par l'ancien thème.

1. Travaillez sur une branche, pour que votre site en ligne continue de fonctionner.
2. Mettez de côté vos anciens dossiers `layouts/` et `assets/`. Leurs fichiers remplacent ceux de Blowfish.
3. Installez Blowfish et partez de la petite configuration du [démarrage rapide]({{< ref "docs/quick-start" >}}).
4. Renommez les paramètres et les clés du front matter ci-dessous.
5. Lancez `hugo server`. Hugo indique chaque shortcode introuvable, avec le fichier et la ligne.

## Images

Les trois thèmes définissent l'image principale d'un article de façons différentes. Blowfish cherche dans le dossier de l'article une image dont le nom commence par `feature`. L'article doit donc avoir son propre dossier, par exemple `posts/hello/index.md`. Pour utiliser une image située ailleurs, utilisez `featureimage` dans le front matter.

## Depuis PaperMod

| PaperMod | Blowfish |
| --- | --- |
| `cover.image` | Une image nommée `feature*` à côté de l'article, ou `featureimage` |
| `cover.caption` | `featureimagecaption`, affichée avec `heroStyle: "big"` |
| `cover.hiddenInSingle` | `showHero: false` |
| `ShowToc` | `showTableOfContents` |
| `ShowReadingTime`, `ShowWordCount` | `showReadingTime`, `showWordCount` |
| `ShowPostNavLinks` | `showPagination` |
| `ShowBreadCrumbs` | `showBreadcrumbs` |
| `ShareButtons` | `sharingLinks` |
| `ShowCodeCopyButtons` | `enableCodeCopy` |
| `editPost.URL`, `editPost.appendFilePath` | `editURL`, `editAppendPath`, avec `showEdit` activé |
| `searchHidden` | `excludeFromSearch` |
| `defaultTheme` | `defaultAppearance` et `autoSwitchAppearance` |
| `profileMode` | `homepage.layout = "profile"` |
| `homeInfoParams` | `homepage.layout = "page"`, avec le texte dans `content/_index.md` |
| `socialIcons` | `links` sous `params.author` |
| `content/search.md` | Inutile. Activez `enableSearch` et gardez `JSON` dans `outputs.home` |
| `content/archives.md` | Inutile. Activez `list.groupByYear` |

Dans PaperMod, la plupart de ces paramètres se définissent pour tout le site sous `params`. Dans Blowfish, ceux qui concernent les articles vont sous `params.article` et peuvent être modifiés page par page dans le front matter.

## Depuis Congo

Blowfish est né de Congo : la plupart des paramètres portent donc le même nom, et le dossier `config/_default` est organisé de la même façon.

| Congo | Blowfish |
| --- | --- |
| Images nommées `feature*`, `cover*` ou `thumbnail*` | Les mêmes noms fonctionnent |
| `enableImageWebp` | `enableWebP` |
| `header.layout = "hamburger"` ou `"hybrid"` | `header.layout = "basic"`. Le bouton de menu apparaît automatiquement sur les petits écrans |
| `homepage.recentLimit` | `homepage.showRecentItems` |
| `header.logo` | `logo` dans le fichier de langue |
| `plausibleAnalytics` | Ajoutez le script dans `layouts/partials/extend-head.html` |
| `profile` (shortcode) | Aucun équivalent. Utilisez la mise en page d'accueil `profile` |

Les shortcodes `alert`, `badge`, `button`, `chart`, `figure`, `gist`, `icon`, `katex`, `lead` et `mermaid` existent dans les deux thèmes.

## Depuis Stack

| Stack | Blowfish |
| --- | --- |
| `image` | Une image nommée `feature*` à côté de l'article, ou `featureimage` |
| `toc` | `showTableOfContents` |
| `math` | Le shortcode [`katex`]({{< ref "docs/shortcodes-code#katex" >}}), une seule fois n'importe où dans la page |
| `readingTime` | `showReadingTime` |
| `comments` | `showComments`, avec le code de votre fournisseur dans `layouts/partials/comments.html` |
| `widgets` avec `search` | `enableSearch` |
| `widgets` avec `archives` | `list.groupByYear` |
| `widgets` avec `categories` ou `tag-cloud` | Une entrée de menu avec `pageRef = "categories"` ou `"tags"` |
| `youtube` (shortcode) | Le `youtube` de Hugo, ou `youtubeLite` |
| `quote` (shortcode) | Une citation Markdown |

Blowfish n'a pas de barre latérale avec des widgets.

## Vérifier le résultat

- Les adresses viennent de votre contenu et du paramètre `permalinks` de Hugo, pas du thème. Gardez ce paramètre et les anciens liens continueront de fonctionner.
- Comparez la liste des pages dans `/sitemap.xml` avant et après.
- Ouvrez un article avec des images, du code et un tableau, en mode clair et en mode sombre.
