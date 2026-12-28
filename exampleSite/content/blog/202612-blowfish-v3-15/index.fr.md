---
title: "Blowfish 3.15 : formules avec le signe dollar, menus plus clairs et compilation rétablie sous Windows"
description: "Blowfish 3.15 ajoute des formules en ligne facultatives avec $...$, indique aux lecteurs d'écran à quoi sert le menu des langues et sur quelle page vous êtes, corrige la compilation sous Windows et affiche les cartes d'articles sur les sites placés dans un sous-dossier."
date: 2026-12-28
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.15 est disponible. Elle ajoute une façon facultative d'écrire des formules en ligne avec un seul signe dollar, rend les menus plus clairs au lecteur d'écran et au clavier, corrige une erreur de compilation sous Windows et n'introduit aucun changement incompatible.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.15.0" target="_blank" >}}
Notes de version sur GitHub
{{< /button >}}

## Formules en ligne avec un seul signe dollar

De nombreux outils Markdown écrivent les formules en ligne sous la forme `$x_i$`. Jusqu'ici, Blowfish exigeait `\(x_i\)`, et il fallait donc réécrire les notes importées. Une nouvelle option accepte les deux sur les pages qui utilisent le shortcode `katex` :

```toml
# config/_default/params.toml
[katex]
  enableSingleDollar = true
```

```toml
# config/_default/markup.toml
[goldmark.extensions.passthrough.delimiters]
  block = [['\[', '\]'], ['$$', '$$']]
  inline = [['\(', '\)'], ['$', '$']]
```

Elle est désactivée par défaut, car deux prix dans une même phrase, comme `$5 et $10`, peuvent être pris pour une formule. Les détails sont dans la [documentation des shortcodes]({{< ref "docs/shortcodes" >}}).

Merci à [twj-ink](https://github.com/twj-ink) pour cette option.

## Des menus qui disent où vous êtes

Le menu des langues était annoncé simplement comme « FR ». Les lecteurs d'écran annoncent maintenant « Langue: FR » et indiquent si la liste est ouverte, et `Échap` la ferme quand le focus est à l'intérieur. Le nouveau libellé est traduit dans les 36 langues du thème.

Les liens du menu principal, de la sous-navigation et du pied de page indiquent aussi aux lecteurs d'écran sur quelle page ou dans quelle section vous êtes. Rien ne change visuellement.

## La recherche rend le focus

Si vous ouvriez la recherche avec `/` ou `Ctrl`/`Cmd` + `K` alors que rien n'avait le focus, le `Tab` suivant sa fermeture vous envoyait à la fin de la page. Le focus va maintenant sur le bouton de recherche, et la page ne défile pas.

Merci à [Timdebruijn](https://github.com/Timdebruijn) pour tout cela.

## La compilation refonctionne sous Windows

Depuis la version 3.14.0, les sites ne se compilaient plus sous Windows quand Git avait récupéré le thème avec des fins de ligne Windows. C'est corrigé.

Merci à [vsrupeshkumar](https://github.com/vsrupeshkumar) pour la correction.

## Cartes d'articles sur les sites placés dans un sous-dossier

Si votre site se trouve sous un chemin comme `example.org/blog/`, le shortcode `article` n'affichait rien, sauf si le lien contenait ce chemin. Vous pouvez maintenant l'omettre, et les liens qui le contiennent fonctionnent toujours.

Un point à vérifier avant de mettre à jour un tel site : deux articles qui s'intègrent mutuellement bloquent la compilation. C'était déjà le cas sur les sites sans chemin, et cela peut maintenant arriver sur le vôtre.

Merci à [tiennm99](https://github.com/tiennm99) pour la correction.

## Corrections mineures

- Le libellé du sélecteur de mode clair ou sombre reste dans la langue de la page sur les sites multilingues.
- Le pied de page en bengali affiche de nouveau le nom du thème.
- Une panne d'Ansible Galaxy ne fait plus échouer la compilation des sites qui ont plusieurs cartes `ansible` sur une page.

La plage de versions de Hugo prise en charge va désormais de 0.170.0 à 0.173.1.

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

Merci à [Timdebruijn](https://github.com/Timdebruijn), [twj-ink](https://github.com/twj-ink), [vsrupeshkumar](https://github.com/vsrupeshkumar), [tiennm99](https://github.com/tiennm99) et [ahugais](https://github.com/ahugais) pour leurs contributions à cette version, ainsi qu'à toutes les personnes qui ont signalé des problèmes et relu les changements.
