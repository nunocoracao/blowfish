---
title: "Blowfish 3.12: enlaces externos accesibles y un llms.txt más completo"
description: "Blowfish 3.12 avisa a los usuarios de lectores de pantalla cuando un enlace se abre en una pestaña nueva, añade descripciones de página a llms.txt y actualiza las bibliotecas incluidas."
date: 2026-12-04
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.12 ya está disponible. Es una versión pequeña: una mejora de accesibilidad, un `llms.txt` más útil, bibliotecas incluidas actualizadas y ningún cambio incompatible.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.12.0" target="_blank" >}}
Notas de la versión en GitHub
{{< /button >}}

## Los enlaces externos anuncian la pestaña nueva

Por defecto, Blowfish abre los enlaces externos de Markdown en una pestaña nueva. Hasta ahora, nada avisaba de ello a los usuarios de lectores de pantalla, que podían acabar en una pestaña nueva donde el botón Atrás ya no funciona.

Desde la versión 3.12, esos enlaces incluyen la nota traducida «(se abre en una pestaña nueva)», que los lectores de pantalla anuncian tras el texto del enlace. La nota es invisible en la página y no aparece en el índice de búsqueda, el feed RSS ni los resúmenes. Está disponible en los 36 idiomas que admite el tema.

La nota depende de la opción existente `article.externalLinkForceNewTab`. Si la desactivas, desaparecen tanto la pestaña nueva como la nota:

```toml
[article]
  externalLinkForceNewTab = false
```

Gracias a [Timdebruijn](https://github.com/Timdebruijn) por esta contribución.

## Descripciones de página en llms.txt

Si tu sitio publica un `llms.txt`, cada entrada termina ahora con una nota breve tomada de la `description` de la página o, si no la tiene, de su resumen:

```text
- [Instalación](https://example.com/docs/installation/): Cómo instalar el tema Blowfish.
```

Las páginas que no tienen ninguna de las dos se listan como antes. Para obtener el mejor resultado, añade a tus páginas una `description` concisa. Gracias a [PierreMesure](https://github.com/PierreMesure).

## Bibliotecas actualizadas

Se han actualizado las bibliotecas incluidas con el tema:

- Mermaid 12.4.0
- Chart.js 4.6.2
- lite-youtube-embed 0.4.0 (esta versión cambia cómo se inicia la reproducción en Safari para iPhone y iPad)

El rango de versiones de Hugo admitido es ahora de 0.168.0 a 0.171.0.

## Un blog para este sitio

La sección de Guías de este sitio es ahora el blog que estás leyendo, y los enlaces antiguos a `/guides/` redirigen aquí. Los artículos de la comunidad son bienvenidos: [descubre cómo escribir uno]({{< ref "blog/template" >}}).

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

Cuatro personas han hecho su primera contribución en esta versión: [mario-ebenhofer](https://github.com/mario-ebenhofer), [steve-legere](https://github.com/steve-legere), [sebastianolmos](https://github.com/sebastianolmos), [Timdebruijn](https://github.com/Timdebruijn). Gracias a ellas y a todos los que han informado de problemas y revisado cambios.
