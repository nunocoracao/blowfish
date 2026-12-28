---
title: "Shortcodes: Layout"
weight: 61
draft: false
description: "Acordeões, separadores, etapas, cronologias, botões e listas de artigos."
featureimage: "images/v3/shortcodes-layout.jpg"
slug: "shortcodes-layout"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentação"]
---

## Accordion

`accordion` cria um conjunto de painéis expansíveis. Utilize o sub-shortcode `accordionItem` para definir cada item. Pode controlar se vários itens podem estar abertos ao mesmo tempo através do parâmetro `mode`.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --------- | --------------------------------------------------------------------------------------------------- |
| `mode`       | **Opcional.** `collapse` (apenas um aberto) ou `open` (vários abertos). A predefinição é `collapse`. |
| `separated`  | **Opcional.** `true` para mostrar cada item como um cartão separado. A predefinição é `false` (lista unida). |
<!-- prettier-ignore-end -->

Parâmetros de `accordionItem`:

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --------- | --------------------------------------------------------------------------------------------------- |
| `title`   | **Obrigatório.** Título mostrado no cabeçalho do item. |
| `open`    | **Opcional.** Defina como `true` para que o item esteja aberto por predefinição. |
| `header`  | **Opcional.** Alias de `title`, mantido por compatibilidade com outros shortcodes. |
| `icon`    | **Opcional.** Nome do ícone a mostrar antes do título. |
| `align`   | **Opcional.** Alinha o texto dentro do item: `left`, `center`, `right` |
<!-- prettier-ignore-end -->

**Exemplo 1: `mode="open"` (vários itens podem estar abertos) + `separated=true`**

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

**Exemplo 2: `mode="collapse"` (apenas um item aberto de cada vez)**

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

`Article` incorporará um único artigo num ficheiro markdown. O `link` para o ficheiro deve ser o `.RelPermalink` do ficheiro a incorporar. Note que o shortcode não apresentará nada se estiver a referenciar a sua página pai. _Nota: se está a executar o seu site numa subpasta como o Blowfish (ou seja, /blowfish/), inclua esse caminho no link._

<!-- prettier-ignore-start -->
| Parâmetro | Descrição                                              |
| --------- | -------------------------------------------------------- |
| `link`    | **Obrigatório.** O `.RelPermalink` para o artigo alvo. |
| `showSummary` | **Opcional.** Um valor booleano que indica se deve mostrar o resumo do artigo. Se não definido, a configuração predefinida do site será utilizada. |
| `compactSummary` | **Opcional.** Um valor booleano que indica se deve apresentar o resumo em modo compacto. Predefinição é false. |
<!-- prettier-ignore-end -->

**Exemplo:**

```md
{{</* article link="/docs/welcome/" showSummary=true compactSummary=true */>}}
```

{{< article link="/docs/welcome/" showSummary=true compactSummary=true >}}

## Button

`button` apresenta um componente de botão estilizado que pode ser utilizado para destacar uma ação principal. Tem três variáveis opcionais `href`, `target` e `rel` que podem ser utilizadas para especificar o URL, o destino e a relação do link.

**Exemplo:**

```md
{{</* button href="#button" target="_self" */>}}
Chamada para ação
{{</* /button */>}}
```

{{< button href="#button" target="_self" >}}
Chamada para ação
{{< /button >}}

**Exemplo com ícone e versão:**

Os botões de transferência podem mostrar um ícone e um distintivo de versão ao lado do texto.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `icon` | **Opcional.** Nome de um ícone em `assets/icons`, por exemplo `download`, `apple` ou `microsoft`. |
| `iconPosition` | **Opcional.** `left` (predefinição) ou `right`. |
| `version` | **Opcional.** Mostra um distintivo de versão a seguir ao texto. Um valor fixo como `v1.2.0` é apresentado tal como está. `latest` é resolvido na compilação: release mais recente de `repo`, depois a sua tag mais recente, depois `params.release.version`. Sem `version` não é apresentado nenhum distintivo. |
| `repo` | **Obrigatório para `version="latest"`**, a não ser que `release.version` esteja definido. URL do repositório no GitHub, Codeberg ou noutro servidor Forgejo/Gitea, por exemplo `https://github.com/owner/name`. |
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

Utilize `cta` para uma chamada para ação clara e acessível em documentação, páginas de destino ou conteúdo longo.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `url` | URL de destino. A predefinição é `#`. |
| `label` | Texto do botão. A predefinição é `Learn more`. |
| `style` | `primary` (predefinição) ou `outline`. |
<!-- prettier-ignore-end -->

```md
{{</* cta url="/docs/installation/" label="Start building" */>}}
{{</* cta url="/docs/configuration/" label="Explore configuration" style="outline" */>}}
```

{{< cta url="/docs/installation/" label="Start building" >}}
&nbsp;
{{< cta url="/docs/configuration/" label="Explore configuration" style="outline" >}}

## Feature grid

Crie secções de funcionalidades refinadas e responsivas sem repetir a marcação de apresentação. Utilize `feature-grid` como contentor e adicione um shortcode `feature` para cada item. A grelha usa três colunas em ecrãs grandes por predefinição e pode ser configurada para quatro.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `columns` | Número opcional de colunas em ecrãs grandes: `3` (predefinição) ou `4`. |
| `icon` | Nome do ícone de uma funcionalidade. A predefinição é `wand-magic-sparkles`. |
| `title` | Título da funcionalidade. Markdown é suportado. |
| `url` | Destino opcional para a ligação da funcionalidade. |
| `label` | Etiqueta da ligação. A predefinição é `Learn more`. |
<!-- prettier-ignore-end -->

**Exemplo:**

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

`List` apresentará uma lista de artigos recentes. Este shortcode requer um valor limite para restringir a lista. Além disso, suporta um `where` e um `value` para filtrar artigos pelos seus parâmetros. Note que este shortcode não apresentará a sua página pai, mas ela contará para o valor limite.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `limit` | **Obrigatório.** O número de artigos recentes a apresentar. |
| `title` | Título opcional para a lista, predefinição é `Recent` |
| `cardView` | Visualização em cartão opcional ativada para a lista, predefinição é `false` |
| `where` | A variável a utilizar para a consulta de artigos, por exemplo `Type` |
| `value` | O valor que precisará corresponder ao parâmetro definido em `where` para a consulta de artigos, por exemplo para `where` == `Type` um valor válido poderia ser `sample` |

{{< alert >}}
Os valores `where` e `value` são utilizados na seguinte consulta `where .Site.RegularPages $where $value` no código do shortcode. Consulte os [docs do Hugo](https://gohugo.io/methods/page/) para saber mais sobre quais parâmetros estão disponíveis.
{{</ alert >}}

<!-- prettier-ignore-end -->

**Exemplo #1:**

```md
{{</* list limit=2 */>}}
```

{{< list limit=2 >}}

**Exemplo #2:**

```md
{{</* list title="Amostras" cardView=true limit=6 where="Type" value="sample" */>}}
```

{{< list title="Samples" cardView=true limit=6 where="Type" value="sample">}}

## Stats

Utilize `stats` e `stat` para apresentar métricas concisas e de alto impacto numa grelha responsiva. A grelha usa três colunas em ecrãs grandes por predefinição, ou quatro com `columns="4"`.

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

Utilize `steps` e `step` para onboarding, processos, roteiros e tutoriais.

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

O shortcode `tabs` é comummente utilizado para apresentar diferentes variantes de uma etapa específica. Por exemplo, pode ser utilizado para mostrar como instalar o VS Code em diferentes plataformas.

| Parâmetro | Descrição |
| --- | --- |
| `group` | **Opcional.** Nome do grupo. Todos os separadores com o mesmo grupo mudam em conjunto. |
| `default` | **Opcional.** Etiqueta do separador ativo no início. Sem valor, é o primeiro. |
| `label` | **Obrigatório.** O texto do separador. |
| `icon` | **Opcional.** Nome do ícone antes da etiqueta. |
| `md` | **Opcional.** Processa o conteúdo como Markdown (predefinição `true`). Utilize `md=false` se o conteúdo já for HTML. |

**Exemplo**

`````md
{{</* tabs */>}}

    {{</* tab label="Windows" */>}}
    Instalar utilizando Chocolatey:

    ```pwsh
    choco install vscode.install
    ```

    ou instalar utilizando WinGet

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
    Consulte a [documentação](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux).
    {{</* /tab */>}}

{{</* /tabs */>}}
`````

**Saída**

{{< tabs >}}

    {{< tab label="Windows" >}}
    Instalar utilizando Chocolatey:

    ```pwsh
    choco install vscode.install
    ```

    ou instalar utilizando WinGet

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
    Consulte a [documentação](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux).
    {{< /tab >}}

{{< /tabs >}}

## Timeline

O `timeline` cria uma linha temporal visual que pode ser utilizada em diferentes casos de uso, por exemplo, experiência profissional, conquistas de um projeto, etc. O shortcode `timeline` depende do sub-shortcode `timelineItem` para definir cada item dentro da linha temporal principal. Cada item pode ter as seguintes propriedades.

<!-- prettier-ignore-start -->
| Parâmetro   | Descrição                                  |
| ----------- | -------------------------------------------- |
| `md`        | Renderizar o conteúdo como Markdown (true/false)  |
| `icon`      | O ícone a utilizar nos visuais da linha temporal  |
| `header`    | Cabeçalho para cada entrada                        |
| `badge`     | Texto para colocar dentro do badge superior direito     |
| `subheader` | Subcabeçalho da entrada                            |

<!-- prettier-ignore-end -->

**Exemplo:**

```md
{{</* timeline */>}}

{{</* timelineItem icon="github" header="Cabeçalho" badge="Teste badge" subheader="Subcabeçalho" */>}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus.
{{</* /timelineItem */>}}


{{</* timelineItem icon="code" header="Outro excelente cabeçalho" badge="data - presente" subheader="Excelente subcabeçalho" */>}}
Com código HTML
<ul>
  <li>Café</li>
  <li>Chá</li>
  <li>Leite</li>
</ul>
{{</* /timelineItem */>}}

{{</* timelineItem icon="star" header="Shortcodes" badge="FANTÁSTICO" */>}}
Com outros shortcodes
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w33" />
  <img src="gallery/02.jpg" class="grid-w33" />
  <img src="gallery/03.jpg" class="grid-w33" />
{{</* /gallery */>}}
{{</* /timelineItem */>}}

{{</* timelineItem icon="code" header="Outro excelente cabeçalho"*/>}}
{{</* github repo="nunocoracao/blowfish" */>}}
{{</* /timelineItem */>}}

{{</* /timeline */>}}
```

{{< timeline >}}

{{< timelineItem icon="github" header="header" badge="badge test" subheader="subheader" >}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus.
{{</ timelineItem >}}

{{< timelineItem icon="code" header="Another Awesome Header" badge="date - present" subheader="Awesome Subheader">}}
Com código HTML
<ul>
  <li>Café</li>
  <li>Chá</li>
  <li>Leite</li>
</ul>
{{</ timelineItem >}}

{{< timelineItem icon="star" header="Shortcodes" badge="AWESOME" >}}
Com outros shortcodes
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
