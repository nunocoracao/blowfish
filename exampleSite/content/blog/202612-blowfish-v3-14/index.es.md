---
title: "Blowfish 3.14: búsqueda y bloques de código para todos, botones de descarga e impresión desde el modo oscuro"
description: "Blowfish 3.14 anuncia los resultados de búsqueda a los lectores de pantalla, permite usar el botón de copiar código con el teclado, añade iconos y versiones a los botones, imprime en colores claros desde el modo oscuro y añade opciones para CSS en línea y Umami."
date: 2026-12-23
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.14 ya está disponible. Continúa el trabajo de accesibilidad en la búsqueda y los bloques de código, da al shortcode `button` iconos y la versión más reciente, corrige la impresión desde el modo oscuro, añade dos opciones opcionales y no tiene cambios incompatibles.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.14.0" target="_blank" >}}
Notas de la versión en GitHub
{{< /button >}}

## La búsqueda dice lo que ha encontrado

Los resultados de búsqueda aparecían sin que los lectores de pantalla dijeran nada, y una búsqueda sin coincidencias dejaba un panel vacío que parecía una búsqueda que aún no se había ejecutado.

Ahora, al dejar de escribir un momento, los lectores de pantalla anuncian cuántos resultados hay, por ejemplo "Resultados: 24". Si no hay coincidencias, "Sin resultados" también aparece en pantalla. Ambos mensajes están traducidos a los 36 idiomas del tema.

## El botón de copiar código funciona con el teclado

El botón de copiar de los bloques de código solo existía para quienes usan ratón: estaba oculto de una forma que también lo sacaba del orden de tabulación. Ahora se alcanza con `Tab`, aparece cuando recibe el foco, conserva el foco después de copiar en lugar de enviarte al principio de la página y anuncia "Copiado" a los lectores de pantalla. Con el ratón nada cambia.

Gracias a [Timdebruijn](https://github.com/Timdebruijn) por ambas mejoras.

## Botones de descarga con iconos y versión

El shortcode `button` tiene cuatro parámetros opcionales nuevos: `icon`, `iconPosition`, `version` y `repo`. Con `version="latest"` y un repositorio de GitHub, Codeberg u otro servidor Forgejo/Gitea, Blowfish busca la versión más reciente al compilar el sitio y la muestra como insignia:

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
Descargar
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
Descargar
{{< /button >}}

Define `params.release.version` como alternativa, o `params.release.lookup = false` para compilaciones sin conexión. Consulta la [documentación del shortcode `button`]({{< ref "docs/shortcodes-layout#button" >}}) para ver todas las opciones.

Gracias a [head1328](https://github.com/head1328) por esta función.

## Imprimir desde el modo oscuro

Imprimir una página en modo oscuro daba títulos blancos sobre papel blanco. Ahora todos los estilos del modo oscuro se desactivan al imprimir, así que una página se imprime igual desde el modo oscuro que desde el claro.

## CSS en línea opcional

La nueva opción `inlineCSS` escribe la hoja de estilos dentro de la página en lugar de enlazarla, lo que elimina una petición que bloquea el renderizado:

```toml
inlineCSS = true
```

Está desactivada por defecto: cada página es más grande y el CSS ya no se guarda en caché entre páginas, así que mide antes de activarla. La [documentación de configuración]({{< ref "docs/configuration" >}}) explica las limitaciones.

Gracias a [alrayyes](https://github.com/alrayyes) por esta opción.

## Umami: modificar los datos antes de enviarlos

Umami Analytics tiene una nueva opción `beforeSend`. Indica una función JavaScript que Umami llama antes de enviar nada, para que tu sitio pueda modificar o descartar lo que se registra, por ejemplo para que los tokens de las cadenas de consulta no lleguen a tus estadísticas:

```toml
[umamiAnalytics]
  beforeSend = "umamiBeforeSend"
```

Requiere Umami 2.18 o posterior. La [documentación de partials]({{< ref "docs/partials#umami-analytics" >}}) tiene un ejemplo completo.

Gracias a [acpuchades](https://github.com/acpuchades) por esta opción y por la corrección de la impresión en modo oscuro.

## Correcciones menores

- La etiqueta neerlandesa de "Actualizado" ahora dice correctamente "Bijgewerkt".
- La documentación de estas funciones está disponible en todos los idiomas de la documentación.

## Bibliotecas actualizadas

- Mermaid 13.0.0

El rango de Hugo compatible es ahora de 0.170.0 a 0.173.0.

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

Gracias a [Timdebruijn](https://github.com/Timdebruijn), [head1328](https://github.com/head1328), [acpuchades](https://github.com/acpuchades) y [alrayyes](https://github.com/alrayyes) por sus contribuciones a esta versión, y a todas las personas que informaron de problemas y revisaron cambios.
