---
title: "Shortcodes: Mise en page"
weight: 61
draft: false
description: "Accordéons, onglets, étapes, chronologies, boutons et listes d'articles."
featureimage: "images/v3/shortcodes-layout.jpg"
slug: "shortcodes-layout"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentation"]
---

## Accordion

`accordion` crée un ensemble de panneaux repliables. Utilisez le sous-shortcode `accordionItem` pour définir chaque élément. Vous pouvez contrôler si plusieurs éléments peuvent être ouverts en même temps avec le paramètre `mode`.

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --------- | --------------------------------------------------------------------------------------------------- |
| `mode`       | **Optionnel.** `collapse` (un seul ouvert) ou `open` (plusieurs ouverts). Par défaut `collapse`. |
| `separated`  | **Optionnel.** `true` pour afficher chaque élément comme une carte séparée. Par défaut `false` (liste jointe). |
<!-- prettier-ignore-end -->

Paramètres de `accordionItem` :

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --------- | --------------------------------------------------------------------------------------------------- |
| `title`   | **Requis.** Titre affiché dans l'en-tête de l'élément. |
| `open`    | **Optionnel.** Définissez-le sur `true` pour que l'élément soit ouvert par défaut. |
| `header`  | **Optionnel.** Alias de `title`, conservé pour la compatibilité avec d'autres shortcodes. |
| `icon`    | **Optionnel.** Nom de l'icône à afficher avant le titre. |
| `align`   | **Optionnel.** Alignement du texte dans l'élément : `left`, `center`, `right` |
<!-- prettier-ignore-end -->

**Exemple 1 : `mode="open"` (plusieurs éléments peuvent être ouverts) + `separated=true`**

```md
{{</* accordion mode="open" separated=true */>}}
  {{</* accordionItem title="Markdown example" icon="code" open=true */>}}
  This item demonstrates Markdown rendering:
  - **Bold text**
  - Lists
  - `inline code`
  {{</* /accordionItem */>}}

  {{</* accordionItem title="Shortcode example" md=false */>}}
  This item demonstrates shortcode rendering with <code>md=false</code>:
  
  {{</* alert */>}}This is an inline alert.{{</* /alert */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="open" separated=true >}}
  {{< accordionItem title="Markdown example" icon="code" open=true >}}
  This item demonstrates Markdown rendering:
  - **Bold text**
  - Lists
  - `inline code`
  {{< /accordionItem >}}

  {{< accordionItem title="Shortcode example" md=false >}}
  This item demonstrates shortcode rendering with <code>md=false</code>:
  
  {{< alert >}}This is an inline alert.{{< /alert >}}
  {{< /accordionItem >}}
{{< /accordion >}}

**Exemple 2 : `mode="collapse"` (un seul élément ouvert à la fois)**

```md
{{</* accordion mode="collapse" */>}}
  {{</* accordionItem title="First item" open=true */>}}
  This item uses Markdown with a short list:
  1. One
  2. Two
  3. Three
  {{</* /accordionItem */>}}

  {{</* accordionItem title="Second item" md=false */>}}
  This item includes another shortcode:
  {{</* badge */>}}Tip{{</* /badge */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="collapse" >}}
  {{< accordionItem title="First item" open=true >}}
  This item uses Markdown with a short list:
  1. One
  2. Two
  3. Three
  {{< /accordionItem >}}

  {{< accordionItem title="Second item" md=false >}}
  This item includes another shortcode:
  {{< badge >}}Tip{{< /badge >}}
  {{< /accordionItem >}}
{{< /accordion >}}

## Article

`Article` intègre un seul article dans un fichier markdown. Le `link` vers le fichier doit être le `.RelPermalink` du fichier à intégrer. Notez que le shortcode n'affichera rien s'il fait référence à sa page parente. _Note : si vous exécutez votre site dans un sous-dossier comme Blowfish (c'est-à-dire /blowfish/), veuillez inclure ce chemin dans le lien._

<!-- prettier-ignore-start -->
| Paramètre | Description                                              |
| --------- | -------------------------------------------------------- |
| `link`    | **Requis.** Le `.RelPermalink` vers l'article cible. |
| `showSummary` | **Optionnel.** Une valeur booléenne indiquant s'il faut afficher le résumé de l'article. Si non défini, la configuration par défaut du site sera utilisée. |
| `compactSummary` | **Optionnel.** Une valeur booléenne indiquant s'il faut afficher le résumé en mode compact. Par défaut false. |
<!-- prettier-ignore-end -->

**Exemple :**

```md
{{</* article link="/docs/welcome/" showSummary=true compactSummary=true */>}}
```

{{< article link="/docs/welcome/" showSummary=true compactSummary=true >}}

## Button

`button` affiche un composant de bouton stylisé qui peut être utilisé pour mettre en évidence une action principale. Il a trois variables optionnelles `href`, `target` et `rel` qui peuvent être utilisées pour spécifier l'URL, la cible et la relation du lien.

**Exemple :**

```md
{{</* button href="#button" target="_self" */>}}
Appel à l'action
{{</* /button */>}}
```

{{< button href="#button" target="_self" >}}
Appel à l'action
{{< /button >}}

**Exemple avec icône et version :**

Les boutons de téléchargement peuvent afficher une icône et un badge de version à côté du libellé.

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --- | --- |
| `icon` | **Facultatif.** Nom d'une icône de `assets/icons`, par ex. `download`, `apple` ou `microsoft`. |
| `iconPosition` | **Facultatif.** `left` (par défaut) ou `right`. |
| `version` | **Facultatif.** Affiche un badge de version après le libellé. Une valeur fixe comme `v1.2.0` est affichée telle quelle. `latest` est résolu à la compilation : dernière release de `repo`, puis son dernier tag, puis `params.release.version`. Sans `version`, aucun badge n'est affiché. |
| `repo` | **Obligatoire pour `version="latest"`** sauf si `release.version` est défini. URL du dépôt sur GitHub, Codeberg ou un autre serveur Forgejo/Gitea, par ex. `https://github.com/owner/name`. |
<!-- prettier-ignore-end -->

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
Download
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
Download
{{< /button >}}

## CTA button

Utilisez `cta` pour un appel à l'action clair et accessible dans la documentation, les pages d'atterrissage ou les contenus longs.

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --- | --- |
| `url` | URL de destination. Par défaut `#`. |
| `label` | Texte du bouton. Par défaut `Learn more`. |
| `style` | `primary` (par défaut) ou `outline`. |
<!-- prettier-ignore-end -->

```md
{{</* cta url="/docs/installation/" label="Start building" */>}}
{{</* cta url="/docs/configuration/" label="Explore configuration" style="outline" */>}}
```

{{< cta url="/docs/installation/" label="Start building" >}}
&nbsp;
{{< cta url="/docs/configuration/" label="Explore configuration" style="outline" >}}

## Feature grid

Créez des sections de fonctionnalités soignées et adaptatives sans répéter le balisage de présentation. Utilisez `feature-grid` comme conteneur, puis ajoutez un shortcode `feature` pour chaque élément. La grille utilise par défaut trois colonnes sur les grands écrans et accepte de une à cinq colonnes.

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --- | --- |
| `columns` | Nombre facultatif de colonnes sur grand écran : `1`, `2`, `3` (par défaut), `4` ou `5`. Toute autre valeur utilise `3`. |
| `icon` | Nom de l'icône d'une fonctionnalité. Par défaut `wand-magic-sparkles`. |
| `title` | Titre de la fonctionnalité. Markdown est pris en charge. |
| `url` | Destination facultative du lien de la fonctionnalité. |
| `label` | Libellé du lien. Par défaut `Learn more`. |
<!-- prettier-ignore-end -->

**Exemple :**

```md
{{</* feature-grid columns="3" */>}}
{{</* feature icon="wand-magic-sparkles" title="Make it yours" url="/docs/configuration/" */>}}
Start from a thoughtful default, then adjust every meaningful detail.
{{</* /feature */>}}
{{</* feature icon="file-lines" title="Publish faster" url="/docs/shortcodes/" label="Browse shortcodes" */>}}
Compose rich content with small, reusable building blocks.
{{</* /feature */>}}
{{</* feature icon="heart" title="Built for people" */>}}
Accessible defaults, responsive layouts, and dark mode included.
{{</* /feature */>}}
{{</* /feature-grid */>}}
```

{{< feature-grid >}}
{{< feature icon="wand-magic-sparkles" title="Make it yours" url="/docs/configuration/" >}}
Start from a thoughtful default, then adjust every meaningful detail.
{{< /feature >}}
{{< feature icon="file-lines" title="Publish faster" url="/docs/shortcodes/" label="Browse shortcodes" >}}
Compose rich content with small, reusable building blocks.
{{< /feature >}}
{{< feature icon="heart" title="Built for people" >}}
Accessible defaults, responsive layouts, and dark mode included.
{{< /feature >}}
{{< /feature-grid >}}

## List

`List` affichera une liste des articles récents. Ce shortcode nécessite une valeur limite pour contraindre la liste. De plus, il supporte un `where` et un `value` pour filtrer les articles par leurs paramètres. Notez que ce shortcode n'affichera pas sa page parente mais elle comptera pour la valeur limite.

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --- | --- |
| `limit` | **Requis.** Le nombre d'articles récents à afficher. |
| `title` | Titre optionnel pour la liste, par défaut `Recent` |
| `cardView` | Vue en carte optionnelle activée pour la liste, par défaut `false` |
| `where` | La variable à utiliser pour la requête des articles, par exemple `Type` |
| `value` | La valeur qui devra correspondre au paramètre défini dans `where` pour la requête des articles, par exemple pour `where` == `Type` une valeur valide pourrait être `sample` |

{{< alert >}}
Les valeurs `where` et `value` sont utilisées dans la requête suivante `where .Site.RegularPages $where $value` dans le code du shortcode. Consultez les [docs Hugo](https://gohugo.io/methods/page/) pour en savoir plus sur les paramètres disponibles.
{{</ alert >}}

<!-- prettier-ignore-end -->

**Exemple #1 :**

```md
{{</* list limit=2 */>}}
```

{{< list limit=2 >}}

**Exemple #2 :**

```md
{{</* list title="Exemples" cardView=true limit=6 where="Type" value="sample" */>}}
```

{{< list title="Samples" cardView=true limit=6 where="Type" value="sample">}}

## Stats

Utilisez `stats` et `stat` pour présenter des métriques concises et parlantes dans une grille adaptative. La grille utilise trois colonnes sur les grands écrans par défaut, ou quatre avec `columns="4"`.

```md
{{</* stats */>}}
{{</* stat value="40+" label="Shortcodes" */>}}Compose pages without bespoke templates.{{</* /stat */>}}
{{</* stat value="100%" label="Portable" */>}}Keep your content in Markdown.{{</* /stat */>}}
{{</* stat value="0" label="Required plugins" */>}}Start with Hugo and Blowfish.{{</* /stat */>}}
{{</* /stats */>}}
```

{{< stats >}}
{{< stat value="40+" label="Shortcodes" >}}Compose pages without bespoke templates.{{< /stat >}}
{{< stat value="100%" label="Portable" >}}Keep your content in Markdown.{{< /stat >}}
{{< stat value="0" label="Required plugins" >}}Start with Hugo and Blowfish.{{< /stat >}}
{{< /stats >}}

## Steps

Utilisez `steps` et `step` pour l'intégration, les processus, les feuilles de route et les tutoriels.

```md
{{</* steps */>}}
{{</* step number="1" title="Configure the theme" */>}}Choose a colour scheme and homepage layout.{{</* /step */>}}
{{</* step number="2" title="Write your content" */>}}Use standard Markdown and shortcodes.{{</* /step */>}}
{{</* /steps */>}}
```

{{< steps >}}
{{< step number="1" title="Configure the theme" >}}Choose a colour scheme and homepage layout.{{< /step >}}
{{< step number="2" title="Write your content" >}}Use standard Markdown and shortcodes.{{< /step >}}
{{< /steps >}}

## Tabs

Le shortcode `tabs` est couramment utilisé pour présenter différentes variantes d'une étape particulière. Par exemple, il peut être utilisé pour montrer comment installer VS Code sur différentes plateformes.

| Paramètre | Description |
| --- | --- |
| `group` | **Facultatif.** Nom du groupe. Tous les onglets du même groupe changent ensemble. |
| `default` | **Facultatif.** Libellé de l'onglet actif au départ. Sans valeur, c'est le premier. |
| `label` | **Obligatoire.** Le texte de l'onglet. |
| `icon` | **Facultatif.** Nom de l'icône placée avant le libellé. |
| `md` | **Facultatif.** Rend le contenu en Markdown (`true` par défaut). Utilisez `md=false` si le contenu est déjà en HTML. |

**Exemple**

`````md
{{</* tabs */>}}

    {{</* tab label="Windows" */>}}
    Installer avec Chocolatey :

    ```pwsh
    choco install vscode.install
    ```

    ou installer avec WinGet

    ```pwsh
    winget install -e --id Microsoft.VisualStudioCode
    ```
    {{</* /tab */>}}

    {{</* tab label="macOS" */>}}
    ```bash
    brew install --cask visual-studio-code
    ```
    {{</* /tab */>}}

    {{</* tab label="Linux" */>}}
    Voir la [documentation](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux).
    {{</* /tab */>}}

{{</* /tabs */>}}
`````

**Sortie**

{{< tabs >}}

    {{< tab label="Windows" >}}
    Installer avec Chocolatey :

    ```pwsh
    choco install vscode.install
    ```

    ou installer avec WinGet

    ```pwsh
    winget install -e --id Microsoft.VisualStudioCode
    ```
    {{< /tab >}}

    {{< tab label="macOS" >}}
    ```bash
    brew install --cask visual-studio-code
    ```
    {{< /tab >}}

    {{< tab label="Linux" >}}
    Voir la [documentation](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux).
    {{< /tab >}}

{{< /tabs >}}

## Timeline

Le `timeline` crée une timeline visuelle qui peut être utilisée dans différents cas d'utilisation, par exemple l'expérience professionnelle, les réalisations d'un projet, etc. Le shortcode `timeline` repose sur le sous-shortcode `timelineItem` pour définir chaque élément dans la timeline principale. Chaque élément peut avoir les propriétés suivantes.

<!-- prettier-ignore-start -->
| Paramètre   | Description                                  |
| ----------- | -------------------------------------------- |
| `md`        | Rendre le contenu en Markdown (true/false)  |
| `icon`      | L'icône à utiliser dans les visuels de la timeline  |
| `header`    | En-tête pour chaque entrée                        |
| `badge`     | Texte à placer dans le badge en haut à droite     |
| `subheader` | Sous-en-tête de l'entrée                            |

<!-- prettier-ignore-end -->

**Exemple :**

```md
{{</* timeline */>}}

{{</* timelineItem icon="github" header="En-tête" badge="Test badge" subheader="Sous-en-tête" */>}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus.
{{</* /timelineItem */>}}


{{</* timelineItem icon="code" header="Un autre super en-tête" badge="date - présent" subheader="Super sous-en-tête" */>}}
Avec du code HTML
<ul>
  <li>Café</li>
  <li>Thé</li>
  <li>Lait</li>
</ul>
{{</* /timelineItem */>}}

{{</* timelineItem icon="star" header="Shortcodes" badge="GÉNIAL" */>}}
Avec d'autres shortcodes
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w33" />
  <img src="gallery/02.jpg" class="grid-w33" />
  <img src="gallery/03.jpg" class="grid-w33" />
{{</* /gallery */>}}
{{</* /timelineItem */>}}

{{</* timelineItem icon="code" header="Un autre super en-tête"*/>}}
{{</* github repo="nunocoracao/blowfish" */>}}
{{</* /timelineItem */>}}

{{</* /timeline */>}}
```

{{< timeline >}}

{{< timelineItem icon="github" header="header" badge="badge test" subheader="subheader" >}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus.
{{</ timelineItem >}}

{{< timelineItem icon="code" header="Another Awesome Header" badge="date - present" subheader="Awesome Subheader">}}
Avec du code HTML
<ul>
  <li>Café</li>
  <li>Thé</li>
  <li>Lait</li>
</ul>
{{</ timelineItem >}}

{{< timelineItem icon="star" header="Shortcodes" badge="AWESOME" >}}
Avec d'autres shortcodes
{{< gallery >}}
  <img alt="" src="gallery/01.jpg" class="grid-w33" />
  <img alt="" src="gallery/02.jpg" class="grid-w33" />
  <img alt="" src="gallery/03.jpg" class="grid-w33" />
{{< /gallery >}}
{{</ timelineItem >}}
{{< timelineItem icon="code" header="Another Awesome Header">}}
{{< github repo="nunocoracao/blowfish" >}}
{{</ timelineItem >}}
{{</ timeline >}}
