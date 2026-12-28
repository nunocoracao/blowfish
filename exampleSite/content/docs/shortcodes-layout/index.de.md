---
title: "Shortcodes: Layout"
weight: 61
draft: false
description: "Akkordeons, Tabs, Schritte, Zeitleisten, Schaltflächen und Artikellisten."
featureimage: "images/v3/shortcodes-layout.jpg"
slug: "shortcodes-layout"
tags: ["shortcodes", "mermaid", "icon", "lead", "dokumentation"]
---

## Accordion

`accordion` erstellt eine Reihe von auf- und zuklappbaren Panels. Verwenden Sie den Sub-Shortcode `accordionItem`, um jedes Element zu definieren. Mit dem Parameter `mode` können Sie steuern, ob mehrere Elemente gleichzeitig geöffnet sein können.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --------- | --------------------------------------------------------------------------------------------------- |
| `mode`       | **Optional.** `collapse` (nur eines geöffnet) oder `open` (mehrere geöffnet). Standard: `collapse`. |
| `separated`  | **Optional.** `true`, um jedes Element als separate Karte anzuzeigen. Standard: `false` (verbundene Liste). |
<!-- prettier-ignore-end -->

`accordionItem`-Parameter:

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --------- | --------------------------------------------------------------------------------------------------- |
| `title`   | **Erforderlich.** Titel, der in der Kopfzeile des Elements angezeigt wird. |
| `open`    | **Optional.** Auf `true` setzen, damit das Element standardmäßig geöffnet ist. |
| `header`  | **Optional.** Alias für `title`, aus Kompatibilität mit anderen Shortcodes beibehalten. |
| `icon`    | **Optional.** Name des Symbols, das vor dem Titel angezeigt wird. |
| `align`   | **Optional.** Textausrichtung innerhalb des Elements: `left`, `center`, `right` |
<!-- prettier-ignore-end -->

**Beispiel 1: `mode="open"` (mehrere Elemente können gleichzeitig geöffnet sein) + `separated=true`**

```md
{{</* accordion mode="open" separated=true */>}}
  {{</* accordionItem title="Markdown example" icon="code" open=true */>}}
  This item demonstrates Markdown rendering:
  - **Bold text**
  - Lists
  - `inline code`
  {{</* /accordionItem */>}}

  {{</* accordionItem title="Shortcode example" md=false */>}}
  This item demonstrates shortcode rendering with <code>md=false</code>:
  
  {{</* alert */>}}This is an inline alert.{{</* /alert */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="open" separated=true >}}
  {{< accordionItem title="Markdown example" icon="code" open=true >}}
  This item demonstrates Markdown rendering:
  - **Bold text**
  - Lists
  - `inline code`
  {{< /accordionItem >}}

  {{< accordionItem title="Shortcode example" md=false >}}
  This item demonstrates shortcode rendering with <code>md=false</code>:
  
  {{< alert >}}This is an inline alert.{{< /alert >}}
  {{< /accordionItem >}}
{{< /accordion >}}

**Beispiel 2: `mode="collapse"` (nur ein Element gleichzeitig geöffnet)**

```md
{{</* accordion mode="collapse" */>}}
  {{</* accordionItem title="First item" open=true */>}}
  This item uses Markdown with a short list:
  1. One
  2. Two
  3. Three
  {{</* /accordionItem */>}}

  {{</* accordionItem title="Second item" md=false */>}}
  This item includes another shortcode:
  {{</* badge */>}}Tip{{</* /badge */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="collapse" >}}
  {{< accordionItem title="First item" open=true >}}
  This item uses Markdown with a short list:
  1. One
  2. Two
  3. Three
  {{< /accordionItem >}}

  {{< accordionItem title="Second item" md=false >}}
  This item includes another shortcode:
  {{< badge >}}Tip{{< /badge >}}
  {{< /accordionItem >}}
{{< /accordion >}}

## Article

`Article` bettet einen einzelnen Artikel in eine Markdown-Datei ein. Der `link` zur Datei sollte der `.RelPermalink` der einzubettenden Datei sein. Beachten Sie, dass der Shortcode nichts anzeigt, wenn er auf seine übergeordnete Seite verweist. _Hinweis: Wenn Sie Ihre Website in einem Unterordner wie Blowfish ausführen (z.B. /blowfish/), fügen Sie diesen Pfad bitte in den Link ein._

<!-- prettier-ignore-start -->
| Parameter | Beschreibung                                              |
| --------- | -------------------------------------------------------- |
| `link`    | **Erforderlich.** Der `.RelPermalink` zum Zielartikel. |
| `showSummary` | **Optional.** Ein boolescher Wert, der angibt, ob die Artikelzusammenfassung angezeigt werden soll. Wenn nicht gesetzt, wird die Standardkonfiguration der Website verwendet. |
| `compactSummary` | **Optional.** Ein boolescher Wert, der angibt, ob die Zusammenfassung im kompakten Modus angezeigt werden soll. Standard ist false. |
<!-- prettier-ignore-end -->

**Beispiel:**

```md
{{</* article link="/docs/welcome/" showSummary=true compactSummary=true */>}}
```

{{< article link="/docs/welcome/" showSummary=true compactSummary=true >}}

## Button

`button` gibt eine stilisierte Button-Komponente aus, die verwendet werden kann, um eine primäre Aktion hervorzuheben. Es hat drei optionale Variablen `href`, `target` und `rel`, die verwendet werden können, um die URL, das Ziel und die Beziehung des Links anzugeben.

**Beispiel:**

```md
{{</* button href="#button" target="_self" */>}}
Handlungsaufforderung
{{</* /button */>}}
```

{{< button href="#button" target="_self" >}}
Handlungsaufforderung
{{< /button >}}

**Beispiel mit Icon und Versions-Badge:**

Download-Buttons können ein Icon und ein Versions-Badge neben der Beschriftung anzeigen.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --- | --- |
| `icon` | **Optional.** Name eines Icons aus `assets/icons`, z. B. `download`, `apple` oder `microsoft`. |
| `iconPosition` | **Optional.** `left` (Standard) oder `right`. |
| `version` | **Optional.** Zeigt ein Versions-Badge nach der Beschriftung. Ein fester Wert wie `v1.2.0` wird unverändert ausgegeben. `latest` wird beim Build aufgelöst: neuestes Release von `repo`, dann sein neuester Tag, dann `params.release.version`. Ohne `version` wird kein Badge angezeigt. |
| `repo` | **Erforderlich für `version="latest"`**, sofern `release.version` nicht gesetzt ist. Repository-URL auf GitHub, Codeberg oder einem anderen Forgejo/Gitea-Server, z. B. `https://github.com/owner/name`. |
<!-- prettier-ignore-end -->

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
Download
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
Download
{{< /button >}}

## CTA button

Verwenden Sie `cta` für einen klaren, barrierefreien Call-to-Action in Dokumentationen, Landingpages oder längeren Inhalten.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --- | --- |
| `url` | Ziel-URL. Standard: `#`. |
| `label` | Beschriftung des Buttons. Standard: `Learn more`. |
| `style` | `primary` (Standard) oder `outline`. |
<!-- prettier-ignore-end -->

```md
{{</* cta url="/docs/installation/" label="Start building" */>}}
{{</* cta url="/docs/configuration/" label="Explore configuration" style="outline" */>}}
```

{{< cta url="/docs/installation/" label="Start building" >}}
&nbsp;
{{< cta url="/docs/configuration/" label="Explore configuration" style="outline" >}}

## Feature grid

Erstellen Sie ansprechende, responsive Feature-Bereiche, ohne Präsentations-Markup zu wiederholen. Verwenden Sie `feature-grid` als Container und fügen Sie für jedes Element einen `feature`-Shortcode hinzu. Das Raster verwendet auf großen Bildschirmen standardmäßig drei Spalten und kann auf vier eingestellt werden.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --- | --- |
| `columns` | Optionale Anzahl der Spalten auf großen Bildschirmen: `3` (Standard) oder `4`. |
| `icon` | Symbolname für ein Feature. Standard: `wand-magic-sparkles`. |
| `title` | Titel des Features. Markdown wird unterstützt. |
| `url` | Optionales Ziel für den Feature-Link. |
| `label` | Beschriftung des Links. Standard: `Learn more`. |
<!-- prettier-ignore-end -->

**Beispiel:**

```md
{{</* feature-grid columns="3" */>}}
{{</* feature icon="wand-magic-sparkles" title="Make it yours" url="/docs/configuration/" */>}}
Start from a thoughtful default, then adjust every meaningful detail.
{{</* /feature */>}}
{{</* feature icon="file-lines" title="Publish faster" url="/docs/shortcodes/" label="Browse shortcodes" */>}}
Compose rich content with small, reusable building blocks.
{{</* /feature */>}}
{{</* feature icon="heart" title="Built for people" */>}}
Accessible defaults, responsive layouts, and dark mode included.
{{</* /feature */>}}
{{</* /feature-grid */>}}
```

{{< feature-grid >}}
{{< feature icon="wand-magic-sparkles" title="Make it yours" url="/docs/configuration/" >}}
Start from a thoughtful default, then adjust every meaningful detail.
{{< /feature >}}
{{< feature icon="file-lines" title="Publish faster" url="/docs/shortcodes/" label="Browse shortcodes" >}}
Compose rich content with small, reusable building blocks.
{{< /feature >}}
{{< feature icon="heart" title="Built for people" >}}
Accessible defaults, responsive layouts, and dark mode included.
{{< /feature >}}
{{< /feature-grid >}}

## List

`List` zeigt eine Liste der neuesten Artikel an. Dieser Shortcode erfordert einen Grenzwert, um die Liste zu beschränken. Zusätzlich unterstützt er ein `where` und einen `value`, um Artikel nach ihren Parametern zu filtern. Beachten Sie, dass dieser Shortcode seine übergeordnete Seite nicht anzeigt, sie aber für den Grenzwert zählt.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --- | --- |
| `limit` | **Erforderlich.** Die Anzahl der anzuzeigenden neuesten Artikel. |
| `title` | Optionaler Titel für die Liste, Standard ist `Recent` |
| `cardView` | Optionale Kartenansicht für die Liste aktiviert, Standard ist `false` |
| `where` | Die Variable, die für die Abfrage von Artikeln verwendet werden soll, z.B. `Type` |
| `value` | Der Wert, der dem in `where` definierten Parameter entsprechen muss, z.B. für `where` == `Type` könnte ein gültiger Wert `sample` sein |

{{< alert >}}
Die Werte `where` und `value` werden in der folgenden Abfrage `where .Site.RegularPages $where $value` im Code des Shortcodes verwendet. Weitere Informationen zu den verfügbaren Parametern finden Sie in den [Hugo-Dokumenten](https://gohugo.io/methods/page/).
{{</ alert >}}

<!-- prettier-ignore-end -->

**Beispiel #1:**

```md
{{</* list limit=2 */>}}
```

{{< list limit=2 >}}

**Beispiel #2:**

```md
{{</* list title="Beispiele" cardView=true limit=6 where="Type" value="sample" */>}}
```

{{< list title="Samples" cardView=true limit=6 where="Type" value="sample">}}

## Stats

Verwenden Sie `stats` und `stat`, um prägnante, aussagekräftige Kennzahlen in einem responsiven Raster darzustellen. Das Raster verwendet auf großen Bildschirmen standardmäßig drei Spalten, mit `columns="4"` vier.

```md
{{</* stats */>}}
{{</* stat value="40+" label="Shortcodes" */>}}Compose pages without bespoke templates.{{</* /stat */>}}
{{</* stat value="100%" label="Portable" */>}}Keep your content in Markdown.{{</* /stat */>}}
{{</* stat value="0" label="Required plugins" */>}}Start with Hugo and Blowfish.{{</* /stat */>}}
{{</* /stats */>}}
```

{{< stats >}}
{{< stat value="40+" label="Shortcodes" >}}Compose pages without bespoke templates.{{< /stat >}}
{{< stat value="100%" label="Portable" >}}Keep your content in Markdown.{{< /stat >}}
{{< stat value="0" label="Required plugins" >}}Start with Hugo and Blowfish.{{< /stat >}}
{{< /stats >}}

## Steps

Verwenden Sie `steps` und `step` für Onboarding, Prozesse, Roadmaps und Tutorials.

```md
{{</* steps */>}}
{{</* step number="1" title="Configure the theme" */>}}Choose a colour scheme and homepage layout.{{</* /step */>}}
{{</* step number="2" title="Write your content" */>}}Use standard Markdown and shortcodes.{{</* /step */>}}
{{</* /steps */>}}
```

{{< steps >}}
{{< step number="1" title="Configure the theme" >}}Choose a colour scheme and homepage layout.{{< /step >}}
{{< step number="2" title="Write your content" >}}Use standard Markdown and shortcodes.{{< /step >}}
{{< /steps >}}

## Tabs

Der `tabs`-Shortcode wird häufig verwendet, um verschiedene Varianten eines bestimmten Schritts zu präsentieren. Zum Beispiel kann er verwendet werden, um zu zeigen, wie VS Code auf verschiedenen Plattformen installiert wird.

| Parameter | Beschreibung |
| --- | --- |
| `group` | **Optional.** Gruppenname. Alle Tabs mit demselben Gruppennamen wechseln gemeinsam. |
| `default` | **Optional.** Beschriftung des Tabs, der zuerst aktiv ist. Ohne Wert ist es der erste. |
| `label` | **Erforderlich.** Der Text auf dem Tab. |
| `icon` | **Optional.** Name des Symbols vor der Beschriftung. |
| `md` | **Optional.** Den Inhalt als Markdown rendern (Standard `true`). Verwende `md=false`, wenn der Inhalt bereits HTML ist. |

**Beispiel**

`````md
{{</* tabs */>}}

    {{</* tab label="Windows" */>}}
    Installation mit Chocolatey:

    ```pwsh
    choco install vscode.install
    ```

    oder Installation mit WinGet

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
    Siehe [Dokumentation](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux).
    {{</* /tab */>}}

{{</* /tabs */>}}
`````

**Ausgabe**

{{< tabs >}}

    {{< tab label="Windows" >}}
    Installation mit Chocolatey:

    ```pwsh
    choco install vscode.install
    ```

    oder Installation mit WinGet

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
    Siehe [Dokumentation](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux).
    {{< /tab >}}

{{< /tabs >}}

## Timeline

Die `timeline` erstellt eine visuelle Zeitleiste, die für verschiedene Anwendungsfälle verwendet werden kann, z.B. berufliche Erfahrung, Projektmeilensteine usw. Der `timeline`-Shortcode basiert auf dem `timelineItem`-Unter-Shortcode, um jedes Element innerhalb der Hauptzeitleiste zu definieren. Jedes Element kann die folgenden Eigenschaften haben.

<!-- prettier-ignore-start -->
| Parameter   | Beschreibung                                  |
| ----------- | -------------------------------------------- |
| `md`        | Inhalt als Markdown rendern (true/false)  |
| `icon`      | Das Symbol, das in den Zeitleisten-Visuals verwendet werden soll  |
| `header`    | Überschrift für jeden Eintrag                        |
| `badge`     | Text, der im Badge oben rechts platziert werden soll     |
| `subheader` | Unterüberschrift des Eintrags                            |

<!-- prettier-ignore-end -->

**Beispiel:**

```md
{{</* timeline */>}}

{{</* timelineItem icon="github" header="Überschrift" badge="Badge-Test" subheader="Unterüberschrift" */>}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus.
{{</* /timelineItem */>}}


{{</* timelineItem icon="code" header="Eine weitere großartige Überschrift" badge="Datum - heute" subheader="Großartige Unterüberschrift" */>}}
Mit HTML-Code
<ul>
  <li>Kaffee</li>
  <li>Tee</li>
  <li>Milch</li>
</ul>
{{</* /timelineItem */>}}

{{</* timelineItem icon="star" header="Shortcodes" badge="FANTASTISCH" */>}}
Mit anderen Shortcodes
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w33" />
  <img src="gallery/02.jpg" class="grid-w33" />
  <img src="gallery/03.jpg" class="grid-w33" />
{{</* /gallery */>}}
{{</* /timelineItem */>}}

{{</* timelineItem icon="code" header="Eine weitere großartige Überschrift"*/>}}
{{</* github repo="nunocoracao/blowfish" */>}}
{{</* /timelineItem */>}}

{{</* /timeline */>}}
```

{{< timeline >}}

{{< timelineItem icon="github" header="header" badge="badge test" subheader="subheader" >}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus.
{{</ timelineItem >}}

{{< timelineItem icon="code" header="Another Awesome Header" badge="date - present" subheader="Awesome Subheader">}}
Mit HTML-Code
<ul>
  <li>Kaffee</li>
  <li>Tee</li>
  <li>Milch</li>
</ul>
{{</ timelineItem >}}

{{< timelineItem icon="star" header="Shortcodes" badge="AWESOME" >}}
Mit anderen Shortcodes
{{< gallery >}}
  <img alt="" src="gallery/01.jpg" class="grid-w33" />
  <img alt="" src="gallery/02.jpg" class="grid-w33" />
  <img alt="" src="gallery/03.jpg" class="grid-w33" />
{{< /gallery >}}
{{</ timelineItem >}}
{{< timelineItem icon="code" header="Another Awesome Header">}}
{{< github repo="nunocoracao/blowfish" >}}
{{</ timelineItem >}}
{{</ timeline >}}
