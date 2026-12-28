---
title: "Shortcodes: Diseño"
weight: 61
draft: false
description: "Acordeones, pestañas, pasos, cronologías, botones y listas de artículos."
featureimage: "images/v3/shortcodes-layout.jpg"
slug: "shortcodes-layout"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentación"]
---

## Accordion

`accordion` crea un conjunto de paneles plegables. Usa el sub-shortcode `accordionItem` para definir cada elemento. Puedes controlar si varios elementos pueden estar abiertos al mismo tiempo mediante el parámetro `mode`.

<!-- prettier-ignore-start -->
| Parámetro | Descripción |
| --------- | --------------------------------------------------------------------------------------------------- |
| `mode`       | **Opcional.** `collapse` (solo uno abierto) u `open` (varios abiertos). Por defecto `collapse`. |
| `separated`  | **Opcional.** `true` para mostrar cada elemento como una tarjeta separada. Por defecto `false` (lista unida). |
<!-- prettier-ignore-end -->

Parámetros de `accordionItem`:

<!-- prettier-ignore-start -->
| Parámetro | Descripción |
| --------- | --------------------------------------------------------------------------------------------------- |
| `title`   | **Requerido.** Título que se muestra en la cabecera del elemento. |
| `open`    | **Opcional.** Establécelo en `true` para que el elemento esté abierto por defecto. |
| `header`  | **Opcional.** Alias de `title`, mantenido por compatibilidad con otros shortcodes. |
| `icon`    | **Opcional.** Nombre del icono a mostrar antes del título. |
| `align`   | **Opcional.** Alinea el texto dentro del elemento: `left`, `center`, `right` |
<!-- prettier-ignore-end -->

**Ejemplo 1: `mode="open"` (varios elementos pueden estar abiertos) + `separated=true`**

```md
{{</* accordion mode="open" separated=true */>}}
  {{</* accordionItem title="Ejemplo de Markdown" icon="code" open=true */>}}
  Este elemento muestra el renderizado de Markdown:
  - **Texto en negrita**
  - Listas
  - `código en línea`
  {{</* /accordionItem */>}}

  {{</* accordionItem title="Ejemplo de shortcode" md=false */>}}
  Este elemento muestra el renderizado de shortcodes con <code>md=false</code>:
  
  {{</* alert */>}}Esta es una alerta en línea.{{</* /alert */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="open" separated=true >}}
  {{< accordionItem title="Ejemplo de Markdown" icon="code" open=true >}}
  Este elemento muestra el renderizado de Markdown:
  - **Texto en negrita**
  - Listas
  - `código en línea`
  {{< /accordionItem >}}

  {{< accordionItem title="Ejemplo de shortcode" md=false >}}
  Este elemento muestra el renderizado de shortcodes con <code>md=false</code>:
  
  {{< alert >}}Esta es una alerta en línea.{{< /alert >}}
  {{< /accordionItem >}}
{{< /accordion >}}

**Ejemplo 2: `mode="collapse"` (solo un elemento abierto a la vez)**

```md
{{</* accordion mode="collapse" */>}}
  {{</* accordionItem title="Primer elemento" open=true */>}}
  Este elemento usa Markdown con una lista corta:
  1. Uno
  2. Dos
  3. Tres
  {{</* /accordionItem */>}}

  {{</* accordionItem title="Segundo elemento" md=false */>}}
  Este elemento incluye otro shortcode:
  {{</* badge */>}}Consejo{{</* /badge */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="collapse" >}}
  {{< accordionItem title="Primer elemento" open=true >}}
  Este elemento usa Markdown con una lista corta:
  1. Uno
  2. Dos
  3. Tres
  {{< /accordionItem >}}

  {{< accordionItem title="Segundo elemento" md=false >}}
  Este elemento incluye otro shortcode:
  {{< badge >}}Consejo{{< /badge >}}
  {{< /accordionItem >}}
{{< /accordion >}}

## Article

`Article` incrustará un solo artículo en un archivo markdown. El `link` al archivo debe ser el `.RelPermalink` del archivo a incrustar. Ten en cuenta que el shortcode no mostrará nada si hace referencia a su página padre. _Nota: si estás ejecutando tu sitio web en una subcarpeta (es decir, /blowfish/), puedes omitir esa ruta en el enlace._

<!-- prettier-ignore-start -->
| Parámetro | Descripción                                              |
| --------- | -------------------------------------------------------- |
| `link`    | **Requerido.** El `.RelPermalink` al artículo objetivo. |
| `showSummary` | **Opcional.** Un valor booleano que indica si mostrar el resumen del artículo. Si no se establece, se usará la configuración predeterminada del sitio. |
| `compactSummary` | **Opcional.** Un valor booleano que indica si mostrar el resumen en modo compacto. Por defecto false. |
<!-- prettier-ignore-end -->

**Ejemplo:**

```md
{{</* article link="/docs/welcome/" showSummary=true compactSummary=true */>}}
```

{{< article link="/docs/welcome/" showSummary=true compactSummary=true >}}

## Button

`button` muestra un componente de botón estilizado que puede usarse para resaltar una acción principal. Tiene cuatro variables opcionales: `pageRef`, `href`, `target` y `rel`. `pageRef` resuelve una referencia a una página interna usando el contexto de la página actual y genera una URL que tiene en cuenta el idioma y la barra final, igual que los menús de navegación del tema. `href` acepta cualquier URL o ruta. Si se definen ambas, `pageRef` tiene prioridad.

**Ejemplo:**

```md
{{</* button href="#button" target="_self" */>}}
Llamada a la acción
{{</* /button */>}}
```

{{< button href="#button" target="_self" >}}
Llamada a la acción
{{< /button >}}

**Ejemplo con `pageRef`:**

```md
{{</* button pageRef="docs/getting-started" */>}}
Primeros pasos
{{</* /button */>}}
```

{{< button pageRef="docs/getting-started" >}}
Primeros pasos
{{< /button >}}

**Ejemplo con icono y versión:**

Los botones de descarga pueden mostrar un icono y una insignia de versión junto al texto.

<!-- prettier-ignore-start -->
| Parámetro | Descripción |
| --- | --- |
| `icon` | **Opcional.** Nombre de un icono de `assets/icons`, p. ej. `download`, `apple` o `microsoft`. |
| `iconPosition` | **Opcional.** `left` (predeterminado) o `right`. |
| `version` | **Opcional.** Muestra una insignia de versión después del texto. Un valor fijo como `v1.2.0` se muestra tal cual. `latest` se resuelve al compilar: la versión más reciente de `repo`, luego su etiqueta más reciente y luego [`release.version`]({{< ref "configuration#versión" >}}). Sin `version` no se muestra ninguna insignia. |
| `repo` | **Obligatorio para `version="latest"`** salvo que `release.version` esté definido. URL del repositorio en GitHub, Codeberg u otro servidor Forgejo/Gitea, p. ej. `https://github.com/owner/name`. |
<!-- prettier-ignore-end -->

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
Descargar
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
Descargar
{{< /button >}}

## CTA button

Utiliza `cta` para una llamada a la acción clara y accesible dentro de documentación, páginas de destino o contenido extenso.

<!-- prettier-ignore-start -->
| Parámetro | Descripción |
| --- | --- |
| `url` | URL de destino. Por defecto `#`. |
| `label` | Texto del botón. Por defecto `Más información`, en el idioma del sitio. |
| `style` | `primary` (por defecto) u `outline`. |
<!-- prettier-ignore-end -->

```md
{{</* cta url="/docs/installation/" label="Empezar a construir" */>}}
{{</* cta url="/docs/configuration/" label="Explorar la configuración" style="outline" */>}}
```

{{< cta url="/docs/installation/" label="Empezar a construir" >}}
&nbsp;
{{< cta url="/docs/configuration/" label="Explorar la configuración" style="outline" >}}

## Feature grid

Crea secciones de características pulidas y adaptables sin repetir el marcado de presentación. Utiliza `feature-grid` como contenedor y añade un shortcode `feature` por cada elemento. La cuadrícula tiene hasta tres columnas por defecto y admite de una a cinco. Usa menos cuando el espacio a su alrededor es estrecho.

<!-- prettier-ignore-start -->
| Parámetro | Descripción |
| --- | --- |
| `columns` | Número máximo de columnas, opcional: `1`, `2`, `3` (por defecto), `4` o `5`. Con otros valores se usan las `3` predeterminadas. |
| `icon` | Nombre del icono de una característica. Por defecto `wand-magic-sparkles`. |
| `title` | Título de la característica. Se admite Markdown. |
| `url` | Destino opcional para el enlace de la característica. |
| `label` | Etiqueta del enlace. Por defecto `Más información`, en el idioma del sitio. |
<!-- prettier-ignore-end -->

**Ejemplo:**

```md
{{</* feature-grid columns="3" */>}}
{{</* feature icon="wand-magic-sparkles" title="Hazlo tuyo" url="/docs/configuration/" */>}}
Parte de una buena configuración predeterminada y ajusta cada detalle importante.
{{</* /feature */>}}
{{</* feature icon="file-lines" title="Publica más rápido" url="/docs/shortcodes/" label="Ver los shortcodes" */>}}
Crea contenido enriquecido con bloques pequeños y reutilizables.
{{</* /feature */>}}
{{</* feature icon="heart" title="Hecho para las personas" */>}}
Accesible por defecto, con diseños adaptables y modo oscuro incluido.
{{</* /feature */>}}
{{</* /feature-grid */>}}
```

{{< feature-grid >}}
{{< feature icon="wand-magic-sparkles" title="Hazlo tuyo" url="/docs/configuration/" >}}
Parte de una buena configuración predeterminada y ajusta cada detalle importante.
{{< /feature >}}
{{< feature icon="file-lines" title="Publica más rápido" url="/docs/shortcodes/" label="Ver los shortcodes" >}}
Crea contenido enriquecido con bloques pequeños y reutilizables.
{{< /feature >}}
{{< feature icon="heart" title="Hecho para las personas" >}}
Accesible por defecto, con diseños adaptables y modo oscuro incluido.
{{< /feature >}}
{{< /feature-grid >}}

## List

`List` mostrará una lista de artículos recientes. Este shortcode requiere un valor límite para restringir la lista. Además, soporta un `where` y un `value` para filtrar artículos por sus parámetros. Ten en cuenta que este shortcode no mostrará su página padre pero contará para el valor límite.

<!-- prettier-ignore-start -->
| Parámetro | Descripción |
| --- | --- |
| `limit` | **Requerido.** El número de artículos recientes a mostrar. |
| `title` | Título opcional para la lista, por defecto `Recent` |
| `cardView` | Vista de tarjeta opcional habilitada para la lista, por defecto `false` |
| `where` | La variable a usar para la consulta de artículos, por ejemplo `Type` |
| `value` | El valor que necesitará coincidir con el parámetro definido en `where` para la consulta de artículos, por ejemplo para `where` == `Type` un valor válido podría ser `sample` |

{{< alert >}}
Los valores `where` y `value` se usan en la siguiente consulta `where .Site.RegularPages $where $value` en el código del shortcode. Consulta los [docs de Hugo](https://gohugo.io/methods/page/) para saber más sobre qué parámetros están disponibles.
{{</ alert >}}

<!-- prettier-ignore-end -->

**Ejemplo #1:**

```md
{{</* list limit=2 */>}}
```

{{< list limit=2 >}}

**Ejemplo #2:**

```md
{{</* list title="Muestras" cardView=true limit=6 where="Type" value="sample" */>}}
```

{{< list title="Muestras" cardView=true limit=6 where="Type" value="sample">}}

## Stats

Utiliza `stats` y `stat` para presentar métricas concisas y de alto impacto en una cuadrícula adaptable. La cuadrícula usa hasta tres columnas, o hasta cuatro con `columns="4"`, según el espacio a su alrededor.

```md
{{</* stats */>}}
{{</* stat value="40+" label="Shortcodes" */>}}Crea páginas sin plantillas a medida.{{</* /stat */>}}
{{</* stat value="100%" label="Portátil" */>}}Mantén tu contenido en Markdown.{{</* /stat */>}}
{{</* stat value="0" label="Plugins necesarios" */>}}Empieza con Hugo y Blowfish.{{</* /stat */>}}
{{</* /stats */>}}
```

{{< stats >}}
{{< stat value="40+" label="Shortcodes" >}}Crea páginas sin plantillas a medida.{{< /stat >}}
{{< stat value="100%" label="Portátil" >}}Mantén tu contenido en Markdown.{{< /stat >}}
{{< stat value="0" label="Plugins necesarios" >}}Empieza con Hugo y Blowfish.{{< /stat >}}
{{< /stats >}}

## Steps

Utiliza `steps` y `step` para procesos de incorporación, flujos de trabajo, hojas de ruta y tutoriales.

```md
{{</* steps */>}}
{{</* step number="1" title="Configura el tema" */>}}Elige un esquema de colores y un diseño de página de inicio.{{</* /step */>}}
{{</* step number="2" title="Escribe tu contenido" */>}}Usa Markdown estándar y shortcodes.{{</* /step */>}}
{{</* /steps */>}}
```

{{< steps >}}
{{< step number="1" title="Configura el tema" >}}Elige un esquema de colores y un diseño de página de inicio.{{< /step >}}
{{< step number="2" title="Escribe tu contenido" >}}Usa Markdown estándar y shortcodes.{{< /step >}}
{{< /steps >}}

## Tabs

El shortcode `tabs` se usa comúnmente para presentar diferentes variantes de un paso en particular. Por ejemplo, puede usarse para mostrar cómo instalar VS Code en diferentes plataformas.

| Parámetro | Descripción |
| --- | --- |
| `group` | **Opcional.** Nombre del grupo. Todas las pestañas con el mismo grupo cambian a la vez. |
| `default` | **Opcional.** Etiqueta de la pestaña activa al principio. Sin valor es la primera. |
| `label` | **Obligatorio.** El texto de la pestaña. |
| `icon` | **Opcional.** Nombre del icono que va antes de la etiqueta. |
| `md` | **Opcional.** Procesa el contenido como Markdown (por defecto `true`). Usa `md=false` si el contenido ya es HTML. |

**Ejemplo 1: Uso básico**

`````md
{{</* tabs */>}}

    {{</* tab label="Windows" */>}}
    Instalar usando Chocolatey:

    ```pwsh
    choco install vscode.install
    ```

    o instalar usando WinGet

    ```pwsh
    winget install -e --id Microsoft.VisualStudioCode
    ```
    {{</* /tab */>}}

    {{</* tab label="macOS" */>}}
    ```bash
    brew install --cask visual-studio-code
    ```
    {{</* /tab */>}}

    {{</* tab label="Linux" */>}}
    {{</* alert */>}}Ver [documentación](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux).{{</* /alert */>}}
    {{</* /tab */>}}

{{</* /tabs */>}}
`````

**Salida**

{{< tabs >}}

    {{< tab label="Windows" >}}
    Instalar usando Chocolatey:

    ```pwsh
    choco install vscode.install
    ```

    o instalar usando WinGet

    ```pwsh
    winget install -e --id Microsoft.VisualStudioCode
    ```
    {{< /tab >}}

    {{< tab label="macOS" >}}
    ```bash
    brew install --cask visual-studio-code
    ```
    {{< /tab >}}

    {{< tab label="Linux" >}}
    {{< alert >}}Ver [documentación](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux).{{< /alert >}}
    {{< /tab >}}

{{< /tabs >}}

Los shortcodes anidados funcionan con el comportamiento Markdown predeterminado. Por ejemplo, un acordeón puede ir dentro de una pestaña sin que su HTML generado se procese como Markdown por segunda vez:

`````md
{{</* tabs */>}}
{{</* tab label="Detalles" */>}}
{{</* accordion mode="open" */>}}
{{</* accordionItem title="¿Qué incluye?" */>}}
- Comportamiento adaptable
- Marcado accesible
{{</* /accordionItem */>}}
{{</* /accordion */>}}
{{</* /tab */>}}
{{</* /tabs */>}}
`````

{{< tabs >}}
{{< tab label="Detalles" >}}
{{< accordion mode="open" >}}
{{< accordionItem title="¿Qué incluye?" >}}
- Comportamiento adaptable
- Marcado accesible
{{< /accordionItem >}}
{{< /accordion >}}
{{< /tab >}}
{{< /tabs >}}

**Ejemplo 2: Con grupo, pestaña predeterminada e icono**

`````md
{{</* tabs group="lang" default="Python" */>}}
    {{</* tab label="JavaScript" icon="code" */>}}
    ```javascript
    console.log("Hello");
    ```
    {{</* /tab */>}}

    {{</* tab label="Python" icon="sun" */>}}
    ```python
    print("Hello")
    ```
    {{</* /tab */>}}

    {{</* tab label="Go" icon="moon" */>}}
    ```go
    fmt.Println("Hello")
    ```
    {{</* /tab */>}}
{{</* /tabs */>}}

{{</* tabs group="lang" default="Python" */>}}
    {{</* tab label="JavaScript" icon="code" */>}}
    ```javascript
    const add = (a, b) => a + b;
    ```
    {{</* /tab */>}}

    {{</* tab label="Python" icon="sun" */>}}
    ```python
    def add(a, b): return a + b
    ```
    {{</* /tab */>}}

    {{</* tab label="Go" icon="moon" */>}}
    ```go
    func add(a, b int) int { return a + b }
    ```
    {{</* /tab */>}}
{{</* /tabs */>}}
`````

**Salida**

{{< tabs group="lang" default="Python" >}}
    {{< tab label="JavaScript" icon="code" >}}
    ```javascript
    console.log("Hello");
    ```
    {{< /tab >}}

    {{< tab label="Python" icon="sun" >}}
    ```python
    print("Hello")
    ```
    {{< /tab >}}

    {{< tab label="Go" icon="moon" >}}
    ```go
    fmt.Println("Hello")
    ```
    {{< /tab >}}
{{< /tabs >}}

{{< tabs group="lang" default="Python" >}}
    {{< tab label="JavaScript" icon="code" >}}
    ```javascript
    const add = (a, b) => a + b;
    ```
    {{< /tab >}}

    {{< tab label="Python" icon="sun" >}}
    ```python
    def add(a, b): return a + b
    ```
    {{< /tab >}}

    {{< tab label="Go" icon="moon" >}}
    ```go
    func add(a, b int) int { return a + b }
    ```
    {{< /tab >}}
{{< /tabs >}}

En este ejemplo, ambos grupos de pestañas comparten el mismo parámetro `group="lang"`, así que al hacer clic en cualquier pestaña se sincronizan los dos. El parámetro `default="Python"` hace que Python sea la pestaña activa al principio, e `icon="code"` añade un icono antes de la etiqueta.

## Timeline

El `timeline` crea una línea de tiempo visual que puede usarse en diferentes casos de uso, por ejemplo, experiencia profesional, logros de un proyecto, etc. El shortcode `timeline` se basa en el sub-shortcode `timelineItem` para definir cada elemento dentro de la línea de tiempo principal. Cada elemento puede tener las siguientes propiedades.

<!-- prettier-ignore-start -->
| Parámetro   | Descripción                                  |
| ----------- | -------------------------------------------- |
| `md`        | Renderizar el contenido como Markdown (true/false)  |
| `icon`      | El icono a usar en los visuales de la línea de tiempo  |
| `header`    | Encabezado para cada entrada                        |
| `badge`     | Texto a colocar dentro del badge superior derecho     |
| `subheader` | Subencabezado de la entrada                            |

<!-- prettier-ignore-end -->

**Ejemplo:**

```md
{{</* timeline */>}}

{{</* timelineItem icon="github" header="Encabezado" badge="Prueba badge" subheader="Subencabezado" */>}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus.
{{</* /timelineItem */>}}


{{</* timelineItem icon="code" header="Otro gran encabezado" badge="fecha - presente" subheader="Gran subencabezado" */>}}
Con código HTML
<ul>
  <li>Café</li>
  <li>Té</li>
  <li>Leche</li>
</ul>
{{</* /timelineItem */>}}

{{</* timelineItem icon="star" header="Shortcodes" badge="INCREÍBLE" */>}}
Con otros shortcodes
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w33" />
  <img src="gallery/02.jpg" class="grid-w33" />
  <img src="gallery/03.jpg" class="grid-w33" />
{{</* /gallery */>}}
{{</* /timelineItem */>}}

{{</* timelineItem icon="code" header="Otro gran encabezado"*/>}}
{{</* github repo="nunocoracao/blowfish" */>}}
{{</* /timelineItem */>}}

{{</* /timeline */>}}
```

{{< timeline >}}

{{< timelineItem icon="github" header="Encabezado" badge="Prueba badge" subheader="Subencabezado" >}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus.
{{</ timelineItem >}}

{{< timelineItem icon="code" header="Otro gran encabezado" badge="fecha - presente" subheader="Gran subencabezado">}}
Con código HTML
<ul>
  <li>Café</li>
  <li>Té</li>
  <li>Leche</li>
</ul>
{{</ timelineItem >}}

{{< timelineItem icon="star" header="Shortcodes" badge="INCREÍBLE" >}}
Con otros shortcodes
{{< gallery >}}
  <img alt="" src="gallery/01.jpg" class="grid-w33" />
  <img alt="" src="gallery/02.jpg" class="grid-w33" />
  <img alt="" src="gallery/03.jpg" class="grid-w33" />
{{< /gallery >}}
{{</ timelineItem >}}
{{< timelineItem icon="code" header="Otro gran encabezado">}}
{{< github repo="nunocoracao/blowfish" >}}
{{</ timelineItem >}}
{{</ timeline >}}
