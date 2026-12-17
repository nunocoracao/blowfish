---
title: "Blowfish 3.13 : une navigation plus accessible et une recherche plus nette"
description: "Blowfish 3.13 annonce les nouveaux onglets sur les liens du thème lui-même, corrige le focus clavier dans le menu mobile, améliore la recherche et ajoute une option pour retirer le titre du site des titres de page."
date: 2026-12-17
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.13 est disponible. Cette version poursuit le travail d'accessibilité de la 3.12, corrige quelques bogues dans la recherche, les shortcodes et les redirections de langue, ajoute une nouvelle option et ne contient aucun changement incompatible.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.13.0" target="_blank" >}}
Notes de version sur GitHub
{{< /button >}}

## Les liens du thème annoncent le nouvel onglet

Blowfish 3.12 a commencé à prévenir les utilisateurs de lecteurs d'écran lorsqu'un lien Markdown s'ouvre dans un nouvel onglet. Les liens du thème lui-même ne le faisaient pas : les icônes sociales, les boutons de partage, les entrées de menu externes, les cartes de dépôt, les crédits du pied de page et les avatars des contributeurs et des sponsors ouvraient un nouvel onglet sans le dire.

À partir de la version 3.13, ils portent tous la même note traduite « (s'ouvre dans un nouvel onglet) ». Sur les liens dont le texte est visible, la note est invisible et seuls les lecteurs d'écran la lisent. Sur les liens composés uniquement d'une icône, elle fait partie de l'étiquette et apparaît donc aussi dans l'infobulle, par exemple « Github (s'ouvre dans un nouvel onglet) ». Les liens e-mail ne changent pas, car ils n'ouvrent pas d'onglet.

Merci à [Timdebruijn](https://github.com/Timdebruijn) pour ce travail.

## Focus clavier dans le menu mobile

Le menu mobile est une boîte de dialogue, mais le focus clavier ne le suivait jamais. L'ouverture du menu déplace désormais le focus sur son bouton de fermeture, et sa fermeture le rend au bouton qui l'a ouvert. Les personnes qui utilisent le clavier ou un lecteur d'écran gardent ainsi leur place dans la page.

## Une recherche plus nette

Deux bogues de la recherche sont corrigés :

- Ouvrir la recherche avec `/` ou `Ctrl K`, ou effacer la requête, ne liste plus toutes les pages du site. Un champ de recherche vide n'affiche aucun résultat.
- Appuyer sur `Enter` sans résultat ne recharge plus la page.

## Corrections des shortcodes

- **Mise en forme dans les étapes :** le texte à l'intérieur du shortcode `steps` peut de nouveau utiliser le gras, les liens, les listes et le code en ligne.
- **Liens vers la même page :** un lien comme `[voir plus bas](#section)` à l'intérieur de `alert`, `lead`, `step`, `stat`, `feature`, `keyword`, `accordionItem` ou `timelineItem` pointe désormais vers la page courante. Il pointait auparavant vers la page d'accueil.

Merci à [drupol](https://github.com/drupol) pour la correction de `steps` et à [comnam90](https://github.com/comnam90) pour avoir signalé le bogue des liens.

## Des titres de page sans le nom du site

Par défaut, le titre de chaque page dans le navigateur se termine par le titre du site, comme dans « Installation · Blowfish ». Une nouvelle option supprime ce suffixe :

```toml
[seo]
  disableTitleSuffix = true
```

Elle s'applique à la balise HTML `<title>` et à la balise `<meta name="title">` de toutes les pages, sauf la page d'accueil. Associez-la au paramètre de front matter `seoTitle` pour contrôler entièrement les titres de page.

## Les redirections de langue respectent les liens directs

Avec `languageRedirect.enabled`, un visiteur qui suivait un lien vers la page d'accueil d'une autre langue, comme `/es/`, était renvoyé vers la page d'accueil de la langue de son navigateur. La redirection selon la langue du navigateur ne se déclenche désormais que depuis la page d'accueil de la langue par défaut. Les liens directs et les robots d'indexation arrivent donc là où ils étaient dirigés. Une langue choisie manuellement reste mémorisée sur tout le site.

Merci à [acpuchades](https://github.com/acpuchades) pour cette correction et pour la suivante.

## Les événements Umami se chargent dans l'ordre

Le traceur Umami est désormais chargé avec `defer`, comme dans l'extrait de code fourni par Umami. Les événements personnalisés envoyés à la fin du chargement de la page ne se perdent plus parce que le traceur n'était pas encore prêt.

## Bibliothèques mises à jour

Les bibliothèques fournies avec le thème sont mises à jour :

- Mermaid 12.4.1
- Chart.js 4.6.3

Les versions de Hugo prises en charge vont désormais de 0.169.0 à 0.172.3. Les deux avertissements d'obsolescence que Hugo 0.169 et les versions suivantes affichaient pour le `head.html` du thème ont disparu.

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

Trois personnes ont apporté leur première contribution dans cette version : [acpuchades](https://github.com/acpuchades), [aeciopires](https://github.com/aeciopires), [ChetanThapliyal](https://github.com/ChetanThapliyal). Merci à elles, et merci à toutes les personnes qui ont signalé des problèmes et relu des modifications.
