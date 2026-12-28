---
title: "Shortcodes: Code, Diagramme und Formeln"
weight: 65
draft: false
description: "Diagramme, Formeln und importierter Code."
featureimage: "images/v3/shortcodes-code.jpg"
slug: "shortcodes-code"
tags: ["shortcodes", "mermaid", "icon", "lead", "dokumentation"]
---

## Chart

`chart` verwendet die Chart.js-Bibliothek, um Diagramme in Artikel mit einfach strukturierten Daten einzubetten. Es unterstützt eine Reihe von [verschiedenen Diagrammstilen](https://www.chartjs.org/docs/latest/samples/) und alles kann innerhalb des Shortcodes konfiguriert werden. Geben Sie einfach die Diagrammparameter zwischen den Shortcode-Tags an und Chart.js erledigt den Rest.

Für Details zur Syntax und unterstützten Diagrammtypen siehe die [offizielle Chart.js-Dokumentation](https://www.chartjs.org/docs/latest/general/).

**Beispiel:**

```js
{{</* chart */>}}
type: 'bar',
data: {
  labels: ['Tomate', 'Blaubeere', 'Banane', 'Limette', 'Orange'],
  datasets: [{
    label: '# der Stimmen',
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

Weitere Chart.js-Beispiele finden Sie auf der Seite [Diagramm-Beispiele]({{< ref "charts" >}}).

## Code Importer

Dieser Shortcode ermöglicht das einfache Importieren von Code aus externen Quellen, ohne kopieren und einfügen zu müssen.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung                                             |
| --------- | ------------------------------------------------------- |
| `url`     | **Erforderlich** URL zu einer extern gehosteten Code-Datei.     |
| `type`    | Code-Typ für die Syntaxhervorhebung.                 |
| `startLine` | **Optional** Die Zeilennummer, ab der der Import beginnen soll.    |
| `endLine` | **Optional** Die Zeilennummer, bei der der Import enden soll.        |

<!-- prettier-ignore-end -->

**Beispiel:**

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" */>}}

```

{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" >}}

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18" */>}}

```

{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18">}}

## Gist

Der `gist`-Shortcode ermöglicht es Ihnen, ein GitHub Gist direkt in Ihren Inhalt einzubetten, indem Sie den Gist-Benutzer, die ID und optional eine bestimmte Datei angeben.

| Parameter      | Beschreibung                                                        |
| -------------- | ------------------------------------------------------------------ |
| `[0]`          | [String] GitHub-Benutzername                                           |
| `[1]`          | [String] Gist-ID                                                   |
| `[2]` (optional)| [String] Dateiname innerhalb des Gists zum Einbetten (optional)             |

**Beispiel 1: Gesamtes Gist einbetten**

```md
{{</* gist "octocat" "6cad326836d38bd3a7ae" */>}}
````

{{< gist "octocat" "6cad326836d38bd3a7ae" >}}

**Beispiel 2: Bestimmte Datei aus Gist einbetten**

```md
{{</* gist "rauchg" "2052694" "README.md" */>}}
```

{{< gist "rauchg" "2052694" "README.md" >}}

## KaTeX

Der `katex`-Shortcode kann verwendet werden, um mathematische Ausdrücke zum Artikelinhalt hinzuzufügen, indem das KaTeX-Paket verwendet wird. Für die verfügbare Syntax siehe die Online-Referenz der [unterstützten TeX-Funktionen](https://katex.org/docs/supported.html).

Um mathematische Ausdrücke in einen Artikel einzufügen, platzieren Sie den Shortcode einfach irgendwo im Inhalt. Er muss nur einmal pro Artikel eingefügt werden und KaTeX rendert automatisch jedes Markup auf dieser Seite. Sowohl Inline- als auch Block-Notation werden unterstützt.

Inline-Notation kann durch Einschließen des Ausdrucks in `\(` und `\)` Trennzeichen erzeugt werden. Alternativ kann Block-Notation mit `$$` Trennzeichen erzeugt werden.

**Beispiel:**

```md
{{</* katex */>}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)
```

{{< katex >}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)

Für Formeln im Fließtext wie `$x_i$` setzen Sie in `config/_default/params.toml` unter `[katex]` die Option `enableSingleDollar = true`. Ergänzen Sie in `config/_default/markup.toml` unter `[goldmark.extensions.passthrough.delimiters]` die Liste `inline` um `['$', '$']`. Behalten Sie die bisherigen Trennzeichen bei und stellen Sie sicher, dass Passthrough aktiviert ist. Die Option ist standardmäßig deaktiviert, da zwei Dollarbeträge in einem Satz als Formel interpretiert werden können.

Weitere Beispiele finden Sie auf der Seite [Mathematische Notation-Beispiele]({{< ref "mathematical-notation" >}}).

## Markdown Importer

Dieser Shortcode ermöglicht es Ihnen, Markdown-Dateien aus externen Quellen zu importieren. Dies ist nützlich, um Inhalte aus anderen Repositories oder Websites einzubinden, ohne den Inhalt kopieren und einfügen zu müssen.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung                                             |
| --------- | ------------------------------------------------------- |
| `url`     | **Erforderlich** URL zu einer extern gehosteten Markdown-Datei. |

<!-- prettier-ignore-end -->

**Beispiel:**

```md
{{</* mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" */>}}

```

{{< mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" >}}

## Mermaid

`mermaid` ermöglicht es Ihnen, detaillierte Diagramme und Visualisierungen mit Text zu zeichnen. Es verwendet Mermaid im Hintergrund und unterstützt eine große Vielfalt an Diagrammen, Charts und anderen Ausgabeformaten.

Schreiben Sie einfach Ihre Mermaid-Syntax innerhalb des `mermaid`-Shortcodes und lassen Sie das Plugin den Rest erledigen.

Für Details zur Syntax und unterstützten Diagrammtypen siehe die [offizielle Mermaid-Dokumentation](https://mermaid-js.github.io/).

**Beispiel:**

```md
{{</* mermaid */>}}
graph LR;
A[Zitronen]-->B[Limonade];
B-->C[Gewinn]
{{</* /mermaid */>}}
```

{{< mermaid >}}
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
{{< /mermaid >}}

Ein `mermaid`-Codeblock bewirkt dasselbe und wird auch auf GitHub dargestellt:

````md
```mermaid
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
```
````

Weitere Mermaid-Beispiele finden Sie auf der Seite [Diagramme und Flussdiagramme-Beispiele]({{< ref "diagrams-flowcharts" >}}).
