---
title: "Blowfish 3.17 : des nombres lisibles, une navigation plus simple et des galeries qui restent à leur place"
description: "Blowfish 3.17 met en forme les grands nombres selon la langue de la page, rend l'en-tête et le fil d'Ariane plus simples au lecteur d'écran et au clavier, et corrige les galeries placées dans des onglets."
date: 2026-12-30
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.17 est disponible. Elle rend les grands nombres plus lisibles, simplifie l'en-tête et le fil d'Ariane au lecteur d'écran et au clavier, et corrige les galeries qui recouvraient le contenu situé en dessous. Aucune option ni aucun modèle n'a été supprimé, mais consultez la note sur le CSS personnalisé plus bas.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.17.0" target="_blank" >}}
Notes de version sur GitHub
{{< /button >}}

## Des nombres lisibles

La carte GitHub d'un grand dépôt affichait `1341123`. Les grands nombres ont maintenant des séparateurs de milliers, adaptés à la langue de la page : `1,341,123` en anglais, `1.341.123` en allemand, et des espaces en français.

Cela concerne les cartes de dépôts et de Hugging Face, le nombre de mots, le nombre d'articles par étiquette, ainsi que les vues et les mentions « J'aime » de Firebase. Les boutons de la page d'accueil qui affichent un nombre d'étoiles abrègent maintenant un million d'étoiles en `1M`. Il n'y a rien à configurer.

## Un lien au lieu de deux

Le logo et le titre du site dans l'en-tête étaient deux liens vers la même page. Au clavier, il fallait passer par les deux, et les lecteurs d'écran lisaient le titre deux fois. Ils ne forment plus qu'un seul lien, et l'en-tête garde le même aspect.

## Un fil d'Ariane accessible directement

Le fil d'Ariane est maintenant une zone de navigation nommée : avec un lecteur d'écran, on peut y aller directement et on n'entend plus la `/` entre les liens. Le nom est traduit dans les 36 langues du thème.

Merci à [Timdebruijn](https://github.com/Timdebruijn) pour ces deux améliorations.

## Galeries dans les onglets

Dans la version 3.16, une galerie placée dans un onglet fermé pouvait recouvrir le texte et les boutons situés en dessous à l'ouverture de l'onglet. Les galeries se mettent maintenant en place quand elles deviennent visibles, et les tailles d'images définies dans votre propre CSS fonctionnent de nouveau.

Merci à [0zunu](https://github.com/0zunu) pour le signalement.

## Flou d'arrière-plan sur téléphone

Avec le flou d'arrière-plan activé, une bande en bas de l'écran restait nette pendant que la barre d'adresse du navigateur disparaissait. Le flou couvre maintenant tout l'écran.

Merci à [tiennm99](https://github.com/tiennm99) pour la correction.

## Si vous utilisez du CSS personnalisé

Deux sélecteurs peuvent demander une petite modification :

- **Titre de l'en-tête :** `.main-menu > a.truncate` devient `.main-menu > a .truncate`.
- **Fil d'Ariane :** la liste est maintenant dans un `<nav>`, donc `header > ol` devient `header > nav > ol`.

## Corrections mineures

- Les libellés « haut de la page » en français et « aller au contenu » en chinois simplifié disent maintenant ce qu'il faut.
- La fenêtre de recherche ne contient plus d'attribut `ZgotmplZ` superflu dans le HTML.
- KaTeX passe à la version 0.19.3 et Chart.js à la version 4.6.4.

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

Merci à [Timdebruijn](https://github.com/Timdebruijn), [tiennm99](https://github.com/tiennm99) et [ahugais](https://github.com/ahugais) pour leurs contributions à cette version, ainsi qu'à toutes les personnes qui ont signalé des problèmes et relu les changements.
