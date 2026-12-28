---
title: "Blowfish 3.16 : des pages plus rapides, de nouvelles mises en page et une documentation pour démarrer"
description: "Blowfish 3.16 sert des images WebP adaptatives, harmonise toutes les mises en page, ajoute un accueil éditorial, des listes façon magazine, des notes en marge et des cartes de lien, refait la galerie et le carrousel, et propose un démarrage rapide en cinq minutes."
date: 2026-12-28T12:00:00Z
tags: ["blowfish", "hugo", "release", "performance"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.16 est disponible, et c'est la plus grande mise à jour depuis la version 3. Les pages avec de grandes images se chargent bien plus vite, toutes les mises en page ont été harmonisées, de nouvelles mises en page et de nouveaux shortcodes arrivent, et la documentation commence désormais par un guide de cinq minutes. Aucune option ni aucun template n'a été supprimé.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.16.0" target="_blank" >}}
Notes de version sur GitHub
{{< /button >}}

## Des pages plus rapides

Les images étaient ce qui ralentissait le plus Blowfish. Les images d'en-tête, les cartes, les arrière-plans, les avatars et les images de vos articles sont maintenant convertis en WebP et proposés en plusieurs tailles : un téléphone ne télécharge plus une image faite pour un écran d'ordinateur. Les pages leur réservent aussi de la place, pour que le texte ne saute pas pendant le chargement.

Vous n'avez rien à changer : Hugo crée les images à la compilation de votre site. Voici les scores de performance mobile de Lighthouse, et le temps nécessaire pour que le plus grand élément soit visible (LCP) :

| Page | Score | LCP | Téléchargement |
| --- | --- | --- | --- |
| Documentation, accueil | 75 → 98 | 12,9 s → 2,3 s | 2,2 MB → 190 KB |
| Documentation, Premiers pas | 75 → 98 | 9,8 s → 2,3 s | 1,6 MB → 167 KB |
| Petit blog, accueil | 100 → 100 | 1,7 s → 1,7 s | 1,4 MB → 472 KB |
| Petit blog, article | 99 → 100 | 1,8 s → 1,4 s | 115 KB → 71 KB |

La documentation utilise de grandes images PNG : c'est elle qui y gagne le plus. Le petit blog était déjà rapide, et sa page d'accueil télécharge maintenant trois fois moins de données.

Chaque valeur est la médiane de trois passages de Lighthouse 13.2 sur le même ordinateur, avec les outils d'analyse et Firebase bloqués pour les deux versions. Le petit blog contient six articles, avec des photos allant jusqu'à 24 mégapixels. Vos propres scores dépendent de vos images, de votre hébergement et des scripts tiers que vous ajoutez.

La première compilation est plus longue, car Hugo a plus d'images à créer. Pour garder les formats d'origine, définissez `enableWebP = false` dans `params.toml`.

## Toutes les mises en page harmonisées

Les pages d'accueil, les listes et les articles avaient divergé au fil des ans : largeurs, espacements et formats d'image différents. Ils suivent maintenant un même système. Votre site reste reconnaissable, mais les bords sont alignés, les cartes ont les mêmes proportions et les articles sans table des matières sont centrés.

Vous pouvez aussi régler la largeur du texte avec `article.contentWidth` et choisir le recadrage des vignettes et des images d'en-tête. Le [guide des vignettes]({{< ref "docs/thumbnails" >}}) montre comment faire.

## De nouvelles mises en page à essayer

- **Accueil éditorial :** un en-tête avec votre logo, un grand titre et une courte description, avec vos articles juste en dessous. Définissez `homepage.layout = "editorial"`.
- **Listes façon magazine :** un grand article à la une suivi d'une grille de cartes. Définissez `magazineView = true` pour l'accueil, les listes ou les termes.
- **Sections imbriquées :** `list.includeSubsections = true` liste les articles de tous les dossiers d'une section, du plus récent au plus ancien.
- **Pages d'étiquettes plus riches :** `taxonomy.showArticles = true` affiche les derniers articles de chaque étiquette.
- **Descriptions sur les cartes :** `list.showDescription = true` affiche la description d'un article à la place de son résumé.

Les détails sont dans la [documentation des mises en page d'accueil]({{< ref "docs/homepage-layout" >}}).

## Galerie et carrousel refaits

Le carrousel suit maintenant votre doigt, fonctionne avec les flèches du clavier et s'arrête dès qu'une personne prend la main ou préfère moins d'animations. La galerie peut afficher tout un dossier d'images en une ligne, avec leurs légendes :

```md
{{</* gallery images="gallery/*" columns="3" /*/>}}
```

Vos galeries et carrousels existants continuent de fonctionner. Voir les [shortcodes d'images et de vidéo]({{< ref "docs/shortcodes-media" >}}).

## Notes en marge et cartes de lien

Le nouveau shortcode `sidenote` place une note derrière un petit bouton{{< sidenote >}}Comme celle-ci. Elle fonctionne sans JavaScript.{{< /sidenote >}} dans le texte. À l'impression, la note apparaît entre parenthèses.

`linkCard` affiche une autre page sous forme de carte d'aperçu. Son titre, sa description et son image sont récupérés à la compilation de votre site : vos lecteurs ne chargent rien depuis l'autre site.

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

## Des diagrammes en Markdown simple

Un bloc de code `mermaid` s'affiche maintenant comme un diagramme, exactement comme sur GitHub. Le shortcode `mermaid` fonctionne toujours.

## Une recherche pour les grands sites

Fuse.js reste la recherche par défaut. Si votre site est grand, vous pouvez maintenant utiliser la recherche intégrée à Hugo dans la même fenêtre : elle charge son index par petites parties au lieu de tout charger d'un coup. Elle demande Hugo 0.173 ou plus récent et reste expérimentale dans Hugo. La [documentation de configuration (en anglais)]({{< ref path="docs/configuration#theme-parameters" lang="en" >}}) explique comment l'activer.

## Des outils d'analyse qui attendent le consentement

Avec `requireConsent = true`, Blowfish retient les outils d'analyse et Firebase jusqu'à ce que le lecteur accepte. Aucune bannière n'est incluse : branchez celle de votre choix, comme le montre la [documentation des partials]({{< ref "docs/partials#demander-le-consentement" >}}).

## Une documentation pour démarrer

- Le [démarrage rapide]({{< ref "docs/quick-start" >}}) vous mène de zéro à un premier article en cinq minutes.
- Les [recettes (en anglais)]({{< ref path="docs/recipes" lang="en" >}}) sont des configurations complètes à copier : un blog, une documentation, un portfolio, une page de photos et plus encore.
- Le [guide pour changer de thème (en anglais)]({{< ref path="docs/switching-themes" lang="en" >}}) vous aide à venir de PaperMod, Congo ou Stack.
- La page des shortcodes, très longue, est maintenant répartie sur cinq pages. Les anciens liens fonctionnent toujours.
- La [page des utilisateurs]({{< ref "users" >}}) peut être filtrée par type de site, et vous ajoutez le vôtre avec un court formulaire au lieu d'une pull request.

## Corrections mineures

- Plusieurs couleurs sont mieux contrastées, et les lecteurs d'écran annoncent maintenant le sens des icônes, des vues et des mentions « j'aime ».
- Les menus et les en-têtes fixes ne laissent plus voir la page au travers.
- Les articles liés affichent trois entrées si vous ne fixez pas de limite.
- Les articles sans date n'affichent plus le 1er janvier de l'an 1.
- Les pages avec une image `feature.*` l'utilisent dans les aperçus de lien.

## À vérifier après la mise à jour

- Les blocs de code `mermaid` qui s'affichaient comme du code sont maintenant des diagrammes.
- Si vous avez du CSS personnalisé pour les largeurs, les espacements ou la taille des images, regardez votre page d'accueil, une liste et un article.

Blowfish demande maintenant Hugo 0.169.0 ou plus récent, et n'affiche plus d'avertissement pour les versions de Hugo plus récentes que le thème.

## Comment mettre à jour

Si vous avez installé Blowfish comme module Hugo :

```shell
hugo mod get -u
```

Si vous l'avez installé comme sous-module Git :

```shell
git submodule update --remote --merge
```

Vous venez de Blowfish 2 ? Suivez d'abord le [guide de mise à niveau]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Merci

Beaucoup de ces fonctionnalités sont nées de vos idées. Merci à [chris-gillatt](https://github.com/chris-gillatt) (accueil éditorial et descriptions sur les cartes), [stilicho2011](https://github.com/stilicho2011) (sections imbriquées), [ferstar](https://github.com/ferstar) (blocs de code Mermaid), [hyamanieu](https://github.com/hyamanieu) (notes en marge), [juanbretti](https://github.com/juanbretti) (cartes de lien) et [GabrielClmcn](https://github.com/GabrielClmcn) (consentement), ainsi qu'à toutes les personnes qui ont signalé des problèmes.
