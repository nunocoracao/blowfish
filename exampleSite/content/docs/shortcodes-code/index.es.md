---
title: "Shortcodes: Código, gráficos y fórmulas"
weight: 65
draft: false
description: "Diagramas, gráficos, fórmulas y código importado."
featureimage: "images/v3/shortcodes-code.jpg"
slug: "shortcodes-code"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentación"]
---

## Chart

`chart` usa la biblioteca Chart.js para incrustar gráficos en artículos usando datos estructurados simples. Soporta varios [estilos de gráficos diferentes](https://www.chartjs.org/docs/latest/samples/) y todo se puede configurar desde el shortcode. Simplemente proporciona los parámetros del gráfico entre las etiquetas del shortcode y Chart.js hará el resto.

Consulta la [documentación oficial de Chart.js](https://www.chartjs.org/docs/latest/general/) para detalles sobre la sintaxis y tipos de gráficos soportados.

**Ejemplo:**

```js
{{</* chart */>}}
type: 'bar',
data: {
  labels: ['Tomate', 'Arándano', 'Plátano', 'Lima', 'Naranja'],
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

Puedes ver ejemplos adicionales de Chart.js en la página de [ejemplos de gráficos]({{< ref "charts" >}}).

## Code Importer

Este shortcode permite importar código de fuentes externas fácilmente sin copiar y pegar.

<!-- prettier-ignore-start -->
| Parámetro | Descripción                                             |
| --------- | ------------------------------------------------------- |
| `url`     | **Requerido** URL a un archivo de código alojado externamente.     |
| `type`    | Tipo de código usado para el resaltado de sintaxis.                 |
| `startLine` | **Opcional** El número de línea desde el que comenzar la importación.    |
| `endLine` | **Opcional** El número de línea en el que terminar la importación.        |

<!-- prettier-ignore-end -->

**Ejemplo:**

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" */>}}

```

{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" >}}

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18" */>}}

```

{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18">}}

## Gist

El shortcode `gist` te permite incrustar un GitHub Gist directamente en tu contenido especificando el usuario del Gist, el ID y opcionalmente un archivo específico.

| Parámetro      | Descripción                                                        |
| -------------- | ------------------------------------------------------------------ |
| `[0]`          | [String] Nombre de usuario de GitHub                                           |
| `[1]`          | [String] ID del Gist                                                   |
| `[2]` (opcional)| [String] Nombre de archivo dentro del Gist a incrustar (opcional)             |

**Ejemplo 1: Incrustar Gist completo**

```md
{{</* gist "octocat" "6cad326836d38bd3a7ae" */>}}
````

{{< gist "octocat" "6cad326836d38bd3a7ae" >}}

**Ejemplo 2: Incrustar archivo específico del Gist**

```md
{{</* gist "rauchg" "2052694" "README.md" */>}}
```

{{< gist "rauchg" "2052694" "README.md" >}}

## KaTeX

El shortcode `katex` puede usarse para añadir expresiones matemáticas al contenido de artículos usando el paquete KaTeX. Consulta la referencia en línea de [funciones TeX soportadas](https://katex.org/docs/supported.html) para la sintaxis disponible.

Para incluir expresiones matemáticas en un artículo, simplemente coloca el shortcode en cualquier lugar del contenido. Solo necesita incluirse una vez por artículo y KaTeX renderizará automáticamente cualquier markup en esa página. Se soportan tanto la notación en línea como la notación en bloque.

La notación en línea puede generarse envolviendo la expresión con los delimitadores `\(` y `\)`. Alternativamente, la notación en bloque puede generarse usando los delimitadores `$$`.

**Ejemplo:**

```md
{{</* katex */>}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)
```

{{< katex >}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)

Para escribir fórmulas en línea como `$x_i$`, configura `enableSingleDollar = true` en la sección `[katex]` de `config/_default/params.toml`. En `config/_default/markup.toml`, añade `['$', '$']` a la lista `inline` de `[goldmark.extensions.passthrough.delimiters]`. Conserva los delimitadores existentes y comprueba que passthrough esté activado. La opción está desactivada por defecto porque dos precios en dólares en una misma frase pueden interpretarse como una fórmula.

Consulta la página de [ejemplos de notación matemática]({{< ref "mathematical-notation" >}}) para más ejemplos.

## Markdown Importer

Este shortcode te permite importar archivos markdown de fuentes externas. Esto es útil para incluir contenido de otros repositorios o sitios web sin tener que copiar y pegar el contenido.

<!-- prettier-ignore-start -->
| Parámetro | Descripción                                             |
| --------- | ------------------------------------------------------- |
| `url`     | **Requerido** URL a un archivo markdown alojado externamente. |

<!-- prettier-ignore-end -->

**Ejemplo:**

```md
{{</* mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" */>}}

```

{{< mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" >}}

## Mermaid

`mermaid` te permite dibujar diagramas y visualizaciones detalladas usando texto. Usa Mermaid por debajo y soporta una amplia variedad de diagramas, gráficos y otros formatos de salida.

Simplemente escribe tu sintaxis Mermaid dentro del shortcode `mermaid` y deja que el plugin haga el resto.

Consulta la [documentación oficial de Mermaid](https://mermaid-js.github.io/) para detalles sobre la sintaxis y tipos de diagramas soportados.

**Ejemplo:**

```md
{{</* mermaid */>}}
graph LR;
A[Limones]-->B[Limonada];
B-->C[Ganancia]
{{</* /mermaid */>}}
```

{{< mermaid >}}
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
{{< /mermaid >}}

Un bloque de código `mermaid` hace lo mismo y también se muestra en GitHub:

````md
```mermaid
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
```
````

Puedes ver ejemplos adicionales de Mermaid en la página de [ejemplos de diagramas y diagramas de flujo]({{< ref "diagrams-flowcharts" >}}).
