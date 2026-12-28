---
title: "Blowfish 3.14 : recherche et blocs de code pour tous, boutons de téléchargement et impression depuis le mode sombre"
description: "Blowfish 3.14 annonce les résultats de recherche aux lecteurs d'écran, rend le bouton de copie du code utilisable au clavier, ajoute des icônes et des versions aux boutons, imprime en couleurs claires depuis le mode sombre et ajoute des options pour le CSS en ligne et Umami."
date: 2026-12-23
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.14 est disponible. Elle poursuit le travail d'accessibilité dans la recherche et les blocs de code, donne au shortcode `button` des icônes et la dernière version publiée, corrige l'impression depuis le mode sombre, ajoute deux options facultatives et n'introduit aucun changement incompatible.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.14.0" target="_blank" >}}
Notes de version sur GitHub
{{< /button >}}

## La recherche dit ce qu'elle a trouvé

Les résultats de recherche s'affichaient sans que les lecteurs d'écran ne disent rien, et une recherche sans résultat laissait un panneau vide qui ressemblait à une recherche pas encore lancée.

Désormais, dès que vous marquez une pause dans la saisie, les lecteurs d'écran annoncent le nombre de résultats, par exemple « Résultats : 24 ». Quand rien ne correspond, « Aucun résultat » s'affiche aussi à l'écran. Les deux messages sont traduits dans les 36 langues du thème.

## Le bouton de copie du code fonctionne au clavier

Le bouton de copie des blocs de code n'existait que pour la souris : il était masqué d'une façon qui le retirait aussi de l'ordre de tabulation. Il est maintenant accessible avec `Tab`, apparaît quand il a le focus, garde le focus après la copie au lieu de vous renvoyer en haut de la page et annonce « Copié » aux lecteurs d'écran. Rien ne change pour la souris.

Merci à [Timdebruijn](https://github.com/Timdebruijn) pour ces deux améliorations.

## Boutons de téléchargement avec icône et version

Le shortcode `button` a quatre nouveaux paramètres facultatifs : `icon`, `iconPosition`, `version` et `repo`. Avec `version="latest"` et un dépôt sur GitHub, Codeberg ou un autre serveur Forgejo/Gitea, Blowfish récupère la dernière version publiée lors de la compilation du site et l'affiche dans un badge :

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
Télécharger
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
Télécharger
{{< /button >}}

Définissez `params.release.version` comme valeur de repli, ou `params.release.lookup = false` pour les compilations hors ligne. Toutes les options sont décrites dans la [documentation du shortcode `button`]({{< ref "docs/shortcodes-layout#button" >}}).

Merci à [head1328](https://github.com/head1328) pour cette fonctionnalité.

## Imprimer depuis le mode sombre

Imprimer une page en mode sombre donnait des titres blancs sur papier blanc. Tous les styles du mode sombre sont maintenant désactivés à l'impression : une page s'imprime de la même façon depuis le mode sombre que depuis le mode clair.

## CSS en ligne facultatif

La nouvelle option `inlineCSS` écrit la feuille de style dans la page au lieu de la lier, ce qui supprime une requête bloquant le rendu :

```toml
inlineCSS = true
```

Elle est désactivée par défaut : chaque page devient plus lourde et le CSS n'est plus mis en cache d'une page à l'autre, mesurez donc avant de l'activer. La [documentation de configuration]({{< ref "docs/configuration" >}}) en détaille les limites.

Merci à [alrayyes](https://github.com/alrayyes) pour cette option.

## Umami : modifier les données avant l'envoi

Umami Analytics a une nouvelle option `beforeSend`. Elle désigne une fonction JavaScript qu'Umami appelle avant tout envoi, pour que votre site puisse modifier ou ignorer ce qui est enregistré, par exemple pour garder hors de vos statistiques les jetons présents dans les paramètres de requête :

```toml
[umamiAnalytics]
  beforeSend = "umamiBeforeSend"
```

Elle nécessite Umami 2.18 ou plus récent. La [documentation des partials]({{< ref "docs/partials#umami-analytics" >}}) donne un exemple complet.

Merci à [acpuchades](https://github.com/acpuchades) pour cette option et pour la correction de l'impression en mode sombre.

## Corrections mineures

- Le libellé néerlandais de « Mis à jour » s'écrit maintenant correctement « Bijgewerkt ».
- La documentation de ces fonctionnalités est disponible dans toutes les langues de la documentation.

## Bibliothèques mises à jour

- Mermaid 13.0.0

La plage de versions de Hugo prise en charge va désormais de 0.170.0 à 0.173.0.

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

Merci à [Timdebruijn](https://github.com/Timdebruijn), [head1328](https://github.com/head1328), [acpuchades](https://github.com/acpuchades) et [alrayyes](https://github.com/alrayyes) pour leurs contributions à cette version, ainsi qu'à toutes les personnes qui ont signalé des problèmes et relu les changements.
