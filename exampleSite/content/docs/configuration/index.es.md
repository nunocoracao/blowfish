---
title: "Configuración"
weight: 40
draft: false
description: "Todas las variables de configuración disponibles en Blowfish."
featureimage: "images/v3/configuration-system.png"
slug: "configuration"
tags: ["configuración", "documentación"]
series: ["Documentación"]
series_order: 4
---

Blowfish es un tema altamente personalizable y utiliza algunas de las últimas características de Hugo para simplificar su configuración.

El tema viene con una configuración predeterminada que te permite empezar con un blog básico o sitio web estático.

{{< alert "wand-magic-sparkles" >}}
¿Trabajas con un agente de programación con IA? Blowfish incluye un **skill para agentes** que enseña a agentes como Claude Code a instalar, configurar y trabajar con el tema — consulta la [página de instalación]({{< ref "docs/installation" >}}) para configurarlo.
{{< /alert >}}

> Los archivos de configuración incluidos con el tema se proporcionan en formato TOML ya que es la sintaxis predeterminada de Hugo. Siéntete libre de convertir tu configuración a YAML o JSON si lo deseas.

La configuración predeterminada del tema está documentada en cada archivo para que puedas ajustar libremente la configuración según tus necesidades.

{{< alert >}}
Como se describe en las [instrucciones de instalación]({{< ref "/docs/installation#configurar-archivos-de-configuración-del-tema" >}}), debes ajustar la configuración de tu tema modificando los archivos en la carpeta `config/_default/` de tu proyecto Hugo y eliminar el archivo `hugo.toml` en la raíz de tu proyecto.
{{< /alert >}}

## Configuración del sitio

Las variables de configuración estándar de Hugo se respetan en todo el tema, sin embargo, hay algunas cosas específicas que deben configurarse para la mejor experiencia.

La configuración del sitio se gestiona a través del archivo `config/_default/hugo.toml`. La tabla a continuación describe todas las configuraciones que Blowfish aprovecha.

Ten en cuenta que los nombres de variables proporcionados en esta tabla usan notación de puntos para simplificar la estructura de datos TOML (es decir, `outputs.home` se refiere a `[outputs] home`).

<!-- prettier-ignore-start -->
| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `theme` | `"blowfish"` | Al usar Módulos Hugo, este valor de configuración debe eliminarse. Para todos los demás tipos de instalación, esto debe establecerse en `blowfish` para que el tema funcione. |
| `baseURL` | _No establecido_ | La URL a la raíz del sitio web. |
| `defaultContentLanguage` | `"en"` | Este valor determina el idioma predeterminado de los componentes del tema y el contenido. Consulta la sección [idioma e i18n](#idioma-e-i18n) a continuación para los códigos de idioma compatibles. |
| `enableRobotsTXT` | `true` | Cuando está habilitado, se creará un archivo `robots.txt` en la raíz del sitio que permite a los motores de búsqueda rastrear todo el sitio. Si prefieres proporcionar tu propio `robots.txt` prefabricado, establece en `false` y coloca tu archivo en el directorio `static`. Para control completo, puedes proporcionar un [diseño personalizado]({{< ref "content-examples#layouts-personalizados" >}}) para generar este archivo. |
| `pagination.pagerSize` | `10` | El número de artículos listados en cada página de la lista de artículos. |
| `summaryLength` | `0` | El número de palabras que se utilizan para generar el resumen del artículo cuando no se proporciona uno en el [front matter]({{< ref "front-matter" >}}). Un valor de `0` usará la primera oración. Este valor no tiene efecto cuando los resúmenes están ocultos. |
| `outputs.home` | `["HTML", "RSS", "JSON"]` | Los formatos de salida que se generan para el sitio. Blowfish requiere HTML, RSS y JSON para que todos los componentes del tema funcionen correctamente. |
| `permalinks` | _No establecido_ | Consulta la [documentación de Hugo](https://gohugo.io/configuration/permalinks/) para la configuración de permalinks. |
| `taxonomies` | _No establecido_ | Consulta la sección [Organización del contenido]({{< ref "getting-started#organización-del-contenido" >}}) para la configuración de taxonomías. |
<!-- prettier-ignore-end -->

## Miniaturas

Blowfish fue construido para que sea fácil agregar soporte visual a tus artículos. Si estás familiarizado con la estructura de artículos de Hugo, solo necesitas colocar un archivo de imagen (casi todos los formatos son compatibles pero recomendamos `.png` o `.jpg`) que comience con `feature*` dentro de tu carpeta de artículo. Y eso es todo, Blowfish podrá usar la imagen tanto como miniatura dentro de tu sitio web como para tarjetas <a target="_blank" href="https://oembed.com/">oEmbed</a> en plataformas sociales.

[Aquí]({{< ref "thumbnails" >}}) también hay una guía con más información y un [ejemplo]({{< ref "thumbnail_sample" >}}) si quieres ver cómo puedes hacerlo.

## Idioma e i18n

Blowfish está optimizado para sitios web completamente multilingües y los recursos del tema están traducidos a varios idiomas de forma predeterminada. La configuración de idioma te permite generar múltiples versiones de tu contenido para proporcionar una experiencia personalizada a tus visitantes en su idioma nativo.

### Citas de la página 404

La página 404 muestra una cita de película al azar en el idioma activo del sitio. Puedes sustituir las citas incluidas añadiendo un archivo `data/quotes404.json` a tu sitio. Cada elemento necesita `line` y `source`; usa `lang` para dirigirlo a un idioma. Los códigos de idioma pueden ser completos, como `pt-PT`, o base, como `pt`. Las citas sin `lang` se tratan como inglés por compatibilidad con versiones anteriores.

```json
[
  {
    "lang": "en",
    "line": "You shall not pass!",
    "source": "The Fellowship of the Ring (2001)"
  },
  {
    "lang": "pt-PT",
    "line": "Não passarás!",
    "source": "The Fellowship of the Ring (2001)"
  }
]
```

Blowfish busca primero una coincidencia exacta de idioma, luego el idioma base y luego el inglés. Si no hay ninguna disponible, elige entre todas las citas configuradas.

El tema actualmente soporta los siguientes idiomas por defecto:

| Idioma | Código |
| --- | --- |
| Árabe | `ar` |
| Euskera | `eu` |
| Búlgaro | `bg` |
| Bengalí | `bn` |
| Catalán | `ca` |
| Checo | `cs` |
| Alemán | `de` |
| Inglés | `en` |
| Esperanto | `eo` |
| Español (España) | `es` |
| Finlandés | `fi` |
| Francés | `fr` |
| Gallego | `gl` |
| Hebreo | `he` |
| Croata | `hr` |
| Húngaro | `hu` |
| Indonesio | `id` |
| Italiano | `it` |
| Japonés | `ja` |
| Coreano | `ko` |
| Neerlandés | `nl` |
| Persa | `fa` |
| Polaco | `pl` |
| Portugués (Brasil) | `pt-br` |
| Portugués (Portugal) | `pt-pt` |
| Rumano | `ro` |
| Ruso | `ru` |
| Tailandés | `th` |
| Turco | `tr` |
| Vietnamita | `vi` |
| Chino simplificado (China) | `zh-cn` |
| Chino tradicional (Taiwán) | `zh-tw` |

Las traducciones predeterminadas pueden sobrescribirse creando un archivo personalizado en `i18n/[code].yaml` que contenga las cadenas de traducción. También puedes usar este método para agregar nuevos idiomas. Si deseas compartir una nueva traducción con la comunidad, por favor [abre una pull request](https://github.com/nunocoracao/blowfish/pulls).

### Configuración

Para ser lo más flexible posible, se debe crear un archivo de configuración de idioma para cada idioma en el sitio web. Por defecto, Blowfish incluye una configuración de idioma en inglés en `config/_default/languages.en.toml`.

El archivo predeterminado puede usarse como plantilla para crear idiomas adicionales, o renombrarse si deseas escribir tu sitio web en un idioma diferente al inglés. Simplemente nombra el archivo usando el formato `languages.[language-code].toml`.

{{< alert >}}
**Nota:** Asegúrate de que el parámetro `defaultContentLanguage` en la [configuración del sitio](#configuración-del-sitio) coincida con el código de idioma en el nombre del archivo de configuración de idioma.
{{< /alert >}}

#### Global

<!-- prettier-ignore-start -->
| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `locale` | `"en"` | El código de idioma de Hugo para este archivo. Puede ser un idioma de nivel superior (es decir, `en`) o una subvariante (es decir, `en-au`) y debe coincidir con el código de idioma del nombre del archivo. Hugo espera que este valor esté siempre en minúsculas. Para cumplir correctamente con HTML, establece el parámetro `isoCode`, que distingue entre mayúsculas y minúsculas. |
| `label` | `"English"` | El nombre del idioma. |
| `weight` | `1` | El peso determina el orden de los idiomas al generar sitios multilingües. |
| `title` | `"Blowfish"` | El título del sitio web. Se mostrará en el encabezado y el pie de página del sitio. |
<!-- prettier-ignore-end -->

#### Parámetros

<!-- prettier-ignore-start -->
| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `params.displayName` | `"EN"` | El nombre que se usa cuando el idioma aparece en el sitio web. |
| `params.isoCode` | `"en"` | El código de idioma ISO para los metadatos HTML. Puede ser un idioma de nivel superior (es decir, `en`) o una subvariante (es decir, `en-AU`). |
| `params.rtl` | `false` | Si se trata de un idioma RTL. Establécelo en `true` para que el contenido fluya de derecha a izquierda. Blowfish admite idiomas RTL y LTR al mismo tiempo y se ajusta dinámicamente a ambos. |
| `params.dateFormat` | `"2 January 2006"` | Cómo se formatean las fechas en este idioma. Consulta la [documentación de Hugo](https://gohugo.io/functions/time/format/#layout-string) para ver los formatos aceptados. |
| `params.logo` | _No establecido_ | La ruta relativa al archivo del logo del sitio dentro de la carpeta `assets/`. El archivo debe proporcionarse a resolución 2x y admite cualquier dimensión de imagen. |
| `params.secondaryLogo` | _No establecido_ | La ruta relativa al archivo del logo secundario del sitio dentro de la carpeta `assets/`. El archivo debe proporcionarse a resolución 2x y admite cualquier dimensión de imagen. Debe tener un esquema de colores invertido o que contraste con `logo`. Si se establece, este logo se mostrará cuando los usuarios cambien del modo `defaultAppearance` al otro. |
| `params.description` | _No establecido_ | La descripción del sitio web. Se utiliza en los metadatos del sitio. |
| `params.copyright` | _No establecido_ | Una cadena Markdown para el mensaje de copyright del pie de página. Puede incluir el marcador { year } para insertar dinámicamente el año actual. Si no se proporciona, Blowfish generará automáticamente un texto de copyright con el `title` del sitio. |

<!-- prettier-ignore-end -->

##### Autor

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `params.author.name` | _No establecido_ | El nombre del autor. Se mostrará en el pie de los artículos y en la página de inicio cuando se use el diseño de perfil. |
| `params.author.email` | _No establecido_ | El correo electrónico del autor. Se usa si la función de responder por correo electrónico está habilitada. |
| `params.author.image` | _No establecido_ | Ruta al archivo de imagen del autor. La imagen debe tener una relación de aspecto 1:1. Puede estar en la carpeta `assets/` del sitio o ser una URL externa. |
| `params.author.imageQuality` | `96` | La imagen del autor se trata como una imagen de "alta calidad" para minimizar los artefactos en la portada. Rango de valores: 1-100. |
| `params.author.headline` | _No establecido_ | Una cadena Markdown con el titular del autor. Se mostrará en la página de inicio de perfil, debajo del nombre del autor. |
| `params.author.bio` | _No establecido_ | Una cadena Markdown con la biografía del autor. Se mostrará en el pie de los artículos. |
| `params.author.links` | _No establecido_ | Los enlaces que se muestran junto a los datos del autor. El archivo de configuración contiene enlaces de ejemplo que basta con descomentar para activarlos. Los enlaces se muestran en el orden en que aparecen en el array. Se pueden añadir enlaces personalizados proporcionando los iconos SVG correspondientes en `assets/icons/`. |
<!-- prettier-ignore-end -->

### Redirección de idioma en el navegador

Blowfish puede redirigir opcionalmente a los visitantes a la página traducida correspondiente, todo en el navegador. La función está desactivada por defecto, no requiere ningún componente en el servidor y usa `localStorage` en lugar de cookies para recordar el idioma elegido en el menú desplegable de idiomas.

Cuando está activada, la redirección según el idioma del navegador solo se ejecuta en las páginas de inicio por defecto. Si ninguno de los idiomas del navegador coincide con una traducción disponible, Blowfish puede redirigir a `fallbackLanguage` cuando esa traducción existe. Si `fallbackLanguage` no está definido, Blowfish usa el idioma de contenido predeterminado de Hugo. El idioma elegido manualmente en el menú desplegable se guarda y tiene preferencia en visitas posteriores cuando la página actual tiene una URL traducida correspondiente.

```toml
[languageRedirect]
  enabled = false
  storageKey = "blowfish_preferred_language"
  # fallbackLanguage = "en"
  browserRedirectHomeOnly = true
  storedLanguageRedirect = true
```

### Menús

Blowfish también admite configuraciones de menú específicas para cada idioma. Los archivos de configuración de menús siguen el mismo formato de nombre que los archivos de idiomas. Simplemente indica el código de idioma en el nombre del archivo para que Hugo sepa a qué idioma corresponde.

Los archivos de configuración de menús se nombran con el formato `menus.[language-code].toml`. Asegúrate siempre de que el código de idioma usado en la configuración de menús coincida con la configuración de idiomas.

La sección [Primeros Pasos]({{< ref "getting-started#menús" >}}) explica más sobre la estructura de este archivo. También puedes consultar la [documentación de menús de Hugo](https://gohugo.io/content-management/menus/) para ver más ejemplos de configuración.

## Parámetros del tema

Blowfish proporciona un gran número de parámetros de configuración que controlan cómo funciona el tema. La tabla a continuación describe todos los parámetros disponibles en el archivo `config/_default/params.toml`.

Muchos de los valores predeterminados de artículos pueden sobrescribirse por artículo especificándolos en el front matter. Consulta la sección [Front Matter]({{< ref "front-matter" >}}) para más detalles.

<!-- prettier-ignore-start -->

### Global

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `colorScheme` | `"blowfish"` | El esquema de colores del tema. Los valores válidos son `blowfish` (predeterminado), `avocado`, `burufugu`, `fire`, `ocean`, `forest`, `princess`, `neon`, `bloody`, `terminal`, `marvel`, `noir`, `autumn`, `congo`, `slate`, `github` y `one-light`. Consulta la sección [Esquemas de colores]({{< ref "getting-started#esquemas-de-colores" >}}) para más detalles. |
| `defaultAppearance` | `"light"` | La apariencia predeterminada del tema, `light` o `dark`. |
| `autoSwitchAppearance` | `true` | Si la apariencia del tema cambia automáticamente según la preferencia del sistema operativo del visitante. Establécelo en `false` para que el sitio use siempre `defaultAppearance`. |
| `enableA11y` | `false` | Si se activa el botón de opciones de accesibilidad. |
| `enableSearch` | `false` | Si la búsqueda del sitio está habilitada. Establécelo en `true` para activarla. Ten en cuenta que la búsqueda depende de que `outputs.home` esté bien definido en la [configuración del sitio](#configuración-del-sitio). Para buscar con el índice propio de Hugo, que se carga en partes pequeñas y es adecuado para sitios grandes, establece `enable = true` en `[search]` dentro de `hugo.toml`. Necesita Hugo 0.173 o posterior, todavía es experimental en Hugo y solo busca en el idioma actual. Las páginas con `excludeFromSearch` no aparecen en los resultados, pero su texto permanece en los archivos del índice. |
| `requireConsent` | `false` | Retiene la analítica y Firebase hasta que el lector dé su consentimiento. Consulta [Pedir consentimiento]({{< ref "partials#pedir-consentimiento" >}}). |
| `enableCodeCopy` | `false` | Si se habilitan los botones de copiar al portapapeles en los bloques `<code>`. El parámetro `highlight.noClasses` debe ser `false` para que la copia de código funcione correctamente. Lee más sobre [otros archivos de configuración](#otros-archivos-de-configuración) más abajo. |
| `enableStructuredBreadcrumbs` | `false` | Si se añade [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) para SEO. NO lo habilites si la ruta de tu contenido no coincide con la URL, es decir, con una [configuración de URL](https://gohugo.io/content-management/urls/) compleja. |
| `enableStyledScrollbar` | `true` | Si se activa la barra de desplazamiento con estilo mediante tailwind-scrollbar. Establécelo en `false` para usar la barra predeterminada del navegador. |
| `replyByEmail` | `false` | Si se muestra el enlace para responder por correo electrónico después de la publicación. El parámetro `params.author.email` debe estar definido en `config/_default/languages.en.toml`. |
| `forgejoDefaultServer` | _No establecido_ | El parámetro `server` predeterminado para el shortcode `forgejo`. |
| `giteaDefaultServer` | _No establecido_ | El parámetro `server` predeterminado para el shortcode `gitea`. |
| `mainSections` | _No establecido_ | Las secciones que deben mostrarse en la lista de artículos recientes. Si no se proporciona, se usa la sección con más artículos. |
| `showViews` | _No establecido_ | Si se muestran las vistas de artículos y listas. Requiere que la integración con Firebase esté habilitada, consulta más abajo. |
| `showLikes` | _No establecido_ | Si se muestran los likes de artículos y listas. Requiere que la integración con Firebase esté habilitada, consulta más abajo. |
| `robots` | _No establecido_ | Cadena que indica cómo los robots deben tratar tu sitio. Si se establece, se incluirá en el head de la página. Consulta la [documentación de Google](https://developers.google.com/search/docs/advanced/robots/robots_meta_tag#directives) para ver los valores válidos. |
| `seo.metaDescriptionOrder` | `["summary", "description", "site"]` | Controla el orden de preferencia para la meta descripción HTML. Los valores válidos son `summary`, `description` y `site`. Usa `["description", "summary", "site"]` si quieres que la `description` del front matter tenga prioridad sobre `summary`. |
| `seo.disableTitleSuffix` | `false` | Elimina el sufijo con el título del sitio (` · Site Title`) de `<title>` y `<meta name="title">` en las páginas que no son la de inicio, dejando solo el título de la página. |
| `disableImageZoom` | `false` | Desactiva el zoom en todas las imágenes del sitio. |
| `disableImageOptimization` | `false` | Desactiva el redimensionamiento y la optimización de todas las imágenes del sitio, excepto las que usan sintaxis markdown (`![](image.jpg)`). |
| `disableImageOptimizationMD` | `false` | Desactiva el redimensionamiento y la optimización solo de las imágenes que usan sintaxis markdown (`![](image.jpg)`). |
| `enableWebP` | `true` | Convierte a WebP las imágenes JPEG, PNG, TIFF y BMP redimensionadas. Establécelo en `false` para conservar su formato original. |
| `backgroundImageWidth` | `1200` | Ancho (en píxeles) al que se escalan las imágenes de fondo. |
| `disableTextInHeader` | `false` | Desactiva el texto del encabezado, útil para encabezados basados en un logo. |
| `defaultBackgroundImage` | _No establecido_ | Imagen de fondo predeterminada tanto para el diseño de página de inicio `background` como para el estilo de hero `background`. |
| `backgroundCanvas` | `false` | Cuando es `true`, muestra `defaultBackgroundImage` como fondo fijo a pantalla completa detrás de todas las páginas. Las páginas cuyo hero dibuja su propio fondo fijo (por ejemplo, el estilo de hero `background` con una imagen destacada) ocultan automáticamente este fondo, y los heroes ya no recurren a `defaultBackgroundImage` porque el fondo ya la muestra. |
| `defaultFeaturedImage` | _No establecido_ | Imagen de fondo predeterminada para todas las imágenes `featured` de los artículos. Una imagen `featured` local tiene prioridad. |
| `defaultSocialImage` | _No establecido_ | Imagen predeterminada para compartir en redes sociales (Open Graph y Twitter). Una imagen `feature` local tiene prioridad. |
| `hotlinkFeatureImage` | `false` | Enlaza directamente las imágenes externas en las imágenes destacadas y las tarjetas de artículos. Hugo no procesará esas imágenes. |
| `imagePosition` | _No establecido_ | Establece la posición de la imagen predeterminada usando el atributo `object-position`. Los valores válidos son los especificados en la [documentación MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/object-position#try_it). |
| `imageFit` | `cover` | Cómo llena su espacio la imagen hero. `cover` recorta la imagen para llenarlo, `contain` la muestra entera. |
| `thumbnailAspectRatio` | `"1.5"` | Relación de aspecto de las miniaturas en las tarjetas, como número. Por ejemplo, `"1.0"` para cuadrados o `"1.777"` para 16:9. |
| `imagePositionFeature` | `imagePosition` | Igual que `imagePosition`, para las miniaturas en listas y tarjetas. |
| `imageFitFeature` | `cover` | Igual que `imageFit`, para las miniaturas en listas y tarjetas. |
| `highlightCurrentMenuArea` | _No establecido_ | Marca las entradas del menú principal cuando están seleccionadas. |
| `smartTOC` | _No establecido_ | Activa la tabla de contenidos inteligente, que resalta los elementos visibles. |
| `smartTOCHideUnfocusedChildren` | _No establecido_ | Cuando la tabla de contenidos inteligente está activada, oculta los niveles más profundos de la tabla que no están enfocados. |
| `fingerprintAlgorithm` | `"sha512"` | Algoritmo hash para la huella de los archivos CSS/JS, que evita problemas de caché en el navegador. Los valores válidos son `sha512` (predeterminado), `sha384` y `sha256`. |
| `inlineCSS` | `false` | Escribe la hoja de estilos en un elemento `<style>` dentro de `<head>` en lugar de enlazarla, lo que elimina una petición que bloquea el renderizado. Cada página pesa más y el CSS ya no se guarda en caché entre páginas. Una Content Security Policy debe permitir estilos en línea, y las rutas `url()` relativas de `custom.css` se resuelven respecto a la página. `appearance.js` sigue bloqueando a propósito: diferirlo muestra por un instante el esquema de colores equivocado. |
| `languageRedirect.enabled` | `false` | Activa la redirección de idioma en el navegador para sitios multilingües. Desactivado por defecto por compatibilidad con versiones anteriores. |
| `languageRedirect.storageKey` | `"blowfish_preferred_language"` | La clave de `localStorage` que guarda el idioma elegido manualmente en el menú desplegable. |
| `languageRedirect.fallbackLanguage` | Idioma de contenido predeterminado de Hugo | Idioma al que se redirige cuando ningún idioma del navegador coincide y existe una traducción de la página actual en ese idioma. |
| `languageRedirect.browserRedirectHomeOnly` | `true` | Limita la redirección según el idioma del navegador a la página de inicio del idioma predeterminado, para no sorprender a los visitantes que abren enlaces profundos, incluidos los enlaces a la página de inicio de otro idioma. |
| `languageRedirect.storedLanguageRedirect` | `true` | Permite que un idioma elegido manualmente y guardado redirija las páginas traducidas cuando existe una traducción correspondiente. |

### Encabezado

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `header.layout` | `"basic"` | Define el encabezado de todo el sitio. Los valores admitidos son `basic`, `fixed`, `fixed-fill`, `fixed-fill-blur`, `fixed-gradient` y `floating`. |
| `header.mobileMenuStyle` | `"fullscreen"` | Define la presentación del menú móvil. Establécelo en `"dropdown"` para un menú compacto anclado debajo del encabezado. |
| `list.featureImageHover` | `false` | Añade una sutil transición de zoom cuando un visitante pasa el cursor sobre una tarjeta de artículo o de contenido relacionado. Cada página puede cambiarlo con `featureImageHover` en el front matter. |

### Pie de página

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `footer.showMenu` | `true` | Muestra u oculta el menú del pie de página, que se configura en la sección `[[footer]]` del archivo `config/_default/menus.en.toml`. |
| `footer.showCopyright` | `true` | Si se muestra el texto de copyright en el pie de página del sitio. El texto en sí se puede personalizar con el parámetro `copyright` de la [configuración de idiomas](#idioma-e-i18n). |
| `footer.showThemeAttribution` | `true` | Si se muestra la atribución del tema ("powered by") en el pie de página del sitio. Si decides desactivar este mensaje, considera mencionar el tema en otra parte de tu sitio (por ejemplo, en la página "Acerca de"). |
| `footer.showAppearanceSwitcher` | `false` | Si se muestra el selector de apariencia en el pie de página del sitio. La preferencia del visitante se guarda en el almacenamiento local del navegador. |
| `footer.showScrollToTop` | `true` | Cuando es `true`, se muestra la flecha para volver arriba. |

### Página de inicio

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `homepage.layout` | `"profile"` | El diseño de la página de inicio. Los valores válidos son `page`, `profile`, `hero`, `card`, `background`, `landing`, `editorial` o `custom`. Con `custom`, debes proporcionar tu propio diseño creando un archivo `/layouts/partials/home/custom.html`. Consulta la sección [Diseño de página de inicio]({{< ref "homepage-layout" >}}) para más detalles. |
| `homepage.layoutSwitcher` | `false` | Muestra un selector interactivo para previsualizar en la misma página los diseños de página de inicio integrados. Está pensado para demostraciones y revisiones de diseño, porque renderiza todos los diseños de la vista previa. |
| `homepage.homepageImage` | _No establecido_ | Imagen que se usa en los diseños `hero` y `card`. Puede ser una imagen local del directorio assets o una URL externa. Consulta la sección [Diseño de página de inicio]({{< ref "homepage-layout" >}}) para más detalles. |
| `homepage.showRecent` | `false` | Si se muestra la lista de artículos recientes en la página de inicio. |
| `homepage.showRecentItems` | 5 | Cuántos artículos se muestran si `showRecent` es `true`. Si la variable es 0 o no está definida, se muestran 5 artículos. |
| `homepage.showMoreLink` | `false` | Si se muestra un enlace "mostrar más" al final de tus artículos que lleva al usuario a un lugar predefinido. |
| `homepage.showMoreLinkDest` | `/posts` | El destino del botón "mostrar más". |
| `homepage.cardView` | `false` | Muestra los artículos recientes como una galería de tarjetas. |
| `homepage.cardViewScreenWidth` | `false` | Amplía la galería de tarjetas de artículos recientes para que ocupe todo el ancho disponible. |
| `homepage.magazineView` | `false` | Muestra un artículo principal grande seguido de una cuadrícula de tarjetas. Tiene prioridad sobre `cardView` y no agrupa por año. |
| `homepage.showRecentTitle` | `true` | Muestra el encabezado encima de los artículos recientes. Cuando está desactivado, los lectores de pantalla lo siguen anunciando. |
| `homepage.layoutBackgroundBlur` | `false` | Hace que la imagen de fondo en el diseño de la página de inicio se difumine con el desplazamiento. |
| `homepage.disableHeroImageFilter` | `false` | Si se desactiva el filtro de imagen sobre el fondo de la página de inicio. |

### Artículo

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `article.showDate` | `true` | Si se muestran las fechas de los artículos. |
| `article.showViews` | `false` | Si se muestran las vistas de los artículos. Requiere que la integración con Firebase esté habilitada, consulta más abajo. |
| `article.showLikes` | `false` | Si se muestran los likes de los artículos. Requiere que la integración con Firebase esté habilitada, consulta más abajo. |
| `article.showDateOnlyInArticle` | `false` | Muestra la fecha dentro del artículo aunque no se muestre en las listas o tarjetas de artículos. |
| `article.showDateUpdated` | `false` | Si se muestran las fechas en que se actualizaron los artículos. |
| `article.showAuthor` | `true` | Si la caja del autor se muestra en el pie de página del artículo. |
| `article.showAuthorBottom` | `false` | Las cajas de autor se muestran en la parte inferior de cada página en lugar de arriba. |
| `article.showHero` | `false` | Si la imagen en miniatura se mostrará como imagen hero dentro de cada página de artículo. |
| `article.heroStyle` | _No establecido_ | Estilo para mostrar la imagen hero, las opciones válidas son: `basic`, `big`, `background`, `thumbAndBackground`. Solo tiene efecto si `article.showHero = true`. |
| `article.layoutBackgroundBlur` | `true` | Hace que la imagen de fondo del heroStyle background se difumine con el desplazamiento. Solo se usa cuando `heroStyle` es `background` o `thumbAndBackground`. |
| `article.layoutBackgroundBlurStyle` | `fade` | Las opciones válidas son `fade` (la imagen hero se desvanece al desplazarte) o `classic` (un panel difuminado permanece fijo detrás de toda la página). Solo se usa cuando `heroStyle` es `background` y `layoutBackgroundBlur` está habilitado. |
| `article.layoutBackgroundHeaderSpace` | `true` | Añade espacio entre el encabezado y el cuerpo. Solo se usa cuando `heroStyle` es `background`. |
| `article.contentWidth` | `prose` | Ancho del texto del artículo. Las opciones válidas son: `prose` (ancho de lectura cómodo), `wide`, `full`. |
| `article.contentAlign` | `center` | Posición del texto del artículo en páginas sin tabla de contenidos. Las opciones válidas son: `center`, `start`. |
| `article.showBreadcrumbs` | `false` | Si las migas de pan se muestran en el encabezado del artículo. |
| `article.showDraftLabel` | `true` | Si se muestra el indicador de borrador junto a los artículos cuando el sitio se genera con `--buildDrafts`. |
| `article.showEdit` | `false` | Si se debe mostrar el enlace para editar el contenido del artículo. |
| `article.editURL` | _No establecido_ | Cuando `article.showEdit` está activo, la URL para el enlace de edición. |
| `article.editAppendPath` | `true` | Cuando `article.showEdit` está activo, si la ruta al artículo actual debe añadirse a la URL establecida en `article.editURL`. |
| `article.seriesOpened` | `false` | Si el módulo de serie se mostrará abierto por defecto o no. |
| `article.showHeadingAnchors` | `true` | Si los enlaces de anclaje se muestran junto a los encabezados en los artículos. |
| `article.showPagination` | `true` | Si los enlaces al artículo siguiente/anterior se muestran en el pie de página del artículo. |
| `article.invertPagination` | `false` | Si se debe invertir la dirección de los enlaces al artículo siguiente/anterior. |
| `article.showReadingTime` | `true` | Si se muestra el tiempo de lectura de los artículos. |
| `article.showReadingProgress` | `false` | Cuando es `true`, se muestra una barra de progreso de lectura en la parte superior de los artículos. |
| `article.showTableOfContents` | `false` | Si se muestra la tabla de contenidos en los artículos. |
| `article.showRelatedContent` | `false` | Muestra contenido relacionado en cada artículo. Puede requerir configuración adicional en tu `hugo.toml`. Si quieres activar esta función, consulta el `hugo.toml` del tema y copia todas las entradas _related_ relevantes. Consulta también la [documentación de Hugo](https://gohugo.io/content-management/related/) sobre contenido relacionado. |
| `article.relatedContentLimit` | `3` | Límite de artículos relacionados que se muestran si `showRelatedContent` está activado. |
| `article.showTaxonomies` | `false` | Si se muestran todas las taxonomías relacionadas con el artículo. |
| `article.showCategories` | `true` | Si se muestran las taxonomías `category`. Requiere que `showTaxonomies` sea `true`. |
| `article.showTags` | `true` | Si se muestran las taxonomías `tag`. Requiere que `showTaxonomies` sea `true`. |
| `article.showCategoriesInSecondaryColor` | `false` | Muestra las insignias de la taxonomía `category` en un color secundario, para que el usuario distinga mejor entre categorías y etiquetas. Requiere que `showTaxonomies` sea `true`. |
| `article.showAuthorsBadges` | `false` | Si las taxonomías de `authors` se muestran en el encabezado del artículo o lista. Esto requiere la configuración de `multiple authors` y la taxonomía `authors`. Consulta [esta página]({{< ref "multi-author" >}}) para más detalles sobre cómo configurar esa función. |
| `article.showWordCount` | `false` | Si se muestra el recuento de palabras de los artículos. |
| `article.showComments` | `false` | Si el [partial de comentarios]({{< ref "partials#comentarios" >}}) se incluye después del pie de página del artículo. |
| `article.sharingLinks` | _No establecido_ | Qué enlaces de compartir mostrar al final de cada artículo. Cuando no se proporciona o se establece en `false`, no se mostrarán enlaces. Los valores disponibles son: "bluesky", "email", "facebook", "line", "linkedin", "mastodon", "pinterest", "reddit", "telegram", "twitter" y "whatsapp". |
| `article.showZenMode` | `false` | Activa la función de lectura en modo Zen para los artículos. |
| `article.externalLinkForceNewTab` | `true` | Si los enlaces externos en markdown se abren en una nueva pestaña. En ese caso llevan una nota solo para lectores de pantalla que avisa de que se abren en una nueva pestaña. Este ajuste se aplica a los enlaces en markdown; los enlaces propios del tema que abren una nueva pestaña, como las tarjetas de repositorios y el pie de página, llevan esa nota en cualquier caso. |

### Listas

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `list.showHero` | `false` | Si la imagen en miniatura se mostrará como imagen hero dentro de cada página de lista. |
| `list.heroStyle` | _No establecido_ | Estilo para mostrar la imagen hero, las opciones válidas son: `basic`, `big`, `background`, `thumbAndBackground`. Solo tiene efecto si `list.showHero = true`. |
| `list.layoutBackgroundBlur` | `true` | Hace que la imagen de fondo del heroStyle background se difumine con el desplazamiento. Solo se usa cuando `heroStyle` es `background` o `thumbAndBackground`. |
| `list.layoutBackgroundBlurStyle` | `fade` | Las opciones válidas son `fade` (la imagen hero se desvanece al desplazarte) o `classic` (un panel difuminado permanece fijo detrás de toda la página). Solo se usa cuando `heroStyle` es `background` y `layoutBackgroundBlur` está habilitado. |
| `list.layoutBackgroundHeaderSpace` | `true` | Añade espacio entre el encabezado y el cuerpo. Solo se usa cuando `heroStyle` es `background`. |
| `list.showBreadcrumbs` | `false` | Si las migas de pan se muestran en el encabezado de las páginas de lista. |
| `list.showTableOfContents` | `false` | Si se muestra la tabla de contenidos en las páginas de lista. |
| `list.showSummary` | `false` | Si los resúmenes de los artículos se muestran en las páginas de lista. Si no se proporciona un resumen en el [front matter]({{< ref "front-matter" >}}), se generará uno automáticamente usando el parámetro `summaryLength` de la [configuración del sitio](#configuración-del-sitio). |
| `list.showDescription` | `false` | Muestra la `description` del artículo en lugar del resumen. Los artículos sin descripción muestran el resumen si `showSummary` está activo. |
| `list.showViews` | `false` | Si se muestran las vistas de las listas. Requiere que la integración con Firebase esté habilitada, consulta más abajo. |
| `list.showLikes` | `false` | Si se muestran los likes de las listas. Requiere que la integración con Firebase esté habilitada, consulta más abajo. |
| `list.showCards` | `false` | Si cada artículo se muestra como una tarjeta o como simple texto en línea. |
| `list.orderByWeight` | `false` | Si los artículos se ordenan por [peso](https://gohugo.io/methods/page/weight/). |
| `list.groupByYear` | `true` | Si los artículos se agrupan por año en las páginas de lista. |
| `list.cardView` | `false` | Muestra las listas como una galería de tarjetas. |
| `list.cardViewScreenWidth` | `false` | Amplía las galerías de tarjetas en las listas para que ocupen todo el ancho disponible. |
| `list.magazineView` | `false` | Muestra un artículo principal grande seguido de una cuadrícula de tarjetas. Tiene prioridad sobre `cardView` y no agrupa por año. |
| `list.includeSubsections` | `false` | Lista los artículos de todas las secciones anidadas, los más recientes primero, en lugar de las secciones. |
| `list.constrainItemsWidth` | `false` | Limita el ancho de los elementos a `prose` para mejorar la legibilidad. Útil cuando no hay imágenes destacadas. |
| `list.showTableOfContents` | `false` | Si se muestra la tabla de contenidos en las páginas de lista. |

### Sitemap

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `sitemap.excludedKinds` | `["taxonomy", "term"]` | Tipos de contenido que deben excluirse del archivo `/sitemap.xml` generado. Consulta la [documentación de Hugo](https://gohugo.io/methods/page/kind/) para ver los valores aceptados. |

### Taxonomía

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `taxonomy.showTermCount` | `true` | Si el número de artículos de cada término se muestra en el listado de la taxonomía. |
| `taxonomy.showHero` | `false` | Si la imagen en miniatura se mostrará como imagen hero dentro de cada página de taxonomía. |
| `taxonomy.heroStyle` | _No establecido_ | Estilo para mostrar la imagen hero, las opciones válidas son: `basic`, `big`, `background`, `thumbAndBackground`. Solo tiene efecto si `taxonomy.showHero = true`. |
| `taxonomy.layoutBackgroundBlur` | `true` | Hace que la imagen de fondo del heroStyle background se difumine con el desplazamiento. Solo se usa cuando `heroStyle` es `background` o `thumbAndBackground`. |
| `taxonomy.layoutBackgroundBlurStyle` | `fade` | Las opciones válidas son `fade` (la imagen hero se desvanece al desplazarte) o `classic` (un panel difuminado permanece fijo detrás de toda la página). Solo se usa cuando `heroStyle` es `background` y `layoutBackgroundBlur` está habilitado. |
| `taxonomy.layoutBackgroundHeaderSpace` | `true` | Añade espacio entre el encabezado y el cuerpo. Solo se usa cuando `heroStyle` es `background`. |
| `taxonomy.showBreadcrumbs` | `false` | Si las migas de pan se muestran en el encabezado de la taxonomía. |
| `taxonomy.showViews` | `false` | Si se muestran las vistas de los artículos. Requiere que la integración con Firebase esté habilitada, consulta más abajo. |
| `taxonomy.showLikes` | `false` | Si se muestran los likes de los artículos. Requiere que la integración con Firebase esté habilitada, consulta más abajo. |
| `taxonomy.showTableOfContents` | `false` | Si se muestra la tabla de contenidos en las taxonomías. |
| `taxonomy.cardView` | `false` | Muestra las listas como una galería de tarjetas. |
| `taxonomy.showArticles` | `false` | Muestra cada término con sus tres artículos más recientes. |
| `taxonomy.orderByCount` | `false` | Ordena los términos por número de artículos en lugar de por nombre. |

### Término

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `term.showHero` | `false` | Si la imagen en miniatura se mostrará como imagen hero dentro de cada página de término. |
| `term.heroStyle` | _No establecido_ | Estilo para mostrar la imagen hero, las opciones válidas son: `basic`, `big`, `background`, `thumbAndBackground`. Solo tiene efecto si `term.showHero = true`. |
| `term.layoutBackgroundBlur` | `true` | Hace que la imagen de fondo del heroStyle background se difumine con el desplazamiento. Solo se usa cuando `heroStyle` es `background` o `thumbAndBackground`. |
| `term.layoutBackgroundBlurStyle` | `fade` | Las opciones válidas son `fade` (la imagen hero se desvanece al desplazarte) o `classic` (un panel difuminado permanece fijo detrás de toda la página). Solo se usa cuando `heroStyle` es `background` y `layoutBackgroundBlur` está habilitado. |
| `term.layoutBackgroundHeaderSpace` | `true` | Añade espacio entre el encabezado y el cuerpo. Solo se usa cuando `heroStyle` es `background`. |
| `term.showBreadcrumbs` | `false` | Si las migas de pan se muestran en el encabezado del término. |
| `term.showViews` | `false` | Si se muestran las vistas de los artículos. Requiere que la integración con Firebase esté habilitada, consulta más abajo. |
| `term.showLikes` | `false` | Si se muestran los likes de los artículos. Requiere que la integración con Firebase esté habilitada, consulta más abajo. |
| `term.showTableOfContents` | `false` | Si se muestra la tabla de contenidos en los términos. |
| `term.groupByYear` | `false` | Si los artículos se agrupan por año en las páginas de término. |
| `term.cardView` | `false` | Muestra las listas como una galería de tarjetas. |
| `term.cardViewScreenWidth` | `false` | Amplía las galerías de tarjetas en las listas para que ocupen todo el ancho disponible. |
| `term.magazineView` | `false` | Muestra un artículo principal grande seguido de una cuadrícula de tarjetas. Tiene prioridad sobre `cardView` y no agrupa por año. |

### Firebase

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `firebase.apiKey` | _No establecido_ | apiKey de Firebase, necesario para la integración con Firebase. Consulta [esta página]({{< ref "firebase-views" >}}) para una guía sobre cómo integrar Firebase en Blowfish. |
| `firebase.authDomain` | _No establecido_ | authDomain de Firebase, necesario para la integración con Firebase. Consulta [esta página]({{< ref "firebase-views" >}}) para una guía sobre cómo integrar Firebase en Blowfish. |
| `firebase.projectId` | _No establecido_ | projectId de Firebase, necesario para la integración con Firebase. Consulta [esta página]({{< ref "firebase-views" >}}) para una guía sobre cómo integrar Firebase en Blowfish. |
| `firebase.storageBucket` | _No establecido_ | storageBucket de Firebase, necesario para la integración con Firebase. Consulta [esta página]({{< ref "firebase-views" >}}) para una guía sobre cómo integrar Firebase en Blowfish. |
| `firebase.messagingSenderId` | _No establecido_ | messagingSenderId de Firebase, necesario para la integración con Firebase. Consulta [esta página]({{< ref "firebase-views" >}}) para una guía sobre cómo integrar Firebase en Blowfish. |
| `firebase.appId` | _No establecido_ | appId de Firebase, necesario para la integración con Firebase. Consulta [esta página]({{< ref "firebase-views" >}}) para una guía sobre cómo integrar Firebase en Blowfish. |
| `firebase.measurementId` | _No establecido_ | measurementId de Firebase, necesario para la integración con Firebase. Consulta [esta página]({{< ref "firebase-views" >}}) para una guía sobre cómo integrar Firebase en Blowfish. |

### Fathom Analytics

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `fathomAnalytics.site` | _No establecido_ | El código de sitio generado por Fathom Analytics para el sitio web. Consulta la [documentación de Analytics]({{< ref "partials#analytics" >}}) para más detalles. |
| `fathomAnalytics.domain` | _No establecido_ | Si usas un dominio personalizado con Fathom Analytics, indícalo aquí para servir `script.js` desde ese dominio. |

### Umami Analytics

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `umamiAnalytics.websiteid` | _No establecido_ | El código de sitio generado por Umami Analytics para el sitio web. Consulta la [documentación de Analytics]({{< ref "partials#analytics" >}}) para más detalles. |
| `umamiAnalytics.domain` | _No establecido_ | Si usas un dominio personalizado con Umami Analytics, indícalo aquí para servir `script.js` desde ese dominio. |
| `umamiAnalytics.dataDomains` | _No establecido_ | Si quieres que el rastreador se ejecute solo en dominios concretos, indícalos aquí. Es una lista de nombres de dominio separados por comas, por ejemplo "yoursite.com,yoursite2.com". |
| `umamiAnalytics.scriptName` | script.js | El nombre de `script.js` usado para evitar los bloqueadores de anuncios, que se configura con la variable de entorno `TRACKER_SCRIPT_NAME`. |
| `umamiAnalytics.enableTrackEvent` | true | Cuando es `true`, los eventos de seguimiento se añaden automáticamente. Si no quieres añadirlos, establécelo en `false`. |
| `umamiAnalytics.integrity` | _No establecido_ | Hash SRI opcional para el script de seguimiento de Umami. Cuando se configura, el script usa `crossorigin="anonymous"`. El servidor del script debe admitir CORS y el hash debe actualizarse cada vez que cambie el script. |
| `umamiAnalytics.beforeSend` | _No establecido_ | Nombre de una función JavaScript global que Umami llama antes de enviar datos, para modificarlos o descartarlos. Consulta la [documentación de Analytics]({{< ref "partials#analytics" >}}) para ver un ejemplo. |

### Seline Analytics

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `selineAnalytics.token` | _No establecido_ | El token generado por Seline Analytics para el sitio web. Consulta la [documentación de Analytics]({{< ref "partials#analytics" >}}) para más detalles. |
| `selineAnalytics.enableTrackEvent` | true | Cuando es `true`, los eventos de seguimiento se añaden automáticamente. Si no quieres añadirlos, establécelo en `false`. |

### Buy Me a Coffee

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `buymeacoffee.identifier` | _No establecido_ | El identificador de la cuenta de buymeacoffee de destino. |
| `buymeacoffee.globalWidget` | _No establecido_ | Activa el widget global de buymeacoffee. |
| `buymeacoffee.globalWidgetMessage` | _No establecido_ | Mensaje que se mostrará la primera vez que un nuevo usuario llegue al sitio. |
| `buymeacoffee.globalWidgetColor` | `#FFDD00` | Color del widget en formato hexadecimal. |
| `buymeacoffee.globalWidgetPosition` | _No establecido_ | Posición del widget, es decir, "left" o "right". |

### Ko-fi

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `kofi.identifier` | _No establecido_ | El identificador de la cuenta de kofi de destino. |
| `kofi.globalWidget` | _No establecido_ | Activa el widget global de kofi. |
| `kofi.globalWidgetText` | `"Support me"` | El texto que se muestra en el botón del widget flotante. |
| `kofi.globalWidgetBackgroundColor` | `#00B9FE` | Color de fondo del widget en formato hexadecimal. |
| `kofi.globalWidgetTextColor` | `#FFFFFF` | Color del texto del widget en formato hexadecimal. |

### Verificaciones

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `verification.google` | _No establecido_ | La cadena de verificación del sitio proporcionada por Google para incluirla en los metadatos del sitio. |
| `verification.bing` | _No establecido_ | La cadena de verificación del sitio proporcionada por Bing para incluirla en los metadatos del sitio. |
| `verification.pinterest` | _No establecido_ | La cadena de verificación del sitio proporcionada por Pinterest para incluirla en los metadatos del sitio. |
| `verification.yandex` | _No establecido_ | La cadena de verificación del sitio proporcionada por Yandex para incluirla en los metadatos del sitio. |
| `verification.fediverse` | _No establecido_ | La cuenta del fediverso que se incluye en los metadatos del sitio. Incluye el dominio del servidor en el nombre de usuario, p. ej. `@you@instanceaddress.tld`. |
<!-- prettier-ignore-end -->

### RSSNext

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `rssnext.feedId` | _No establecido_ | La cadena `feedId` proporcionada por [RSSNext/Follow](https://follow.is/) para incluirla en `rss.xml`, que te ayuda a acreditar que el feed RSS es tuyo. |
| `rssnext.userId` | _No establecido_ | La cadena `userId` proporcionada por [RSSNext/Follow](https://follow.is/) para incluirla en `rss.xml`, que te ayuda a acreditar que el feed RSS es tuyo. |

### Publicidad

| Nombre | Predeterminado | Descripción |
| ------------------------ | --------- |-------------|
| `advertisement.adsense` | _No establecido_ | Tu ID de editor de Google AdSense (p. ej. `ca-pub-1234567890abcdef`). Establece este parámetro para activar los anuncios de AdSense en tu sitio. |

### Versión

| Nombre | Predeterminado | Descripción |
| --- | --- | --- |
| `release.lookup` | `true` | Si `version="latest"` en el [shortcode `button`]({{< ref "shortcodes-layout#button" >}}) se resuelve al compilar mediante la API de GitHub o Forgejo/Gitea de `repo` (la versión más reciente, luego la etiqueta más reciente). Establécelo en `false` para compilar sin conexión. |
| `release.version` | _No establecido_ | Versión que muestra `version="latest"` cuando la consulta no devuelve nada o está desactivada. |

## Otros archivos de configuración

El tema también incluye un archivo de configuración `markup.toml`. Este archivo contiene algunos parámetros importantes que aseguran que Hugo esté correctamente configurado para generar sitios construidos con Blowfish.

Siempre asegúrate de que este archivo esté presente en el directorio de configuración y que los valores requeridos estén establecidos. No hacerlo puede causar que ciertas características funcionen incorrectamente y podría resultar en comportamiento no deseado.
