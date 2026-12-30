---
title: "Blowfish 3.17: números legibles, navegación más sencilla y galerías que se quedan en su sitio"
description: "Blowfish 3.17 da formato a los números grandes según el idioma de la página, facilita el uso del encabezado y la ruta de navegación con lector de pantalla o teclado y corrige las galerías dentro de pestañas."
date: 2026-12-30
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.17 ya está disponible. Hace más legibles los números grandes, simplifica el encabezado y la ruta de navegación para quienes usan lectores de pantalla o teclado y corrige las galerías que tapaban el contenido de debajo. No se ha eliminado ninguna opción ni plantilla, pero revisa la nota sobre CSS personalizado más abajo.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.17.0" target="_blank" >}}
Notas de la versión en GitHub
{{< /button >}}

## Números que se pueden leer

La tarjeta de GitHub de un repositorio grande mostraba `1341123`. Ahora los números grandes llevan separadores de miles según el idioma de la página: `1,341,123` en inglés, `1.341.123` en alemán.

Esto se aplica a las tarjetas de repositorios y de Hugging Face, al número de palabras, a la cantidad de artículos por etiqueta y a las visitas y los "me gusta" de Firebase. Los botones de la página de inicio con número de estrellas ahora abrevian un millón de estrellas como `1M`. No hay que configurar nada.

## Un enlace en lugar de dos

El logotipo y el título del sitio en el encabezado eran dos enlaces a la misma página. Con el teclado había que pasar por ambos, y los lectores de pantalla leían el título dos veces. Ahora son un solo enlace, y el encabezado se ve igual que antes.

## Una ruta de navegación a la que se puede saltar

La ruta de navegación es ahora una zona de navegación con nombre, así que quienes usan lectores de pantalla pueden saltar directamente a ella y ya no oyen la `/` entre los enlaces. El nombre está traducido a los 36 idiomas del tema.

Gracias a [Timdebruijn](https://github.com/Timdebruijn) por ambas mejoras.

## Galerías en pestañas

En la versión 3.16, una galería dentro de una pestaña cerrada podía tapar el texto y los botones de debajo al abrir la pestaña. Ahora las galerías se organizan cuando se hacen visibles, y los tamaños de imagen definidos en tu propio CSS vuelven a funcionar.

Gracias a [0zunu](https://github.com/0zunu) por el aviso.

## Desenfoque de fondo en móviles

Con el desenfoque de fondo activado, una franja en la parte inferior de la pantalla quedaba nítida mientras se ocultaba la barra de direcciones del navegador. Ahora el desenfoque cubre toda la pantalla.

Gracias a [tiennm99](https://github.com/tiennm99) por la corrección.

## Si usas CSS personalizado

Puede que dos selectores necesiten un pequeño cambio:

- **Título del encabezado:** `.main-menu > a.truncate` pasa a ser `.main-menu > a .truncate`.
- **Ruta de navegación:** la lista está ahora dentro de un `<nav>`, así que `header > ol` pasa a ser `header > nav > ol`.

## Correcciones menores

- Las etiquetas "volver arriba" en francés e "ir al contenido" en chino simplificado ahora dicen lo correcto.
- El cuadro de búsqueda ya no tiene un atributo `ZgotmplZ` sobrante en el HTML.
- KaTeX se actualiza a 0.19.3 y Chart.js a 4.6.4.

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

Gracias a [Timdebruijn](https://github.com/Timdebruijn), [tiennm99](https://github.com/tiennm99) y [ahugais](https://github.com/ahugais) por sus contribuciones a esta versión, y a todas las personas que informaron de problemas y revisaron cambios.
