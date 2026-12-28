---
title: "Shortcodes: Codice, grafici e formule"
weight: 65
draft: false
description: "Diagrammi, grafici, formule e codice importato."
featureimage: "images/v3/shortcodes-code.jpg"
slug: "shortcodes-code"
tags: ["shortcodes", "mermaid", "icon", "lead", "docs"]
---

## Chart

`chart` usa la libreria Chart.js per incorporare grafici negli articoli a partire da semplici dati strutturati. Supporta diversi [stili di grafico](https://www.chartjs.org/docs/latest/samples/) e tutto può essere configurato dall'interno dello shortcode. Basta inserire i parametri del grafico tra i tag dello shortcode e Chart.js farà il resto.

Consulta la [documentazione ufficiale di Chart.js](https://www.chartjs.org/docs/latest/general/) per i dettagli sulla sintassi e sui tipi di grafico supportati.

**Esempio:**

```js
{{</* chart */>}}
type: 'bar',
data: {
  labels: ['Pomodoro', 'Mirtillo', 'Banana', 'Lime', 'Arancia'],
  datasets: [{
    label: 'Numero di voti',
    data: [12, 19, 3, 5, 3],
  }]
}
{{</* /chart */>}}
```

<!-- prettier-ignore-start -->
{{< chart >}}
type: 'bar',
data: {
  labels: ['Pomodoro', 'Mirtillo', 'Banana', 'Lime', 'Arancia'],
  datasets: [{
    label: 'Numero di voti',
    data: [12, 19, 3, 5, 3],
  }]
}
{{< /chart >}}
<!-- prettier-ignore-end -->

Puoi vedere altri esempi di Chart.js nella pagina degli [esempi di grafici]({{< ref "charts" >}}).

## Code Importer

Questo shortcode serve a importare facilmente codice da fonti esterne senza copia e incolla.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `url` | **Obbligatorio.** URL di un file di codice ospitato esternamente. |
| `type` | Tipo di codice usato per l'evidenziazione della sintassi. |
| `startLine` | **Opzionale.** Il numero di riga da cui iniziare l'importazione. |
| `endLine` | **Opzionale.** Il numero di riga a cui terminare l'importazione. |

<!-- prettier-ignore-end -->

**Esempio:**

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" */>}}

```

{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" >}}

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18" */>}}

```

{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18">}}

## Gist

Lo shortcode `gist` permette di incorporare un Gist di GitHub direttamente nei contenuti indicando l'utente, l'ID del Gist e, facoltativamente, un file specifico.

| Parametro | Descrizione |
| --- | --- |
| `[0]` | [String] Nome utente GitHub |
| `[1]` | [String] ID del Gist |
| `[2]` (opzionale) | [String] Nome del file nel Gist da incorporare (opzionale) |

**Esempio 1: incorporare un intero Gist**

```md
{{</* gist "octocat" "6cad326836d38bd3a7ae" */>}}
````

{{< gist "octocat" "6cad326836d38bd3a7ae" >}}

**Esempio 2: incorporare un file specifico di un Gist**

```md
{{</* gist "rauchg" "2052694" "README.md" */>}}
```

{{< gist "rauchg" "2052694" "README.md" >}}

## KaTeX

Lo shortcode `katex` permette di aggiungere espressioni matematiche agli articoli usando il pacchetto KaTeX. Consulta il riferimento online delle [funzioni TeX supportate](https://katex.org/docs/supported.html) per la sintassi disponibile.

Per includere espressioni matematiche in un articolo, inserisci lo shortcode in un punto qualsiasi del contenuto. Basta includerlo una volta per articolo e KaTeX renderizzerà automaticamente tutto il markup presente nella pagina. Sono supportate sia la notazione in linea sia quella a blocchi.

La notazione in linea si ottiene racchiudendo l'espressione tra i delimitatori `\(` e `\)`. In alternativa, la notazione a blocchi si ottiene con i delimitatori `$$`.

**Esempio:**

```md
{{</* katex */>}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)
```

{{< katex >}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)

Per scrivere formule in linea come `$x_i$`, imposta `enableSingleDollar = true` nella sezione `[katex]` di `config/_default/params.toml`. In `config/_default/markup.toml`, aggiungi `['$', '$']` all’elenco `inline` della sezione `[goldmark.extensions.passthrough.delimiters]`. Mantieni i delimitatori esistenti e verifica che passthrough sia attivo. L’opzione è disattivata per impostazione predefinita perché due prezzi in dollari nella stessa frase possono essere interpretati come una formula.

Consulta la pagina degli [esempi di notazione matematica]({{< ref "mathematical-notation" >}}) per altri esempi.

## Markdown Importer

Questo shortcode permette di importare file Markdown da fonti esterne. È utile per includere contenuti di altri repository o siti web senza doverli copiare e incollare.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `url` | **Obbligatorio.** URL di un file Markdown ospitato esternamente. |

<!-- prettier-ignore-end -->

**Esempio:**

```md
{{</* mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" */>}}

```

{{< mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" >}}

## Mermaid

`mermaid` permette di disegnare diagrammi e visualizzazioni dettagliate usando del testo. Si basa su Mermaid e supporta una grande varietà di diagrammi, grafici e altri formati di output.

Scrivi la sintassi Mermaid all'interno dello shortcode `mermaid` e lascia che il plugin faccia il resto.

Consulta la [documentazione ufficiale di Mermaid](https://mermaid-js.github.io/) per i dettagli sulla sintassi e sui tipi di diagramma supportati.

**Esempio:**

```md
{{</* mermaid */>}}
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
{{</* /mermaid */>}}
```

{{< mermaid >}}
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
{{< /mermaid >}}

Un blocco di codice `mermaid` fa lo stesso e viene mostrato anche su GitHub:

````md
```mermaid
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
```
````

Puoi vedere altri esempi di Mermaid nella pagina degli [esempi di diagrammi e diagrammi di flusso]({{< ref "diagrams-flowcharts" >}}).
