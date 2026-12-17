---
title: "Blowfish 3.13: navegación más accesible y una búsqueda más ordenada"
description: "Blowfish 3.13 anuncia las pestañas nuevas en los enlaces del propio tema, corrige el foco del teclado en el menú móvil, ordena la búsqueda y añade una opción para quitar el título del sitio de los títulos de página."
date: 2026-12-17
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.13 ya está disponible. Continúa el trabajo de accesibilidad de la versión 3.12, corrige varios errores en la búsqueda, los shortcodes y las redirecciones de idioma, añade una opción nueva y no tiene cambios incompatibles.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.13.0" target="_blank" >}}
Notas de la versión en GitHub
{{< /button >}}

## Los enlaces del propio tema anuncian la pestaña nueva

Blowfish 3.12 empezó a avisar a quienes usan lectores de pantalla cuando un enlace en Markdown se abre en una pestaña nueva. Los enlaces del propio tema no lo hacían: los iconos sociales, los botones para compartir, las entradas externas del menú, las tarjetas de repositorio, los créditos del pie de página y los avatares de colaboradores y patrocinadores abrían una pestaña nueva sin decirlo.

A partir de la versión 3.13, todos llevan la misma nota traducida "(se abre en una pestaña nueva)". En los enlaces con texto visible, la nota es invisible y solo la leen los lectores de pantalla. En los enlaces que solo tienen un icono, forma parte de la etiqueta, así que también aparece en la descripción emergente, por ejemplo "Github (se abre en una pestaña nueva)". Los enlaces de correo electrónico no cambian, porque no abren una pestaña.

Gracias a [Timdebruijn](https://github.com/Timdebruijn) por este trabajo.

## Foco del teclado en el menú móvil

El menú móvil es un cuadro de diálogo, pero el foco del teclado nunca lo seguía. Ahora, al abrir el menú el foco pasa a su botón de cierre, y al cerrarlo vuelve al botón que lo abrió, para que quienes usan el teclado o un lector de pantalla no pierdan su lugar en la página.

## Una búsqueda más ordenada

Se han corregido dos errores de la búsqueda:

- Abrir la búsqueda con `/` o `Ctrl K`, o borrar la consulta, ya no lista todas las páginas del sitio. Un campo de búsqueda vacío no muestra resultados.
- Pulsar `Enter` sin resultados ya no recarga la página.

## Correcciones en los shortcodes

- **Formato dentro de los pasos:** el texto dentro del shortcode `steps` vuelve a admitir negrita, enlaces, listas y código en línea.
- **Enlaces a la misma página:** un enlace como `[ver más abajo](#section)` dentro de `alert`, `lead`, `step`, `stat`, `feature`, `keyword`, `accordionItem` o `timelineItem` apunta ahora a la página actual. Antes apuntaba a la página de inicio.

Gracias a [drupol](https://github.com/drupol) por la corrección de `steps` y a [comnam90](https://github.com/comnam90) por informar del error de los enlaces.

## Títulos de página sin el nombre del sitio

De forma predeterminada, el título de cada página en el navegador termina con el título del sitio, como en "Installation · Blowfish". Una opción nueva elimina ese sufijo:

```toml
[seo]
  disableTitleSuffix = true
```

Se aplica al `<title>` del HTML y a la etiqueta `<meta name="title">` de todas las páginas excepto la de inicio. Combínala con el parámetro `seoTitle` del front matter para controlar por completo los títulos de página.

## Las redirecciones de idioma respetan los enlaces directos

Con `languageRedirect.enabled`, quien seguía un enlace a la página de inicio de otro idioma, como `/es/`, era enviado de vuelta a la página de inicio del idioma de su navegador. La redirección por idioma del navegador ahora solo se ejecuta desde la página de inicio del idioma predeterminado, de modo que los enlaces directos y los buscadores llegan a donde se les indicó. Un idioma elegido manualmente se sigue recordando en todo el sitio.

Gracias a [acpuchades](https://github.com/acpuchades) por esta corrección y por la siguiente.

## Los eventos de Umami se cargan en orden

El rastreador de Umami ahora se carga con `defer`, como en el código del propio Umami. Los eventos personalizados que se envían cuando la página termina de cargar ya no se pierden porque el rastreador aún no estuviera listo.

## Bibliotecas actualizadas

Se han actualizado las bibliotecas incluidas en el tema:

- Mermaid 12.4.1
- Chart.js 4.6.3

El rango de versiones de Hugo compatible es ahora de 0.169.0 a 0.172.3. Han desaparecido los dos avisos de obsolescencia que Hugo 0.169 y posteriores mostraban para el `head.html` del tema.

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

Tres personas hicieron su primera contribución en esta versión: [acpuchades](https://github.com/acpuchades), [aeciopires](https://github.com/aeciopires), [ChetanThapliyal](https://github.com/ChetanThapliyal). Gracias, y gracias a todas las personas que informaron de problemas y revisaron cambios.
