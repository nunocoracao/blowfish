---
title: "Shortcodes: Texto y avisos"
weight: 62
draft: false
description: "Avisos, insignias, iconos, notas al margen y otros estilos de texto."
featureimage: "images/v3/shortcodes-text.jpg"
slug: "shortcodes-text"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentación"]
---

## Admonition

Las admonitions te permiten insertar llamativos cuadros de aviso en tu contenido.

Las admonitions sirven un propósito similar al shortcode alert pero se implementan mediante hooks de renderizado de Hugo. La diferencia clave es la sintaxis: las admonitions usan sintaxis Markdown, haciéndolas más portables entre diferentes plataformas, mientras que los shortcodes son específicos de Hugo. La sintaxis se parece a las alertas de GitHub:

```md
> [!TIP]
> Una admonition de tipo Tip.

> [!TIP]+ Título personalizado + icono personalizado
> Una admonition plegable con título personalizado.
{icon="twitter"}
```

> [!TIP]
> Una admonition de tipo Tip.

> [!TIP]+ Título personalizado + icono personalizado
> Una admonition plegable con título personalizado.
{icon="twitter"}

El signo de alerta (`+` o `-`) es opcional para controlar si la admonition está plegada o no. Ten en cuenta que el signo de alerta solo es compatible con Obsidian.

> [!INFO]- Tipos soportados
> Los tipos válidos de admonition incluyen [tipos de alerta de GitHub](https://github.blog/changelog/2023-12-14-new-markdown-extension-alerts-provide-distinctive-styling-for-significant-content/) y [tipos de callout de Obsidian](https://help.obsidian.md/callouts). Los tipos no distinguen entre mayúsculas y minúsculas.
>
> **Tipos de GitHub:** `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`  
> **Tipos de Obsidian:** `note`, `abstract`, `info`, `todo`, `tip`, `success`, `question`, `warning`, `failure`, `danger`, `bug`, `example`, `quote`

> [!INFO]- Personalizar admonitions
> Consulta la [guía de personalización de admonitions](https://github.com/nunocoracao/blowfish/blob/main/layouts/_default/_markup/render-blockquote.html).

## Alert

`alert` muestra su contenido como una caja de mensaje estilizada dentro de tu artículo. Es útil para llamar la atención sobre información importante que no quieres que el lector se pierda.

<!-- prettier-ignore-start -->
| Parámetro | Descripción |
| --- | --- |
| `icon` | **Opcional.** El icono a mostrar en el lado izquierdo.<br>**Por defecto:** `triangle-exclamation` (Consulta el [shortcode icon](#icon) para más detalles sobre el uso de iconos.) |
| `iconColor` | **Opcional.** El color del icono en estilo CSS básico.<br>Puede ser valores hexadecimales (`#FFFFFF`) o nombres de colores (`white`)<br>Por defecto se elige según el tema de color actual. |
| `cardColor` | **Opcional.** El color del fondo de la tarjeta en estilo CSS básico.<br>Puede ser valores hexadecimales (`#FFFFFF`) o nombres de colores (`white`)<br>Por defecto se elige según el tema de color actual. |
| `textColor` | **Opcional.** El color del texto en estilo CSS básico.<br>Puede ser valores hexadecimales (`#FFFFFF`) o nombres de colores (`white`)<br>Por defecto se elige según el tema de color actual. |
<!-- prettier-ignore-end -->

La entrada está escrita en Markdown, así que puedes formatearla como desees.

**Ejemplo 1:** Sin parámetros

```md
{{</* alert */>}}
**¡Advertencia!** ¡Esta acción es destructiva!
{{</* /alert */>}}
```

{{< alert >}}
**¡Advertencia!** ¡Esta acción es destructiva!
{{< /alert >}}

**Ejemplo 2:** Parámetro sin nombre

```md
{{</* alert "twitter" */>}}
No olvides [seguirme](https://twitter.com/nunocoracao) en Twitter.
{{</* /alert */>}}
```

{{< alert "twitter" >}}
No olvides [seguirme](https://twitter.com/nunocoracao) en Twitter.
{{< /alert >}}

**Ejemplo 3:** Parámetros con nombre

```md
{{</* alert icon="fire" cardColor="#e63946" iconColor="#1d3557" textColor="#f1faee" */>}}
¡Esto es un error!
{{</* /alert */>}}
```

{{< alert icon="fire" cardColor="#e63946" iconColor="#1d3557" textColor="#f1faee" >}}
¡Esto es un error!
{{< /alert >}}

## Badge

`badge` muestra un componente de insignia estilizado que es útil para mostrar metadatos.

**Ejemplo:**

```md
{{</* badge */>}}
¡Nuevo artículo!
{{</* /badge */>}}
```

{{< badge >}}
¡Nuevo artículo!
{{< /badge >}}

## Email

Crea un enlace mailto ofuscado:

```md
{{</* email email="mailto:hello@test.com" text="text" subject="Reply to awesome article" */>}}
```

{{< email email="mailto:hello@test.com" text="text" subject="Reply to awesome article" >}}

## Icon

`icon` muestra un icono SVG y toma el nombre del icono como único parámetro. El icono se escala para coincidir con el tamaño del texto actual.

**Ejemplo:**

```md
{{</* icon "github" */>}}
```

**Salida:** {{< icon "github" >}}

Los iconos se rellenan usando pipelines de Hugo, lo que los hace muy flexibles. Blowfish incluye varios iconos integrados para redes sociales, enlaces y otros propósitos. Consulta la página de [ejemplos de iconos]({{< ref "samples/icons" >}}) para una lista completa de los iconos soportados.

Se pueden añadir iconos personalizados proporcionando tus propios assets de iconos en el directorio `assets/icons/` de tu proyecto. El icono puede luego referenciarse en el shortcode usando el nombre del archivo SVG sin la extensión `.svg`.

Los iconos también pueden usarse en partials llamando al [partial icon]({{< ref "partials#icon" >}}).

## Keyword

El componente `keyword` puede usarse para resaltar visualmente ciertas palabras o frases importantes, por ejemplo, habilidades profesionales, etc. El shortcode `keywordList` puede usarse para agrupar múltiples elementos `keyword`. Cada elemento puede tener las siguientes propiedades.

<!-- prettier-ignore-start -->
| Parámetro | Descripción                             |
| --------- | --------------------------------------- |
| `icon`    | Icono opcional a usar en el keyword |
<!-- prettier-ignore-end -->

La entrada está escrita en Markdown, así que puedes formatearla como desees.

**Ejemplo 1:**

```md
{{</* keyword */>}} *Super* habilidad {{</* /keyword */>}}
```

{{< keyword >}} _Super_ habilidad {{< /keyword >}}

**Ejemplo 2:**

```md
{{</* keywordList */>}}
{{</* keyword icon="github" */>}} Lorem ipsum dolor. {{</* /keyword */>}}
{{</* keyword icon="code" */>}} Habilidad **importante** {{</* /keyword */>}}
{{</* /keywordList */>}}

{{</* keyword */>}} Habilidad *independiente* {{</* /keyword */>}}
```

{{< keywordList >}}
{{< keyword icon="github" >}} Lorem ipsum dolor {{< /keyword >}}
{{< keyword icon="code" >}} Habilidad **importante** {{< /keyword >}}
{{< /keywordList >}}
{{< keyword >}} Habilidad _independiente_ {{< /keyword >}}

## Lead

`lead` se usa para dar énfasis al inicio de un artículo. Puede usarse para estilizar una introducción o para destacar una información importante. Simplemente envuelve cualquier contenido Markdown en el shortcode `lead`.

**Ejemplo:**

```md
{{</* lead */>}}
Cuando la vida te da limones, haz limonada.
{{</* /lead */>}}
```

{{< lead >}}
Cuando la vida te da limones, haz limonada.
{{< /lead >}}

## LTR/RTL

`ltr` y `rtl` te permiten mezclar tus contenidos. Muchos usuarios de idiomas RTL quieren incluir partes del contenido en LTR. Usando este shortcode podrás hacerlo, y al aprovechar `%` como el delimitador más externo en el shortcode [Hugo shortcodes](https://gohugo.io/content-management/shortcodes/#shortcodes-with-markdown), cualquier markdown dentro se renderizará normalmente.

**Ejemplo:**

```md
- Esta es una lista markdown.
- Por defecto dirección LTR
{{%/* rtl */%}}
- هذه القائمة باللغة العربية
- من اليمين الى اليسار
{{%/* /rtl */%}}
```

- Esta es una lista markdown.
- Por defecto dirección LTR
{{% rtl %}}
- هذه القائمة باللغة العربية
- من اليمين الى اليسار
{{% /rtl %}}

## Sidenote

`sidenote` coloca una nota detrás de un pequeño botón en el texto. Se abre y se cierra sin JavaScript, funciona con el teclado y se imprime entre paréntesis.

<!-- prettier-ignore-start -->
| Parámetro | Descripción |
| --- | --- |
| `label` | Texto del botón, `+` por defecto |
<!-- prettier-ignore-end -->

**Ejemplo:**

```md
La receta es más antigua de lo que parece{{</* sidenote */>}}Apareció por primera vez en un libro de cocina de *1747*.{{</* /sidenote */>}} y sigue funcionando.
```

La receta es más antigua de lo que parece{{< sidenote >}}Apareció por primera vez en un libro de cocina de *1747*.{{< /sidenote >}} y sigue funcionando.

## Swatches

`swatches` muestra un conjunto de hasta tres colores diferentes para mostrar elementos de color como una paleta de colores. Este shortcode toma los códigos `HEX` de cada color y crea los elementos visuales para cada uno.

**Ejemplo**

```md
{{</* swatches "#64748b" "#3b82f6" "#06b6d4" */>}}
```

**Salida**
{{< swatches "#64748b" "#3b82f6" "#06b6d4" >}}

## TypeIt

[TypeIt](https://www.typeitjs.com) es la herramienta JavaScript más versátil para crear efectos de máquina de escribir en el planeta. Con una configuración sencilla, te permite escribir cadenas simples o múltiples que hacen saltos de línea, se borran y reemplazan entre sí, e incluso puede manejar cadenas que contienen HTML complejo.

Blowfish implementa un subconjunto de las características de TypeIt usando un `shortcode`. Escribe tu texto dentro del shortcode `typeit` y usa los siguientes parámetros para configurar el comportamiento deseado.

<!-- prettier-ignore-start -->
| Parámetro | Descripción |
| --- | --- |
| `tag` | [String] Etiqueta `html` que se usará para renderizar las cadenas. |
| `classList` | [String] Lista de clases `css` a aplicar al elemento `html`. |
| `initialString` | [String] Cadena inicial que aparecerá escrita y será reemplazada. |
| `speed` | [number] Velocidad de escritura, medida en milisegundos entre cada paso. |
| `lifeLike` | [boolean] Hace que el ritmo de escritura sea irregular, como si una persona real lo hiciera. |
| `startDelay` | [number] La cantidad de tiempo antes de que el plugin comience a escribir después de ser inicializado. |
| `breakLines` | [boolean] Si múltiples cadenas se imprimen una encima de otra (true), o si se borran y reemplazan entre sí (false). |
| `waitUntilVisible` | [boolean] Determina si la instancia comenzará cuando se cargue o solo cuando el elemento objetivo sea visible en el viewport. Por defecto `true` |
| `loop` | [boolean] Si tus cadenas se repetirán continuamente después de completarse |

<!-- prettier-ignore-end -->

**Ejemplo 1:**

```md
{{</* typeit */>}}
Lorem ipsum dolor sit amet
{{</* /typeit */>}}
```

{{< typeit >}}
Lorem ipsum dolor sit amet
{{< /typeit >}}

**Ejemplo 2:**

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

**Ejemplo 3:**

```md
{{</* typeit
  tag=h3
  speed=50
  breakLines=false
  loop=true
*/>}}
"Francamente, querida, me importa un bledo." Lo que el viento se llevó (1939)
"Le haré una oferta que no podrá rechazar." El Padrino (1972)
"Toto, tengo la sensación de que ya no estamos en Kansas." El Mago de Oz (1939)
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
