---
title: "Blowfish 3.16: páginas más rápidas, nuevos diseños y una documentación para empezar"
description: "Blowfish 3.16 sirve imágenes WebP adaptables, ordena todos los diseños, añade una portada editorial, listas de revista, notas al margen y tarjetas de enlace, renueva la galería y el carrusel, y trae un inicio rápido de cinco minutos."
date: 2026-12-28T12:00:00Z
tags: ["blowfish", "hugo", "release", "performance"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.16 ya está disponible y es la mayor actualización desde la versión 3. Las páginas con imágenes grandes cargan mucho más rápido, todos los diseños se han ordenado, hay diseños y shortcodes nuevos, y la documentación empieza ahora con una guía de cinco minutos. No se ha eliminado ninguna opción ni plantilla.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.16.0" target="_blank" >}}
Notas de la versión en GitHub
{{< /button >}}

## Páginas más rápidas

Las imágenes eran lo que más frenaba a Blowfish. Las de cabecera, las tarjetas, los fondos, los avatares y las imágenes de tus artículos se convierten ahora a WebP y se ofrecen en varios tamaños, así que un móvil ya no descarga una imagen pensada para una pantalla de escritorio. Las páginas también les reservan espacio, para que el texto no salte mientras cargan.

No tienes que cambiar nada: Hugo crea las imágenes al compilar tu sitio. Estas son las puntuaciones de rendimiento móvil de Lighthouse y el tiempo hasta que se ve el elemento más grande (LCP):

| Página | Puntuación | LCP | Descarga |
| --- | --- | --- | --- |
| Documentación, portada | 75 → 98 | 12,9 s → 2,3 s | 2,2 MB → 190 KB |
| Documentación, Primeros pasos | 75 → 98 | 9,8 s → 2,3 s | 1,6 MB → 167 KB |
| Blog pequeño, portada | 100 → 100 | 1,7 s → 1,7 s | 1,4 MB → 472 KB |
| Blog pequeño, artículo | 99 → 100 | 1,8 s → 1,4 s | 115 KB → 71 KB |

La documentación usa imágenes PNG grandes, así que es la que más ha ganado. El blog pequeño ya era rápido, y su portada descarga ahora un tercio de los datos.

Cada valor es la mediana de tres ejecuciones de Lighthouse 13.2 en el mismo ordenador, con la analítica y Firebase bloqueados para ambas versiones. El blog pequeño tiene seis artículos, con fotos de hasta 24 megapíxeles. Tus puntuaciones dependen de tus imágenes, tu alojamiento y los scripts de terceros que añadas.

La primera compilación tarda más, porque Hugo tiene más imágenes que crear. Para conservar los formatos originales, establece `enableWebP = false` en `params.toml`.

## Todos los diseños, en orden

Las portadas, las listas y los artículos se habían ido separando con los años: distintos anchos, espacios y formas de imagen. Ahora siguen un mismo sistema. Tu sitio sigue siendo reconocible, pero los bordes se alinean, las tarjetas tienen las mismas proporciones y los artículos sin tabla de contenidos quedan centrados.

También puedes fijar el ancho del texto con `article.contentWidth` y elegir cómo se recortan las miniaturas y las imágenes de cabecera. La [guía de miniaturas]({{< ref "docs/thumbnails" >}}) explica cómo.

## Nuevos diseños para probar

- **Portada editorial:** una cabecera con tu logotipo, un título grande y una descripción breve, con tus artículos justo debajo. Establece `homepage.layout = "editorial"`.
- **Listas de revista:** un artículo principal grande seguido de una cuadrícula de tarjetas. Establece `magazineView = true` para la portada, las listas o los términos.
- **Secciones anidadas:** `list.includeSubsections = true` muestra los artículos de todas las carpetas de una sección, con los más recientes primero.
- **Páginas de etiquetas más completas:** `taxonomy.showArticles = true` muestra los últimos artículos de cada etiqueta.
- **Descripciones en las tarjetas:** `list.showDescription = true` muestra la descripción de un artículo en lugar de su resumen.

Los detalles están en la [documentación de los diseños de portada]({{< ref "docs/homepage-layout" >}}).

## Galería y carrusel, renovados

El carrusel sigue ahora tu dedo, funciona con las flechas del teclado y se detiene cuando alguien toma el control o prefiere menos movimiento. La galería puede mostrar toda una carpeta de imágenes en una línea, con sus pies de foto:

```md
{{</* gallery images="gallery/*" columns="3" /*/>}}
```

Las galerías y los carruseles que ya tienes siguen funcionando. Consulta los [shortcodes de imágenes y vídeo]({{< ref "docs/shortcodes-media" >}}).

## Notas al margen y tarjetas de enlace

El nuevo shortcode `sidenote` coloca una nota detrás de un pequeño botón{{< sidenote >}}Como esta. Funciona sin JavaScript.{{< /sidenote >}} en el texto. Al imprimir la página, la nota aparece entre paréntesis.

`linkCard` muestra otra página como tarjeta de vista previa. Su título, descripción e imagen se obtienen al compilar tu sitio, así que tus lectores no cargan nada del otro sitio:

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

## Diagramas en Markdown normal

Un bloque de código `mermaid` se muestra ahora como diagrama, igual que en GitHub. El shortcode `mermaid` sigue funcionando.

## Búsqueda para sitios grandes

Fuse.js sigue siendo la búsqueda predeterminada. Si tu sitio es grande, ahora puedes usar la búsqueda propia de Hugo en el mismo cuadro: carga su índice en partes pequeñas en lugar de todo de una vez. Necesita Hugo 0.173 o posterior y todavía es experimental en Hugo. La [documentación de configuración (en inglés)]({{< ref path="docs/configuration#theme-parameters" lang="en" >}}) explica cómo activarla.

## Analítica que espera el consentimiento

Con `requireConsent = true`, Blowfish retiene la analítica y Firebase hasta que el lector acepta. No incluye ningún aviso: conecta el que prefieras, como muestra la [documentación de partials]({{< ref "docs/partials#pedir-consentimiento" >}}).

## Documentación para empezar

- El [inicio rápido]({{< ref "docs/quick-start" >}}) te lleva de cero a un primer artículo en cinco minutos.
- Las [recetas (en inglés)]({{< ref path="docs/recipes" lang="en" >}}) son configuraciones completas para copiar: un blog, documentación, un portafolio, una página de fotos y más.
- La [guía para cambiar de tema (en inglés)]({{< ref path="docs/switching-themes" lang="en" >}}) te ayuda a pasar desde PaperMod, Congo o Stack.
- La página de shortcodes era muy larga y ahora son cinco. Los enlaces antiguos siguen funcionando.
- La [página de usuarios]({{< ref "users" >}}) se puede filtrar por tipo de sitio, y puedes añadir el tuyo con un formulario breve en lugar de un pull request.

## Correcciones menores

- Varios colores tienen mejor contraste, y los lectores de pantalla dicen ahora qué significan los iconos, las visitas y los «me gusta».
- Los menús y las cabeceras fijas ya no dejan ver la página a través de ellos.
- Los artículos relacionados muestran tres entradas si no fijas un límite.
- Los artículos sin fecha ya no muestran el 1 de enero del año 1.
- Las páginas con una imagen `feature.*` la usan en las vistas previas de enlaces.

## Qué revisar después de actualizar

- Los bloques de código `mermaid` que antes se veían como código son ahora diagramas.
- Si tienes CSS propio para anchos, espacios o tamaños de imagen, revisa tu portada, una lista y un artículo.

Blowfish necesita ahora Hugo 0.169.0 o posterior, y ya no avisa de versiones de Hugo más nuevas que el tema.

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

Muchas de estas funciones empezaron como ideas vuestras. Gracias a [chris-gillatt](https://github.com/chris-gillatt) (portada editorial y descripciones en las tarjetas), [stilicho2011](https://github.com/stilicho2011) (secciones anidadas), [ferstar](https://github.com/ferstar) (bloques de código Mermaid), [hyamanieu](https://github.com/hyamanieu) (notas al margen), [juanbretti](https://github.com/juanbretti) (tarjetas de enlace) y [GabrielClmcn](https://github.com/GabrielClmcn) (consentimiento), y a todas las personas que informaron de problemas.
