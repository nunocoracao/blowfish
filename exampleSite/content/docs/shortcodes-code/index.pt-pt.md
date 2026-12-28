---
title: "Shortcodes: Código, gráficos e fórmulas"
weight: 65
draft: false
description: "Diagramas, gráficos, fórmulas e código importado."
featureimage: "images/v3/shortcodes-code.jpg"
slug: "shortcodes-code"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentação"]
---

## Chart

`chart` utiliza a biblioteca Chart.js para incorporar gráficos em artigos utilizando dados estruturados simples. Suporta vários [estilos de gráficos diferentes](https://www.chartjs.org/docs/latest/samples/) e tudo pode ser configurado a partir do shortcode. Basta fornecer os parâmetros do gráfico entre as tags do shortcode e o Chart.js fará o resto.

Consulte a [documentação oficial do Chart.js](https://www.chartjs.org/docs/latest/general/) para detalhes sobre sintaxe e tipos de gráficos suportados.

**Exemplo:**

```js
{{</* chart */>}}
type: 'bar',
data: {
  labels: ['Tomate', 'Mirtilo', 'Banana', 'Limão', 'Laranja'],
  datasets: [{
    label: '# de votos',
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

Pode ver exemplos adicionais do Chart.js na página de [exemplos de gráficos]({{< ref "charts" >}}).

## Code Importer

Este shortcode permite importar código de fontes externas facilmente sem copiar e colar.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição                                             |
| --------- | ------------------------------------------------------- |
| `url`     | **Obrigatório** URL para um ficheiro de código alojado externamente.     |
| `type`    | Tipo de código utilizado para destaque de sintaxe.                 |
| `startLine` | **Opcional** O número da linha para começar a importação.    |
| `endLine` | **Opcional** O número da linha para terminar a importação.        |

<!-- prettier-ignore-end -->

**Exemplo:**

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" */>}}

```

{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" >}}

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18" */>}}

```

{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18">}}

## Gist

O shortcode `gist` permite-lhe incorporar um GitHub Gist diretamente no seu conteúdo especificando o utilizador do Gist, ID e opcionalmente um ficheiro específico.

| Parâmetro      | Descrição                                                        |
| -------------- | ------------------------------------------------------------------ |
| `[0]`          | [String] Nome de utilizador do GitHub                                           |
| `[1]`          | [String] ID do Gist                                                   |
| `[2]` (opcional)| [String] Nome do ficheiro dentro do Gist para incorporar (opcional)             |

**Exemplo 1: Incorporar Gist inteiro**

```md
{{</* gist "octocat" "6cad326836d38bd3a7ae" */>}}
````

{{< gist "octocat" "6cad326836d38bd3a7ae" >}}

**Exemplo 2: Incorporar ficheiro específico do Gist**

```md
{{</* gist "rauchg" "2052694" "README.md" */>}}
```

{{< gist "rauchg" "2052694" "README.md" >}}

## KaTeX

O shortcode `katex` pode ser utilizado para adicionar expressões matemáticas ao conteúdo de artigos utilizando o pacote KaTeX. Consulte a referência online de [funções TeX suportadas](https://katex.org/docs/supported.html) para a sintaxe disponível.

Para incluir expressões matemáticas num artigo, basta colocar o shortcode em qualquer lugar do conteúdo. Só precisa de ser incluído uma vez por artigo e o KaTeX renderizará automaticamente qualquer markup nessa página. Tanto a notação inline como em bloco são suportadas.

A notação inline pode ser gerada envolvendo a expressão com os delimitadores `\(` e `\)`. Alternativamente, a notação em bloco pode ser gerada utilizando delimitadores `$$`.

**Exemplo:**

```md
{{</* katex */>}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)
```

{{< katex >}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)

Para escrever fórmulas em linha como `$x_i$`, defina `enableSingleDollar = true` na secção `[katex]` de `config/_default/params.toml`. Em `config/_default/markup.toml`, acrescente `['$', '$']` à lista `inline` de `[goldmark.extensions.passthrough.delimiters]`. Mantenha os delimitadores existentes e verifique se o passthrough está ativo. A opção está desativada por predefinição porque dois preços em dólares na mesma frase podem ser interpretados como uma fórmula.

Consulte a página de [exemplos de notação matemática]({{< ref "mathematical-notation" >}}) para mais exemplos.

## Markdown Importer

Este shortcode permite-lhe importar ficheiros markdown de fontes externas. Isto é útil para incluir conteúdo de outros repositórios ou sites sem ter de copiar e colar o conteúdo.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição                                             |
| --------- | ------------------------------------------------------- |
| `url`     | **Obrigatório** URL para um ficheiro markdown alojado externamente. |

<!-- prettier-ignore-end -->

**Exemplo:**

```md
{{</* mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" */>}}

```

{{< mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" >}}

## Mermaid

`mermaid` permite-lhe desenhar diagramas e visualizações detalhadas utilizando texto. Utiliza o Mermaid por baixo e suporta uma ampla variedade de diagramas, gráficos e outros formatos de saída.

Basta escrever a sua sintaxe Mermaid dentro do shortcode `mermaid` e deixar o plugin fazer o resto.

Consulte a [documentação oficial do Mermaid](https://mermaid-js.github.io/) para detalhes sobre sintaxe e tipos de diagramas suportados.

**Exemplo:**

```md
{{</* mermaid */>}}
graph LR;
A[Limões]-->B[Limonada];
B-->C[Lucro]
{{</* /mermaid */>}}
```

{{< mermaid >}}
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
{{< /mermaid >}}

Um bloco de código `mermaid` faz o mesmo e também é apresentado no GitHub:

````md
```mermaid
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
```
````

Pode ver exemplos adicionais do Mermaid na página de [exemplos de diagramas e fluxogramas]({{< ref "diagrams-flowcharts" >}}).
