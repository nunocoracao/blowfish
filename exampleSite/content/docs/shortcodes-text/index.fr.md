---
title: "Shortcodes: Texte et encadrés"
weight: 62
draft: false
description: "Alertes, badges, icônes, notes latérales et autres styles de texte."
featureimage: "images/v3/shortcodes-text.jpg"
slug: "shortcodes-text"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentation"]
---

## Admonition

Les admonitions vous permettent d'insérer des encadrés d'avertissement accrocheurs dans votre contenu.

Les admonitions servent un objectif similaire au shortcode alert mais sont implémentées via des hooks de rendu Hugo. La différence clé est la syntaxe : les admonitions utilisent la syntaxe Markdown, ce qui les rend plus portables entre différentes plateformes, tandis que les shortcodes sont spécifiques à Hugo. La syntaxe ressemble aux alertes GitHub :

```md
> [!TIP]
> Une admonition de type Tip.

> [!TIP]+ Titre personnalisé + icône personnalisée
> Une admonition repliable avec un titre personnalisé.
{icon="twitter"}
```

> [!TIP]
> Une admonition de type Tip.

> [!TIP]+ Titre personnalisé + icône personnalisée
> Une admonition repliable avec un titre personnalisé.
{icon="twitter"}

Le signe d'alerte (`+` ou `-`) est optionnel pour contrôler si l'admonition est repliée ou non. Notez que le signe d'alerte n'est compatible qu'avec Obsidian.

> [!INFO]- Types supportés
> Les types d'admonition valides incluent les [types d'alerte GitHub](https://github.blog/changelog/2023-12-14-new-markdown-extension-alerts-provide-distinctive-styling-for-significant-content/) et les [types de callout Obsidian](https://help.obsidian.md/callouts). Les types ne sont pas sensibles à la casse.
>
> **Types GitHub :** `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`
> **Types Obsidian :** `note`, `abstract`, `info`, `todo`, `tip`, `success`, `question`, `warning`, `failure`, `danger`, `bug`, `example`, `quote`

> [!INFO]- Personnaliser l'admonition
> Consultez le [guide de personnalisation des admonitions](https://github.com/nunocoracao/blowfish/blob/main/layouts/_default/_markup/render-blockquote.html).

## Alert

`alert` affiche son contenu sous forme de boîte de message stylisée dans votre article. C'est utile pour attirer l'attention sur des informations importantes que vous ne voulez pas que le lecteur manque.

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --- | --- |
| `icon` | **Optionnel.** L'icône à afficher sur le côté gauche.<br>**Par défaut:** `triangle-exclamation` (Consultez le [shortcode icon](#icon) pour plus de détails sur l'utilisation des icônes.) |
| `iconColor` | **Optionnel.** La couleur de l'icône en style CSS basique.<br>Peut être soit des valeurs hexadécimales (`#FFFFFF`) soit des noms de couleurs (`white`)<br>Par défaut choisi en fonction du thème de couleur actuel. |
| `cardColor` | **Optionnel.** La couleur de fond de la carte en style CSS basique.<br>Peut être soit des valeurs hexadécimales (`#FFFFFF`) soit des noms de couleurs (`white`)<br>Par défaut choisi en fonction du thème de couleur actuel. |
| `textColor` | **Optionnel.** La couleur du texte en style CSS basique.<br>Peut être soit des valeurs hexadécimales (`#FFFFFF`) soit des noms de couleurs (`white`)<br>Par défaut choisi en fonction du thème de couleur actuel. |
<!-- prettier-ignore-end -->

L'entrée est écrite en Markdown, vous pouvez donc la formater comme vous le souhaitez.

**Exemple 1 :** Sans paramètres

```md
{{</* alert */>}}
**Attention !** Cette action est destructive !
{{</* /alert */>}}
```

{{< alert >}}
**Attention !** Cette action est destructive !
{{< /alert >}}

**Exemple 2 :** Paramètre non nommé

```md
{{</* alert "twitter" */>}}
N'oubliez pas de me [suivre](https://twitter.com/nunocoracao) sur Twitter.
{{</* /alert */>}}
```

{{< alert "twitter" >}}
N'oubliez pas de me [suivre](https://twitter.com/nunocoracao) sur Twitter.
{{< /alert >}}

**Exemple 3 :** Paramètres nommés

```md
{{</* alert icon="fire" cardColor="#e63946" iconColor="#1d3557" textColor="#f1faee" */>}}
Ceci est une erreur !
{{</* /alert */>}}
```

{{< alert icon="fire" cardColor="#e63946" iconColor="#1d3557" textColor="#f1faee" >}}
Ceci est une erreur !
{{< /alert >}}

## Badge

`badge` affiche un composant de badge stylisé qui est utile pour afficher des métadonnées.

**Exemple :**

```md
{{</* badge */>}}
Nouvel article !
{{</* /badge */>}}
```

{{< badge >}}
Nouvel article !
{{< /badge >}}

## Email

Crée un lien mailto obfusqué :

```md
{{</* email email="mailto:hello@test.com" text="text" subject="Reply to awesome article" */>}}
```

{{< email email="mailto:hello@test.com" text="text" subject="Reply to awesome article" >}}

## Icon

`icon` affiche une icône SVG et prend le nom de l'icône comme seul paramètre. L'icône est mise à l'échelle pour correspondre à la taille du texte actuel.

**Exemple :**

```md
{{</* icon "github" */>}}
```

**Sortie :** {{< icon "github" >}}

Les icônes sont remplies en utilisant les pipelines Hugo, ce qui les rend très flexibles. Blowfish inclut un certain nombre d'icônes intégrées pour les réseaux sociaux, les liens et d'autres usages. Consultez la page [exemples d'icônes]({{< ref "samples/icons" >}}) pour une liste complète des icônes supportées.

Des icônes personnalisées peuvent être ajoutées en fournissant vos propres assets d'icônes dans le répertoire `assets/icons/` de votre projet. L'icône peut ensuite être référencée dans le shortcode en utilisant le nom du fichier SVG sans l'extension `.svg`.

Les icônes peuvent également être utilisées dans les partials en appelant le [partial icon]({{< ref "partials#icon" >}}).

## Keyword

Le composant `keyword` peut être utilisé pour mettre en évidence visuellement certains mots ou phrases importants, par exemple les compétences professionnelles, etc. Le shortcode `keywordList` peut être utilisé pour regrouper plusieurs éléments `keyword`. Chaque élément peut avoir les propriétés suivantes.

<!-- prettier-ignore-start -->
| Paramètre | Description                             |
| --------- | --------------------------------------- |
| `icon`    | Icône optionnelle à utiliser dans le keyword |
<!-- prettier-ignore-end -->

L'entrée est écrite en Markdown, vous pouvez donc la formater comme vous le souhaitez.

**Exemple 1 :**

```md
{{</* keyword */>}} *Super* compétence {{</* /keyword */>}}
```

{{< keyword >}} _Super_ compétence {{< /keyword >}}

**Exemple 2 :**

```md
{{</* keywordList */>}}
{{</* keyword icon="github" */>}} Lorem ipsum dolor. {{</* /keyword */>}}
{{</* keyword icon="code" */>}} Compétence **importante** {{</* /keyword */>}}
{{</* /keywordList */>}}

{{</* keyword */>}} Compétence *autonome* {{</* /keyword */>}}
```

{{< keywordList >}}
{{< keyword icon="github" >}} Lorem ipsum dolor {{< /keyword >}}
{{< keyword icon="code" >}} Compétence **importante** {{< /keyword >}}
{{< /keywordList >}}
{{< keyword >}} Compétence _autonome_ {{< /keyword >}}

## Lead

`lead` est utilisé pour mettre en évidence le début d'un article. Il peut être utilisé pour styliser une introduction ou pour attirer l'attention sur une information importante. Entourez simplement tout contenu Markdown dans le shortcode `lead`.

**Exemple :**

```md
{{</* lead */>}}
Quand la vie te donne des citrons, fais de la limonade.
{{</* /lead */>}}
```

{{< lead >}}
Quand la vie te donne des citrons, fais de la limonade.
{{< /lead >}}

## LTR/RTL

`ltr` et `rtl` vous permettent de mélanger vos contenus. De nombreux utilisateurs de langues RTL veulent inclure des parties du contenu en LTR. Ce shortcode vous permettra de le faire, et en utilisant `%` comme délimiteur externe dans le shortcode [Hugo shortcodes](https://gohugo.io/content-management/shortcodes/#shortcodes-with-markdown), tout markdown à l'intérieur sera rendu normalement.

**Exemple :**

```md
- Ceci est une liste markdown.
- Direction LTR par défaut
{{%/* rtl */%}}
- هذه القائمة باللغة العربية
- من اليمين الى اليسار
{{%/* /rtl */%}}
```

- Ceci est une liste markdown.
- Direction LTR par défaut
{{% rtl %}}
- هذه القائمة باللغة العربية
- من اليمين الى اليسار
{{% /rtl %}}

## Sidenote

`sidenote` place une note derrière un petit bouton dans le texte. Elle s'ouvre et se ferme sans JavaScript, fonctionne au clavier et s'imprime entre parenthèses.

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --- | --- |
| `label` | Texte du bouton, `+` par défaut |
<!-- prettier-ignore-end -->

**Exemple:**

```md
La recette est plus ancienne qu'il n'y paraît{{</* sidenote */>}}Elle est apparue dans un livre de cuisine de *1747*.{{</* /sidenote */>}} et fonctionne toujours.
```

La recette est plus ancienne qu'il n'y paraît{{< sidenote >}}Elle est apparue dans un livre de cuisine de *1747*.{{< /sidenote >}} et fonctionne toujours.

## Swatches

`swatches` affiche un ensemble de jusqu'à trois couleurs différentes pour présenter des éléments de couleur comme une palette de couleurs. Ce shortcode prend les codes `HEX` de chaque couleur et crée les éléments visuels pour chacune.

**Exemple**

```md
{{</* swatches "#64748b" "#3b82f6" "#06b6d4" */>}}
```

**Sortie**
{{< swatches "#64748b" "#3b82f6" "#06b6d4" >}}

## TypeIt

[TypeIt](https://www.typeitjs.com) est l'outil JavaScript le plus polyvalent pour créer des effets de machine à écrire sur la planète. Avec une configuration simple, il vous permet de taper des chaînes simples ou multiples qui font des retours à la ligne, se suppriment et se remplacent mutuellement, et il peut même gérer des chaînes contenant du HTML complexe.

Blowfish implémente un sous-ensemble des fonctionnalités TypeIt en utilisant un `shortcode`. Écrivez votre texte dans le shortcode `typeit` et utilisez les paramètres suivants pour configurer le comportement souhaité.

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --- | --- |
| `tag` | [String] Balise `html` qui sera utilisée pour rendre les chaînes. |
| `classList` | [String] Liste de classes `css` à appliquer à l'élément `html`. |
| `initialString` | [String] Chaîne initiale qui apparaîtra écrite et sera remplacée. |
| `speed` | [number] Vitesse de frappe, mesurée en millisecondes entre chaque étape. |
| `lifeLike` | [boolean] Rend le rythme de frappe irrégulier, comme si une vraie personne le faisait. |
| `startDelay` | [number] Le temps avant que le plugin commence à taper après avoir été initialisé. |
| `breakLines` | [boolean] Si plusieurs chaînes sont imprimées les unes sur les autres (true), ou si elles sont supprimées et remplacées les unes par les autres (false). |
| `waitUntilVisible` | [boolean] Détermine si l'instance commencera au chargement ou seulement lorsque l'élément cible devient visible dans le viewport. Par défaut `true` |
| `loop` | [boolean] Si vos chaînes seront continuellement répétées après la complétion |

<!-- prettier-ignore-end -->

**Exemple 1 :**

```md
{{</* typeit */>}}
Lorem ipsum dolor sit amet
{{</* /typeit */>}}
```

{{< typeit >}}
Lorem ipsum dolor sit amet
{{< /typeit >}}

**Exemple 2 :**

```md
{{</* typeit
  tag=h1
  lifeLike=true
*/>}}
Lorem ipsum dolor sit amet,
consectetur adipiscing elit.
{{</* /typeit */>}}
```

{{< typeit
  tag=h1
  lifeLike=true
>}}
Lorem ipsum dolor sit amet,
consectetur adipiscing elit.
{{< /typeit >}}

**Exemple 3 :**

```md
{{</* typeit
  tag=h3
  speed=50
  breakLines=false
  loop=true
*/>}}
"Franchement, ma chère, c'est le cadet de mes soucis." Autant en emporte le vent (1939)
"Je vais lui faire une offre qu'il ne pourra pas refuser." Le Parrain (1972)
"Toto, j'ai l'impression que nous ne sommes plus au Kansas." Le Magicien d'Oz (1939)
{{</* /typeit */>}}
```

{{< typeit
  tag=h3
  speed=50
  breakLines=false
  loop=true
>}}
"Frankly, my dear, I don't give a damn." Gone with the Wind (1939)
"I'm gonna make him an offer he can't refuse." The Godfather (1972)
"Toto, I've a feeling we're not in Kansas anymore." The Wizard of Oz (1939)
{{< /typeit >}}
