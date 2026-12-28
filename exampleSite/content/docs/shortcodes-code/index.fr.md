---
title: "Shortcodes: Code, graphiques et formules"
weight: 65
draft: false
description: "Diagrammes, graphiques, formules et code importé."
featureimage: "images/v3/shortcodes-code.jpg"
slug: "shortcodes-code"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentation"]
---

## Chart

`chart` utilise la bibliothèque Chart.js pour intégrer des graphiques dans les articles en utilisant des données structurées simples. Il prend en charge un certain nombre de [différents styles de graphiques](https://www.chartjs.org/docs/latest/samples/) et tout peut être configuré depuis le shortcode. Fournissez simplement les paramètres du graphique entre les balises du shortcode et Chart.js fera le reste.

Consultez la [documentation officielle Chart.js](https://www.chartjs.org/docs/latest/general/) pour les détails sur la syntaxe et les types de graphiques supportés.

**Exemple :**

```js
{{</* chart */>}}
type: 'bar',
data: {
  labels: ['Tomate', 'Myrtille', 'Banane', 'Citron vert', 'Orange'],
  datasets: [{
    label: '# de votes',
    data: [12, 19, 3, 5, 3],
  }]
}
{{</* /chart */>}}
```

<!-- prettier-ignore-start -->
{{< chart >}}
type: 'bar',
data: {
  labels: ['Tomato', 'Blueberry', 'Banana', 'Lime', 'Orange'],
  datasets: [{
    label: '# of votes',
    data: [12, 19, 3, 5, 3],
  }]
}
{{< /chart >}}
<!-- prettier-ignore-end -->

Vous pouvez voir des exemples Chart.js supplémentaires sur la page [exemples de graphiques]({{< ref "charts" >}}).

## Code Importer

Ce shortcode permet d'importer facilement du code depuis des sources externes sans copier-coller.

<!-- prettier-ignore-start -->
| Paramètre | Description                                             |
| --------- | ------------------------------------------------------- |
| `url`     | **Requis** URL vers un fichier de code hébergé externement.     |
| `type`    | Type de code utilisé pour la coloration syntaxique.                 |
| `startLine` | **Optionnel** Le numéro de ligne à partir duquel commencer l'import.    |
| `endLine` | **Optionnel** Le numéro de ligne auquel terminer l'import.        |

<!-- prettier-ignore-end -->

**Exemple :**

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" */>}}

```

{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" >}}

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18" */>}}

```

{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18">}}

## Gist

Le shortcode `gist` vous permet d'intégrer un GitHub Gist directement dans votre contenu en spécifiant l'utilisateur du Gist, l'ID, et optionnellement un fichier spécifique.

| Paramètre      | Description                                                        |
| -------------- | ------------------------------------------------------------------ |
| `[0]`          | [String] Nom d'utilisateur GitHub                                           |
| `[1]`          | [String] ID du Gist                                                   |
| `[2]` (optionnel)| [String] Nom de fichier dans le Gist à intégrer (optionnel)             |

**Exemple 1 : Intégrer un Gist entier**

```md
{{</* gist "octocat" "6cad326836d38bd3a7ae" */>}}
````

{{< gist "octocat" "6cad326836d38bd3a7ae" >}}

**Exemple 2 : Intégrer un fichier spécifique du Gist**

```md
{{</* gist "rauchg" "2052694" "README.md" */>}}
```

{{< gist "rauchg" "2052694" "README.md" >}}

## KaTeX

Le shortcode `katex` peut être utilisé pour ajouter des expressions mathématiques au contenu des articles en utilisant le package KaTeX. Consultez la référence en ligne des [fonctions TeX supportées](https://katex.org/docs/supported.html) pour la syntaxe disponible.

Pour inclure des expressions mathématiques dans un article, placez simplement le shortcode n'importe où dans le contenu. Il ne doit être inclus qu'une fois par article et KaTeX rendra automatiquement tout le markup de cette page. Les notations inline et bloc sont supportées.

La notation inline peut être générée en entourant l'expression des délimiteurs `\(` et `\)`. Alternativement, la notation bloc peut être générée en utilisant les délimiteurs `$$`.

**Exemple :**

```md
{{</* katex */>}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)
```

{{< katex >}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)

Pour écrire des formules en ligne comme `$x_i$`, ajoutez `enableSingleDollar = true` dans la section `[katex]` de `config/_default/params.toml`. Dans `config/_default/markup.toml`, ajoutez `['$', '$']` à la liste `inline` de la section `[goldmark.extensions.passthrough.delimiters]`. Conservez les délimiteurs existants et vérifiez que passthrough est activé. Cette option est désactivée par défaut, car deux prix en dollars dans une même phrase peuvent être interprétés comme une formule.

Consultez la page [exemples de notation mathématique]({{< ref "mathematical-notation" >}}) pour plus d'exemples.

## Markdown Importer

Ce shortcode vous permet d'importer des fichiers markdown depuis des sources externes. C'est utile pour inclure du contenu d'autres dépôts ou sites web sans avoir à copier-coller le contenu.

<!-- prettier-ignore-start -->
| Paramètre | Description                                             |
| --------- | ------------------------------------------------------- |
| `url`     | **Requis** URL vers un fichier markdown hébergé externement. |

<!-- prettier-ignore-end -->

**Exemple :**

```md
{{</* mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" */>}}

```

{{< mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" >}}

## Mermaid

`mermaid` vous permet de dessiner des diagrammes et visualisations détaillés en utilisant du texte. Il utilise Mermaid en arrière-plan et supporte une grande variété de diagrammes, graphiques et autres formats de sortie.

Écrivez simplement votre syntaxe Mermaid dans le shortcode `mermaid` et laissez le plugin faire le reste.

Consultez la [documentation officielle Mermaid](https://mermaid-js.github.io/) pour les détails sur la syntaxe et les types de diagrammes supportés.

**Exemple :**

```md
{{</* mermaid */>}}
graph LR;
A[Citrons]-->B[Limonade];
B-->C[Profit]
{{</* /mermaid */>}}
```

{{< mermaid >}}
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
{{< /mermaid >}}

Un bloc de code `mermaid` fait la même chose et s'affiche aussi sur GitHub :

````md
```mermaid
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
```
````

Vous pouvez voir des exemples Mermaid supplémentaires sur la page [exemples de diagrammes et organigrammes]({{< ref "diagrams-flowcharts" >}}).
