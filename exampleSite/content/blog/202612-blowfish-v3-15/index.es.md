---
title: "Blowfish 3.15: fórmulas con el signo de dólar, menús más claros y compilación en Windows de nuevo"
description: "Blowfish 3.15 añade fórmulas en línea opcionales con $...$, indica a los lectores de pantalla para qué sirve el menú de idiomas y en qué página estás, corrige la compilación en Windows y muestra las tarjetas de artículos en sitios dentro de una subcarpeta."
date: 2026-12-28
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.15 ya está disponible. Añade una forma opcional de escribir fórmulas en línea con un solo signo de dólar, hace los menús más claros para quienes usan lectores de pantalla o teclado, corrige un error de compilación en Windows y no tiene cambios incompatibles.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.15.0" target="_blank" >}}
Notas de la versión en GitHub
{{< /button >}}

## Fórmulas en línea con un solo signo de dólar

Muchas herramientas de Markdown escriben las fórmulas en línea como `$x_i$`. Hasta ahora Blowfish necesitaba `\(x_i\)`, así que había que reescribir las notas importadas. Una nueva opción acepta ambas formas en las páginas que usan el shortcode `katex`:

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

Está desactivada por defecto, porque dos precios en una misma frase, como `$5 y $10`, pueden confundirse con una fórmula. Los detalles están en la [documentación de shortcodes]({{< ref "docs/shortcodes" >}}).

Gracias a [twj-ink](https://github.com/twj-ink) por esta opción.

## Menús que dicen dónde estás

El menú de idiomas se anunciaba solo como "ES". Ahora los lectores de pantalla dicen "Idioma: ES" y si la lista está abierta, y `Escape` la cierra cuando el foco está dentro. La nueva etiqueta está traducida a los 36 idiomas del tema.

Los enlaces del menú principal, la subnavegación y el pie de página también indican a los lectores de pantalla en qué página o sección estás. Visualmente no cambia nada.

## La búsqueda devuelve el foco

Si abrías la búsqueda con `/` o `Ctrl`/`Cmd` + `K` sin que nada tuviera el foco, al cerrarla el siguiente `Tab` te llevaba al final de la página. Ahora el foco va al botón de búsqueda y la página no se desplaza.

Gracias a [Timdebruijn](https://github.com/Timdebruijn) por todo esto.

## Se puede volver a compilar en Windows

Desde la versión 3.14.0, los sitios no compilaban en Windows cuando Git había descargado el tema con finales de línea de Windows. Ya está corregido.

Gracias a [vsrupeshkumar](https://github.com/vsrupeshkumar) por la corrección.

## Tarjetas de artículos en sitios dentro de una subcarpeta

Si tu sitio está bajo una ruta, como `example.org/blog/`, el shortcode `article` no mostraba nada a menos que el enlace incluyera esa ruta. Ahora puedes omitirla, y los enlaces que la incluyen siguen funcionando.

Comprueba una cosa antes de actualizar un sitio así: dos artículos que se incrustan mutuamente dejan la compilación colgada. Ya ocurría en los sitios sin ruta, y ahora también puede ocurrir en el tuyo.

Gracias a [tiennm99](https://github.com/tiennm99) por la corrección.

## Correcciones menores

- La etiqueta del selector de modo claro u oscuro se mantiene en el idioma de la página en los sitios multilingües.
- El pie de página en bengalí vuelve a mostrar el nombre del tema.
- Una caída de Ansible Galaxy ya no hace fallar la compilación de los sitios con varias tarjetas `ansible` en una página.

El rango de Hugo compatible es ahora de 0.170.0 a 0.173.1.

## Cómo actualizar

Si instalaste Blowfish como módulo de Hugo:

```shell
hugo mod get -u
```

Si lo instalaste como submódulo de Git:

```shell
git submodule update --remote --merge
```

¿Vienes de Blowfish 2? Sigue primero la [guía de actualización]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Gracias

Gracias a [Timdebruijn](https://github.com/Timdebruijn), [twj-ink](https://github.com/twj-ink), [vsrupeshkumar](https://github.com/vsrupeshkumar), [tiennm99](https://github.com/tiennm99) y [ahugais](https://github.com/ahugais) por sus contribuciones a esta versión, y a todas las personas que informaron de problemas y revisaron cambios.
