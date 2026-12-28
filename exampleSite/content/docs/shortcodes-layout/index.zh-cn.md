---
title: "简码：布局"
weight: 61
draft: false
description: "手风琴、标签页、步骤、时间线、按钮和文章列表。"
featureimage: "images/v3/shortcodes-layout.jpg"
slug: "shortcodes-layout"
tags: ["简码", "mermaid", "图标", "lead", "docs"]
---

## 手风琴

`accordion` 可以创建一组可折叠的面板。使用 `accordionItem` 子简码定义每个条目。您可以通过 `mode` 参数控制是否允许多个条目同时展开。

<!-- prettier-ignore-start -->
| 参数 | 功能 |
| --------- | --------------------------------------------------------------------------------------------------- |
| `mode`       | **可选** `collapse`(单个展开)或 `open`(多个展开)。默认为 `collapse`。 |
| `separated`  | **可选** `true` 时每个条目显示为独立卡片。默认为 `false`(连接列表)。 |
<!-- prettier-ignore-end -->

`accordionItem` 参数:

<!-- prettier-ignore-start -->
| 参数 | 功能 |
| --------- | --------------------------------------------------------------------------------------------------- |
| `title`   | **必填** 条目标题栏中显示的标题。 |
| `open`    | **可选** 设置为 `true` 可使该条目默认展开。 |
| `header`  | **可选** `title` 的别名,为与其他简码兼容而保留。 |
| `icon`    | **可选** 显示在标题前的图标名称。 |
| `align`   | **可选** 条目内文本的对齐方式:`left`、`center`、`right` |
<!-- prettier-ignore-end -->

**例1:** `mode="open"`(多个条目可同时展开)+ `separated=true`

```md
{{</* accordion mode="open" separated=true */>}}
  {{</* accordionItem title="Markdown 示例" icon="code" open=true */>}}
  此条目演示 Markdown 渲染：
  - **粗体文本**
  - 列表
  - `行内代码`
  {{</* /accordionItem */>}}

  {{</* accordionItem title="简码示例" md=false */>}}
  此条目演示使用 <code>md=false</code> 渲染简码：
  
  {{</* alert */>}}这是一个行内提示。{{</* /alert */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="open" separated=true >}}
  {{< accordionItem title="Markdown 示例" icon="code" open=true >}}
  此条目演示 Markdown 渲染：
  - **粗体文本**
  - 列表
  - `行内代码`
  {{< /accordionItem >}}

  {{< accordionItem title="简码示例" md=false >}}
  此条目演示使用 <code>md=false</code> 渲染简码：
  
  {{< alert >}}这是一个行内提示。{{< /alert >}}
  {{< /accordionItem >}}
{{< /accordion >}}

**例2:** `mode="collapse"`(同一时间仅展开一个条目)

```md
{{</* accordion mode="collapse" */>}}
  {{</* accordionItem title="第一项" open=true */>}}
  此条目使用 Markdown 编写了一个简短列表：
  1. 一
  2. 二
  3. 三
  {{</* /accordionItem */>}}

  {{</* accordionItem title="第二项" md=false */>}}
  此条目包含另一个简码：
  {{</* badge */>}}提示{{</* /badge */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="collapse" >}}
  {{< accordionItem title="第一项" open=true >}}
  此条目使用 Markdown 编写了一个简短列表：
  1. 一
  2. 二
  3. 三
  {{< /accordionItem >}}

  {{< accordionItem title="第二项" md=false >}}
  此条目包含另一个简码：
  {{< badge >}}提示{{< /badge >}}
  {{< /accordionItem >}}
{{< /accordion >}}

## 文章嵌入

`Article` 将把一篇文章嵌入到一个 markdown 文件中。 参数中的 `link`应该是要嵌入的文件的 `.RelPermalink`。请注意，如果简码引用其父级文件，则它不会显示任何内容。 _注意：如果您在子文件夹（例如 /blowfish/）中运行网站，链接中可以省略该路径。_

<!-- prettier-ignore-start -->
| 参数   | 功能                                  |
| ------ | ------------------------------------- |
| `link` | **必填** 要嵌入文章的 `.RelPermalink` |
| `showSummary` | **可选** 布尔值，指示是否显示文章摘要。如果未设置，将使用站点的默认配置。 |
| `compactSummary` | **可选** 布尔值，指示是否以紧凑模式显示摘要。默认为 false。 |
<!-- prettier-ignore-end -->

**例如：**

```md
{{</* article link="/docs/welcome/" showSummary=true compactSummary=true */>}}
```

{{< article link="/docs/welcome/" showSummary=true compactSummary=true >}}

## 按钮

`button` 输出一个样式化的按钮组件，可用于突出显示主要操作。它有四个可选变量 `pageRef`、`href`、`target` 和 `rel`。`pageRef` 会根据当前页面上下文解析内部页面引用，生成的 URL 会考虑语言和末尾斜杠，与主题的导航菜单保持一致。`href` 接受任何 URL 或路径。两者同时设置时，以 `pageRef` 为准。

**例如：**

```md
{{</* button href="#按钮" target="_self" */>}}
立即行动
{{</* /button */>}}
```

{{< button href="#按钮" target="_self" >}}
立即行动
{{< /button >}}

**使用 `pageRef` 的示例：**

```md
{{</* button pageRef="docs/getting-started" */>}}
开始使用
{{</* /button */>}}
```

{{< button pageRef="docs/getting-started" >}}
开始使用
{{< /button >}}

**带图标和版本号的示例：**

下载按钮可以在文字旁显示图标和版本徽章。

<!-- prettier-ignore-start -->
| 参数 | 描述 |
| --- | --- |
| `icon` | **可选。** `assets/icons` 中的图标名称，例如 `download`、`apple` 或 `microsoft`。 |
| `iconPosition` | **可选。** `left`（默认）或 `right`。 |
| `version` | **可选。** 在文字后显示版本徽章。固定值（如 `v1.2.0`）按原样显示。`latest` 在构建时解析：先取 `repo` 的最新发布，再取最新标签，最后使用 [`release.version`]({{< ref "configuration#release" >}})。不设置 `version` 时不显示徽章。 |
| `repo` | **使用 `version="latest"` 时必填**，除非已设置 `release.version`。GitHub、Codeberg 或其他 Forgejo/Gitea 服务器上的仓库 URL，例如 `https://github.com/owner/name`。 |
<!-- prettier-ignore-end -->

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
下载
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
下载
{{< /button >}}

## CTA 按钮

使用 `cta` 可以在文档、落地页或长篇内容中添加清晰、无障碍的行动号召按钮。

<!-- prettier-ignore-start -->
| 参数 | 功能 |
| --- | --- |
| `url` | 目标 URL。默认为 `#`。 |
| `label` | 按钮文字。默认为网站语言对应的 `Learn more`。 |
| `style` | `primary`(默认)或 `outline`。 |
<!-- prettier-ignore-end -->

```md
{{</* cta url="/docs/installation/" label="开始构建" */>}}
{{</* cta url="/docs/configuration/" label="了解配置" style="outline" */>}}
```

{{< cta url="/docs/installation/" label="开始构建" >}}
&nbsp;
{{< cta url="/docs/configuration/" label="了解配置" style="outline" >}}

## 功能网格

无需重复编写展示用的标记,即可构建精致、响应式的功能介绍区块。使用 `feature-grid` 作为容器,然后为每个条目添加一个 `feature` 简码。网格默认最多三列，可设置为一到五列。周围空间较窄时，列数会减少。

<!-- prettier-ignore-start -->
| 参数 | 功能 |
| --- | --- |
| `columns` | 可选的最大列数：`1`、`2`、`3`（默认）、`4` 或 `5`。其他值会使用默认的 `3`。 |
| `icon` | 功能的图标名称。默认为 `wand-magic-sparkles`。 |
| `title` | 功能标题。支持 Markdown。 |
| `url` | 功能链接的可选目标地址。 |
| `label` | 链接文字。默认为网站语言对应的 `Learn more`。 |
<!-- prettier-ignore-end -->

**例:**

```md
{{</* feature-grid columns="3" */>}}
{{</* feature icon="wand-magic-sparkles" title="打造你的风格" url="/docs/configuration/" */>}}
从贴心的默认配置开始，再调整每一个重要细节。
{{</* /feature */>}}
{{</* feature icon="file-lines" title="更快地发布" url="/docs/shortcodes/" label="浏览简码" */>}}
用小巧、可复用的组件创作丰富的内容。
{{</* /feature */>}}
{{</* feature icon="heart" title="以人为本" */>}}
内置无障碍默认配置、响应式布局和深色模式。
{{</* /feature */>}}
{{</* /feature-grid */>}}
```

{{< feature-grid >}}
{{< feature icon="wand-magic-sparkles" title="打造你的风格" url="/docs/configuration/" >}}
从贴心的默认配置开始，再调整每一个重要细节。
{{< /feature >}}
{{< feature icon="file-lines" title="更快地发布" url="/docs/shortcodes/" label="浏览简码" >}}
用小巧、可复用的组件创作丰富的内容。
{{< /feature >}}
{{< feature icon="heart" title="以人为本" >}}
内置无障碍默认配置、响应式布局和深色模式。
{{< /feature >}}
{{< /feature-grid >}}

## 列表

`List` 将显示最近文章的列表。此简码需要一个限制值来约束列表。此外，它还支持输入 `where` 和 `value` ，以便按参数过滤文章。请注意，此简码不会显示其父页面，但会计入限制值。

<!-- prettier-ignore-start -->
| 参数 | 功能 |
| --- | --- |
| `limit`    | **必填** 要显示的最近文章数量。                                                                        |
| `title`    | **可选** 列表标题，默认为 `Recent`                                                                     |
| `cardView` | **可选** 列表启用卡片视图，默认为 `false`                                                              |
| `where`    | 用于筛选文章的变量，例如 `Type`                                                                        |
| `value`    | 需要与 `where` 中定义的参数匹配的值，以进行文章查询，例如对于 `where` == `Type`，可以找到文章 `sample` |

{{< alert >}}
`where` 和 `value` 值用于简码中进行以下格式的查询 `where .Site.RegularPages $where $value` 。检查 [Hugo 文档](https://gohugo.io/methods/page/) 以了解有关可用参数的更多信息。
{{</ alert >}}

<!-- prettier-ignore-end -->

**例 1:**

```md
{{</* list limit=2 */>}}
```

{{< list limit=2 >}}

**例 2:**

```md
{{</* list title="示例" cardView=true limit=6 where="Type" value="sample" */>}}
```

{{< list title="示例" cardView=true limit=6 where="Type" value="sample">}}

## 统计数据

使用 `stats` 和 `stat` 可以在响应式网格中展示简洁、醒目的指标数据。网格最多三列，使用 `columns="4"` 时最多四列，具体取决于周围的空间。

```md
{{</* stats */>}}
{{</* stat value="40+" label="简码" */>}}无需定制模板即可创作页面。{{</* /stat */>}}
{{</* stat value="100%" label="可移植" */>}}内容始终保存为 Markdown。{{</* /stat */>}}
{{</* stat value="0" label="必需插件" */>}}有 Hugo 和 Blowfish 就能开始。{{</* /stat */>}}
{{</* /stats */>}}
```

{{< stats >}}
{{< stat value="40+" label="简码" >}}无需定制模板即可创作页面。{{< /stat >}}
{{< stat value="100%" label="可移植" >}}内容始终保存为 Markdown。{{< /stat >}}
{{< stat value="0" label="必需插件" >}}有 Hugo 和 Blowfish 就能开始。{{< /stat >}}
{{< /stats >}}

## 步骤

使用 `steps` 和 `step` 来展示入门引导、流程、路线图和教程。

```md
{{</* steps */>}}
{{</* step number="1" title="配置主题" */>}}选择配色方案和主页布局。{{</* /step */>}}
{{</* step number="2" title="撰写内容" */>}}使用标准 Markdown 和简码。{{</* /step */>}}
{{</* /steps */>}}
```

{{< steps >}}
{{< step number="1" title="配置主题" >}}选择配色方案和主页布局。{{< /step >}}
{{< step number="2" title="撰写内容" >}}使用标准 Markdown 和简码。{{< /step >}}
{{< /steps >}}

## Tabs

`tabs` 简码常用于呈现某个步骤的不同变体。例如，可用于展示在不同平台上安装 VS Code 的方式。

| 参数        | 描述                                      |
| --------- | --------------------------------------- |
| `group`   | **可选。** 用于同步切换标签页的组名。具有相同组名的所有标签页将一起切换。 |
| `default` | **可选。** 默认激活的标签页的标签。如果未设置，默认激活第一个标签页。   |
| `label`   | **必填。** 显示在标签按钮上的文本标签。                  |
| `icon`    | **可选。** 在标签前显示的图标名称。                    |
| `md`      | **可选。** 将内容按 Markdown 渲染（默认 `true`）。内容已是 HTML 时使用 `md=false`。 |

**示例 1：基本用法**

````md
{{</* tabs */>}}

    {{</* tab label="Windows" */>}}
    使用 Chocolatey 安装:

    ```pwsh
    choco install vscode.install
    ```

    或使用 WinGet 安装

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
    {{</* alert */>}}参见[文档](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux)。{{</* /alert */>}}
    {{</* /tab */>}}

{{</* /tabs */>}}
````

**输出**

{{< tabs >}}

    {{< tab label="Windows" >}}
    使用 Chocolatey 安装:

    ```pwsh
    choco install vscode.install
    ```

    或使用 WinGet 安装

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
    {{< alert >}}参见[文档](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux)。{{< /alert >}}
    {{< /tab >}}

{{< /tabs >}}

默认的 Markdown 模式支持嵌套简码。例如，可以在标签页中放置手风琴，其生成的 HTML 不会被再次当作 Markdown 渲染：

`````md
{{</* tabs */>}}
{{</* tab label="详情" */>}}
{{</* accordion mode="open" */>}}
{{</* accordionItem title="包含哪些内容？" */>}}
- 响应式行为
- 无障碍标记
{{</* /accordionItem */>}}
{{</* /accordion */>}}
{{</* /tab */>}}
{{</* /tabs */>}}
`````

{{< tabs >}}
{{< tab label="详情" >}}
{{< accordion mode="open" >}}
{{< accordionItem title="包含哪些内容？" >}}
- 响应式行为
- 无障碍标记
{{< /accordionItem >}}
{{< /accordion >}}
{{< /tab >}}
{{< /tabs >}}

**示例 2：使用 Group、Default 和 Icon**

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

**输出**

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

在这个示例中，两个标签组都使用了相同的 `group="lang"` 参数，因此点击任意一个标签时，两个标签组都会同步切换。`default="Python"` 参数用于指定 Python 为初始激活的标签，而 `icon="code"` 会在每个标签标题前添加一个图标。

## 时间线

`timeline` 创建了一个可视化时间线，用于展示专业经验、项目成就等。 `timeline` 简码依赖于 `timelineItem` 子简码来定义主时间线中的每个项目。每个项目可以具有以下属性。

<!-- prettier-ignore-start -->
| 参数        | 功能                                |
| ----------- | ----------------------------------- |
| `md`        | 将内容渲染为 Markdown (true/false)  |
| `icon`      | 要在时间线中使用的图标              |
| `header`    | 每个条目的标题                      |
| `badge`     | 放置在右上角徽章内的文本            |
| `subheader` | 每个条目的副标题                    |

<!-- prettier-ignore-end -->

**例如：**

```md
{{</* timeline */>}}

{{</* timelineItem icon="github" header="标题" badge="徽章测试" subheader="副标题" */>}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus. 
{{</* /timelineItem */>}}


{{</* timelineItem icon="code" header="另一个精彩的标题" badge="日期 - 至今" subheader="精彩的副标题" */>}}
使用 HTML 代码
<ul>
  <li>咖啡</li>
  <li>茶</li>
  <li>牛奶</li>
</ul>
{{</* /timelineItem */>}}

{{</* timelineItem icon="star" header="简码" badge="超赞" */>}}
使用其他简码
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w33" />
  <img src="gallery/02.jpg" class="grid-w33" />
  <img src="gallery/03.jpg" class="grid-w33" />
{{</* /gallery */>}}
{{</* /timelineItem */>}}

{{</* timelineItem icon="code" header="另一个精彩的标题"*/>}}
{{</* github repo="nunocoracao/blowfish" */>}}
{{</* /timelineItem */>}}

{{</* /timeline */>}}
```


{{< timeline >}}

{{< timelineItem icon="github" header="标题" badge="徽章测试" subheader="副标题" >}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus. 
{{< /timelineItem >}}


{{< timelineItem icon="code" header="另一个精彩的标题" badge="日期 - 至今" subheader="精彩的副标题" >}}
使用 HTML 代码
<ul>
  <li>咖啡</li>
  <li>茶</li>
  <li>牛奶</li>
</ul>
{{< /timelineItem >}}

{{< timelineItem icon="star" header="简码" badge="超赞" >}}
使用其他简码
{{< gallery >}}
  <img alt="" src="gallery/01.jpg" class="grid-w33" />
  <img alt="" src="gallery/02.jpg" class="grid-w33" />
  <img alt="" src="gallery/03.jpg" class="grid-w33" />
{{< /gallery >}}
{{< /timelineItem >}}

{{< timelineItem icon="code" header="另一个精彩的标题">}}
{{< github repo="nunocoracao/blowfish" >}}
{{< /timelineItem >}}

{{< /timeline >}}
