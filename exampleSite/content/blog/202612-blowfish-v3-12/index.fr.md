---
title: "Blowfish 3.12 : liens externes accessibles et llms.txt enrichi"
description: "Blowfish 3.12 prévient les utilisateurs de lecteurs d'écran lorsqu'un lien s'ouvre dans un nouvel onglet, ajoute les descriptions de page à llms.txt et met à jour les bibliothèques intégrées."
date: 2026-12-04
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.12 est disponible. C'est une petite version : une amélioration d'accessibilité, un `llms.txt` plus utile, des bibliothèques intégrées mises à jour et aucun changement incompatible.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.12.0" target="_blank" >}}
Notes de version sur GitHub
{{< /button >}}

## Les liens externes annoncent le nouvel onglet

Par défaut, Blowfish ouvre les liens Markdown externes dans un nouvel onglet. Jusqu'ici, rien n'en avertissait les utilisateurs de lecteurs d'écran, qui pouvaient se retrouver dans un nouvel onglet où le bouton Précédent ne fonctionne plus.

À partir de la version 3.12, ces liens portent la mention traduite « (s'ouvre dans un nouvel onglet) », que les lecteurs d'écran annoncent après le texte du lien. Cette mention est invisible sur la page et n'apparaît ni dans l'index de recherche, ni dans le flux RSS, ni dans les résumés. Elle est disponible dans les 36 langues prises en charge par le thème.

La mention dépend de l'option existante `article.externalLinkForceNewTab`. Si vous la désactivez, le nouvel onglet et la mention disparaissent tous les deux :

```toml
[article]
  externalLinkForceNewTab = false
```

Merci à [Timdebruijn](https://github.com/Timdebruijn) pour cette contribution.

## Descriptions de page dans llms.txt

Si votre site publie un `llms.txt`, chaque entrée se termine désormais par une courte note tirée de la `description` de la page ou, à défaut, de son résumé :

```text
- [Installation](https://example.com/docs/installation/): Comment installer le thème Blowfish.
```

Les pages qui n'ont ni l'une ni l'autre sont listées comme avant. Pour un meilleur résultat, donnez à vos pages une `description` concise. Merci à [PierreMesure](https://github.com/PierreMesure).

## Bibliothèques mises à jour

Les bibliothèques fournies avec le thème ont été mises à jour :

- Mermaid 12.4.0
- Chart.js 4.6.2
- lite-youtube-embed 0.4.0 (cette version modifie le démarrage de la lecture dans Safari sur iPhone et iPad)

La plage de versions de Hugo prise en charge va désormais de 0.168.0 à 0.171.0.

## Un blog pour ce site

La section Guides de ce site est devenue le blog que vous lisez, et les anciens liens `/guides/` redirigent ici. Les articles de la communauté sont les bienvenus : [découvrez comment en écrire un]({{< ref "blog/template" >}}).

## Comment mettre à jour

Si vous avez installé Blowfish en tant que module Hugo :

```shell
hugo mod get -u
```

Si vous l'avez installé en tant que sous-module Git :

```shell
git submodule update --remote --merge
```

Vous venez de Blowfish 2 ? Suivez d'abord le [guide de mise à niveau]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Merci

Quatre personnes ont apporté leur première contribution dans cette version : [mario-ebenhofer](https://github.com/mario-ebenhofer), [steve-legere](https://github.com/steve-legere), [sebastianolmos](https://github.com/sebastianolmos), [Timdebruijn](https://github.com/Timdebruijn). Merci à elles, ainsi qu'à toutes celles et ceux qui ont signalé des problèmes et relu des changements.
