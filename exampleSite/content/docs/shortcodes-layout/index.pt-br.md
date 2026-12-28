---
title: "Shortcodes: Layout"
weight: 61
draft: false
description: "Acordeões, abas, etapas, linhas do tempo, botões e listas de artigos."
featureimage: "images/v3/shortcodes-layout.jpg"
slug: "shortcodes-layout"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentação"]
---

## Accordion

`accordion` cria um conjunto de painéis recolhíveis. Use o sub-shortcode `accordionItem` para definir cada item. Você pode controlar se vários itens podem ficar abertos ao mesmo tempo usando o parâmetro `mode`.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --------- | --------------------------------------------------------------------------------------------------- |
| `mode`       | **Opcional.** `collapse` (apenas um aberto) ou `open` (vários abertos). O padrão é `collapse`. |
| `separated`  | **Opcional.** `true` para exibir cada item como um cartão separado. O padrão é `false` (lista unida). |
<!-- prettier-ignore-end -->

Parâmetros de `accordionItem`:

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --------- | --------------------------------------------------------------------------------------------------- |
| `title`   | **Obrigatório.** Título exibido no cabeçalho do item. |
| `open`    | **Opcional.** Defina como `true` para que o item fique aberto por padrão. |
| `header`  | **Opcional.** Alias de `title`, mantido por compatibilidade com outros shortcodes. |
| `icon`    | **Opcional.** Nome do ícone a ser exibido antes do título. |
| `align`   | **Opcional.** Alinha o texto dentro do item: `left`, `center`, `right` |
<!-- prettier-ignore-end -->

**Exemplo 1: `mode="open"` (vários itens podem ficar abertos) + `separated=true`**

```md
{{</* accordion mode="open" separated=true */>}}
  {{</* accordionItem title="Exemplo de Markdown" icon="code" open=true */>}}
  Este item demonstra a renderização de Markdown:
  - **Texto em negrito**
  - Listas
  - `código inline`
  {{</* /accordionItem */>}}

  {{</* accordionItem title="Exemplo de shortcode" md=false */>}}
  Este item demonstra a renderização de shortcodes com <code>md=false</code>:
  
  {{</* alert */>}}Este é um alerta inline.{{</* /alert */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="open" separated=true >}}
  {{< accordionItem title="Exemplo de Markdown" icon="code" open=true >}}
  Este item demonstra a renderização de Markdown:
  - **Texto em negrito**
  - Listas
  - `código inline`
  {{< /accordionItem >}}

  {{< accordionItem title="Exemplo de shortcode" md=false >}}
  Este item demonstra a renderização de shortcodes com <code>md=false</code>:
  
  {{< alert >}}Este é um alerta inline.{{< /alert >}}
  {{< /accordionItem >}}
{{< /accordion >}}

**Exemplo 2: `mode="collapse"` (apenas um item aberto por vez)**

```md
{{</* accordion mode="collapse" */>}}
  {{</* accordionItem title="Primeiro item" open=true */>}}
  Este item usa Markdown com uma lista curta:
  1. Um
  2. Dois
  3. Três
  {{</* /accordionItem */>}}

  {{</* accordionItem title="Segundo item" md=false */>}}
  Este item inclui outro shortcode:
  {{</* badge */>}}Dica{{</* /badge */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="collapse" >}}
  {{< accordionItem title="Primeiro item" open=true >}}
  Este item usa Markdown com uma lista curta:
  1. Um
  2. Dois
  3. Três
  {{< /accordionItem >}}

  {{< accordionItem title="Segundo item" md=false >}}
  Este item inclui outro shortcode:
  {{< badge >}}Dica{{< /badge >}}
  {{< /accordionItem >}}
{{< /accordion >}}

## Article

`Article` incorporará um único artigo em um arquivo markdown. O `link` para o arquivo deve ser o `.RelPermalink` do arquivo a ser incorporado. Note que o shortcode não exibirá nada se estiver referenciando sua página pai. _Nota: se o seu site está em uma subpasta (ou seja, /blowfish/), você pode omitir esse caminho do link._

<!-- prettier-ignore-start -->
| Parâmetro | Descrição                                              |
| --------- | -------------------------------------------------------- |
| `link`    | **Obrigatório.** O `.RelPermalink` para o artigo alvo. |
| `showSummary` | **Opcional.** Um valor booleano indicando se deve mostrar o resumo do artigo. Se não definido, a configuração padrão do site será usada. |
| `compactSummary` | **Opcional.** Um valor booleano indicando se deve exibir o resumo em modo compacto. Padrão é false. |
<!-- prettier-ignore-end -->

**Exemplo:**

```md
{{</* article link="/docs/welcome/" showSummary=true compactSummary=true */>}}
```

{{< article link="/docs/welcome/" showSummary=true compactSummary=true >}}

## Button

`button` exibe um componente de botão estilizado que pode ser usado para destacar uma ação principal. Tem quatro variáveis opcionais: `pageRef`, `href`, `target` e `rel`. `pageRef` resolve uma referência a uma página interna usando o contexto da página atual e gera uma URL que respeita o idioma e a barra final, consistente com os menus de navegação do tema. `href` aceita qualquer URL ou caminho. Quando ambos estão definidos, `pageRef` tem prioridade.

**Exemplo:**

```md
{{</* button href="#button" target="_self" */>}}
Chamada para ação
{{</* /button */>}}
```

{{< button href="#button" target="_self" >}}
Chamada para ação
{{< /button >}}

**Exemplo usando `pageRef`:**

```md
{{</* button pageRef="docs/getting-started" */>}}
Primeiros passos
{{</* /button */>}}
```

{{< button pageRef="docs/getting-started" >}}
Primeiros passos
{{< /button >}}

**Exemplo com ícone e versão:**

Botões de download podem mostrar um ícone e um selo de versão ao lado do texto.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `icon` | **Opcional.** Nome de um ícone em `assets/icons`, por exemplo `download`, `apple` ou `microsoft`. |
| `iconPosition` | **Opcional.** `left` (padrão) ou `right`. |
| `version` | **Opcional.** Mostra um selo de versão depois do texto. Um valor fixo como `v1.2.0` é exibido como está. `latest` é resolvido durante o build: release mais recente de `repo`, depois sua tag mais recente, depois [`release.version`]({{< ref "configuration#release" >}}). Sem `version` nenhum selo é exibido. |
| `repo` | **Obrigatório para `version="latest"`**, a menos que `release.version` esteja definido. URL do repositório no GitHub, Codeberg ou outro servidor Forgejo/Gitea, por exemplo `https://github.com/owner/name`. |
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

Use `cta` para uma chamada para ação clara e acessível em documentação, páginas de destino ou conteúdo longo.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `url` | URL de destino. O padrão é `#`. |
| `label` | Texto do botão. O padrão é `Learn more`, no idioma do site. |
| `style` | `primary` (padrão) ou `outline`. |
<!-- prettier-ignore-end -->

```md
{{</* cta url="/docs/installation/" label="Comece a criar" */>}}
{{</* cta url="/docs/configuration/" label="Explore a configuração" style="outline" */>}}
```

{{< cta url="/docs/installation/" label="Comece a criar" >}}
&nbsp;
{{< cta url="/docs/configuration/" label="Explore a configuração" style="outline" >}}

## Feature grid

Crie seções de recursos refinadas e responsivas sem repetir a marcação de apresentação. Use `feature-grid` como contêiner e adicione um shortcode `feature` para cada item. A grade tem até três colunas por padrão e aceita de uma a cinco. Ela usa menos quando o espaço ao redor é estreito.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `columns` | Número máximo de colunas, opcional: `1`, `2`, `3` (padrão), `4` ou `5`. Outros valores usam o padrão `3`. |
| `icon` | Nome do ícone de um recurso. O padrão é `wand-magic-sparkles`. |
| `title` | Título do recurso. Markdown é suportado. |
| `url` | Destino opcional para o link do recurso. |
| `label` | Rótulo do link. O padrão é `Learn more`, no idioma do site. |
<!-- prettier-ignore-end -->

**Exemplo:**

```md
{{</* feature-grid columns="3" */>}}
{{</* feature icon="wand-magic-sparkles" title="Deixe com a sua cara" url="/docs/configuration/" */>}}
Comece com um padrão bem pensado e ajuste cada detalhe importante.
{{</* /feature */>}}
{{</* feature icon="file-lines" title="Publique mais rápido" url="/docs/shortcodes/" label="Ver os shortcodes" */>}}
Componha conteúdo rico com blocos pequenos e reutilizáveis.
{{</* /feature */>}}
{{</* feature icon="heart" title="Feito para pessoas" */>}}
Padrões acessíveis, layouts responsivos e modo escuro incluídos.
{{</* /feature */>}}
{{</* /feature-grid */>}}
```

{{< feature-grid >}}
{{< feature icon="wand-magic-sparkles" title="Deixe com a sua cara" url="/docs/configuration/" >}}
Comece com um padrão bem pensado e ajuste cada detalhe importante.
{{< /feature >}}
{{< feature icon="file-lines" title="Publique mais rápido" url="/docs/shortcodes/" label="Ver os shortcodes" >}}
Componha conteúdo rico com blocos pequenos e reutilizáveis.
{{< /feature >}}
{{< feature icon="heart" title="Feito para pessoas" >}}
Padrões acessíveis, layouts responsivos e modo escuro incluídos.
{{< /feature >}}
{{< /feature-grid >}}

## List

`List` exibirá uma lista de artigos recentes. Este shortcode requer um valor limite para restringir a lista. Além disso, suporta um `where` e um `value` para filtrar artigos por seus parâmetros. Note que este shortcode não exibirá sua página pai, mas ela contará para o valor limite.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `limit` | **Obrigatório.** O número de artigos recentes a exibir. |
| `title` | Título opcional para a lista, padrão é `Recent` |
| `cardView` | Visualização em cartão opcional habilitada para a lista, padrão é `false` |
| `where` | A variável a ser usada para a consulta de artigos, por exemplo `Type` |
| `value` | O valor que precisará corresponder ao parâmetro definido em `where` para a consulta de artigos, por exemplo para `where` == `Type` um valor válido poderia ser `sample` |

{{< alert >}}
Os valores `where` e `value` são usados na seguinte consulta `where .Site.RegularPages $where $value` no código do shortcode. Consulte os [docs do Hugo](https://gohugo.io/methods/page/) para saber mais sobre quais parâmetros estão disponíveis.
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

{{< list title="Amostras" cardView=true limit=6 where="Type" value="sample">}}

## Stats

Use `stats` e `stat` para apresentar métricas concisas e de alto impacto em uma grade responsiva. A grade usa até três colunas, ou até quatro com `columns="4"`, dependendo do espaço ao redor.

```md
{{</* stats */>}}
{{</* stat value="40+" label="Shortcodes" */>}}Componha páginas sem templates sob medida.{{</* /stat */>}}
{{</* stat value="100%" label="Portátil" */>}}Mantenha seu conteúdo em Markdown.{{</* /stat */>}}
{{</* stat value="0" label="Plugins obrigatórios" */>}}Comece com Hugo e Blowfish.{{</* /stat */>}}
{{</* /stats */>}}
```

{{< stats >}}
{{< stat value="40+" label="Shortcodes" >}}Componha páginas sem templates sob medida.{{< /stat >}}
{{< stat value="100%" label="Portátil" >}}Mantenha seu conteúdo em Markdown.{{< /stat >}}
{{< stat value="0" label="Plugins obrigatórios" >}}Comece com Hugo e Blowfish.{{< /stat >}}
{{< /stats >}}

## Steps

Use `steps` e `step` para onboarding, processos, roteiros e tutoriais.

```md
{{</* steps */>}}
{{</* step number="1" title="Configure o tema" */>}}Escolha um esquema de cores e um layout de página inicial.{{</* /step */>}}
{{</* step number="2" title="Escreva seu conteúdo" */>}}Use Markdown padrão e shortcodes.{{</* /step */>}}
{{</* /steps */>}}
```

{{< steps >}}
{{< step number="1" title="Configure o tema" >}}Escolha um esquema de cores e um layout de página inicial.{{< /step >}}
{{< step number="2" title="Escreva seu conteúdo" >}}Use Markdown padrão e shortcodes.{{< /step >}}
{{< /steps >}}

## Tabs

O shortcode `tabs` é comumente usado para apresentar diferentes variantes de uma etapa específica. Por exemplo, pode ser usado para mostrar como instalar o VS Code em diferentes plataformas.

| Parâmetro | Descrição |
| --- | --- |
| `group` | **Opcional.** Nome do grupo. Todas as abas com o mesmo grupo mudam juntas. |
| `default` | **Opcional.** Rótulo da aba ativa no início. Sem valor, é a primeira. |
| `label` | **Obrigatório.** O texto da aba. |
| `icon` | **Opcional.** Nome do ícone antes do rótulo. |
| `md` | **Opcional.** Processa o conteúdo como Markdown (padrão `true`). Use `md=false` se o conteúdo já for HTML. |

**Exemplo 1: Uso básico**

`````md
{{</* tabs */>}}

    {{</* tab label="Windows" */>}}
    Instalar usando Chocolatey:

    ```pwsh
    choco install vscode.install
    ```

    ou instalar usando WinGet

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
    {{</* alert */>}}Veja a [documentação](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux).{{</* /alert */>}}
    {{</* /tab */>}}

{{</* /tabs */>}}
`````

**Saída**

{{< tabs >}}

    {{< tab label="Windows" >}}
    Instalar usando Chocolatey:

    ```pwsh
    choco install vscode.install
    ```

    ou instalar usando WinGet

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
    {{< alert >}}Veja a [documentação](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux).{{< /alert >}}
    {{< /tab >}}

{{< /tabs >}}

Shortcodes aninhados funcionam com o comportamento padrão do Markdown. Por exemplo, um acordeão pode ficar dentro de uma aba sem que o HTML gerado seja processado como Markdown uma segunda vez:

`````md
{{</* tabs */>}}
{{</* tab label="Detalhes" */>}}
{{</* accordion mode="open" */>}}
{{</* accordionItem title="O que está incluído?" */>}}
- Comportamento responsivo
- Marcação acessível
{{</* /accordionItem */>}}
{{</* /accordion */>}}
{{</* /tab */>}}
{{</* /tabs */>}}
`````

{{< tabs >}}
{{< tab label="Detalhes" >}}
{{< accordion mode="open" >}}
{{< accordionItem title="O que está incluído?" >}}
- Comportamento responsivo
- Marcação acessível
{{< /accordionItem >}}
{{< /accordion >}}
{{< /tab >}}
{{< /tabs >}}

**Exemplo 2: Com grupo, padrão e ícone**

`````md
{{</* tabs group="lang" default="Python" */>}}
    {{</* tab label="JavaScript" icon="code" */>}}
    ```javascript
    console.log("Olá");
    ```
    {{</* /tab */>}}

    {{</* tab label="Python" icon="sun" */>}}
    ```python
    print("Olá")
    ```
    {{</* /tab */>}}

    {{</* tab label="Go" icon="moon" */>}}
    ```go
    fmt.Println("Olá")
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

**Saída**

{{< tabs group="lang" default="Python" >}}
    {{< tab label="JavaScript" icon="code" >}}
    ```javascript
    console.log("Olá");
    ```
    {{< /tab >}}

    {{< tab label="Python" icon="sun" >}}
    ```python
    print("Olá")
    ```
    {{< /tab >}}

    {{< tab label="Go" icon="moon" >}}
    ```go
    fmt.Println("Olá")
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

Neste exemplo, os dois grupos de abas compartilham o mesmo parâmetro `group="lang"`, então clicar em qualquer aba sincroniza ambos. O parâmetro `default="Python"` faz do Python a aba ativa no início, e `icon="code"` adiciona um ícone antes do rótulo.

## Timeline

O `timeline` cria uma linha do tempo visual que pode ser usada em diferentes casos de uso, por exemplo, experiência profissional, conquistas de um projeto, etc. O shortcode `timeline` depende do sub-shortcode `timelineItem` para definir cada item dentro da linha do tempo principal. Cada item pode ter as seguintes propriedades.

<!-- prettier-ignore-start -->
| Parâmetro   | Descrição                                  |
| ----------- | -------------------------------------------- |
| `md`        | Renderizar o conteúdo como Markdown (true/false)  |
| `icon`      | O ícone a ser usado nos visuais da linha do tempo  |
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


{{</* timelineItem icon="code" header="Outro ótimo cabeçalho" badge="data - presente" subheader="Ótimo subcabeçalho" */>}}
Com código HTML
<ul>
  <li>Café</li>
  <li>Chá</li>
  <li>Leite</li>
</ul>
{{</* /timelineItem */>}}

{{</* timelineItem icon="star" header="Shortcodes" badge="INCRÍVEL" */>}}
Com outros shortcodes
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w33" />
  <img src="gallery/02.jpg" class="grid-w33" />
  <img src="gallery/03.jpg" class="grid-w33" />
{{</* /gallery */>}}
{{</* /timelineItem */>}}

{{</* timelineItem icon="code" header="Outro ótimo cabeçalho"*/>}}
{{</* github repo="nunocoracao/blowfish" */>}}
{{</* /timelineItem */>}}

{{</* /timeline */>}}
```

{{< timeline >}}

{{< timelineItem icon="github" header="Cabeçalho" badge="Teste badge" subheader="Subcabeçalho" >}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus.
{{</ timelineItem >}}

{{< timelineItem icon="code" header="Outro ótimo cabeçalho" badge="data - presente" subheader="Ótimo subcabeçalho">}}
Com código HTML
<ul>
  <li>Café</li>
  <li>Chá</li>
  <li>Leite</li>
</ul>
{{</ timelineItem >}}

{{< timelineItem icon="star" header="Shortcodes" badge="INCRÍVEL" >}}
Com outros shortcodes
{{< gallery >}}
  <img alt="" src="gallery/01.jpg" class="grid-w33" />
  <img alt="" src="gallery/02.jpg" class="grid-w33" />
  <img alt="" src="gallery/03.jpg" class="grid-w33" />
{{< /gallery >}}
{{</ timelineItem >}}
{{< timelineItem icon="code" header="Outro ótimo cabeçalho">}}
{{< github repo="nunocoracao/blowfish" >}}
{{</ timelineItem >}}
{{</ timeline >}}
