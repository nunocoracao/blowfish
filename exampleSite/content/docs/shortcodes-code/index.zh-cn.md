---
title: "简码：代码、图表与公式"
weight: 65
draft: false
description: "图示、图表、公式和导入的代码。"
featureimage: "images/v3/shortcodes-code.jpg"
slug: "shortcodes-code"
tags: ["简码", "mermaid", "图标", "lead", "docs"]
---

## 图表

`chart` 使用 Chart.js 库将图表嵌入到使用简单结构化数据的文章中。它支持多种[不同的图表样式](https://www.chartjs.org/docs/latest/samples/)，并且所有内容都可以在简码中进行配置。只需在简码中提供图表参数，Chart.js 将完成剩下的工作。

有关语法和支持的图表类型的详细信息，请参阅 [Chart.js 官方文档](https://www.chartjs.org/docs/latest/general/)。

**例如：**

```js
{{</* chart */>}}
type: 'bar',
data: {
  labels: ['Tomato', 'Blueberry', 'Banana', 'Lime', 'Orange'],
  datasets: [{
    label: '# of votes',
    data: [12, 19, 3, 5, 3],
  }]
}
{{</* /chart */>}}
```

<!-- prettier-ignore-start -->
{{< chart >}}
type: 'bar',
data: {
  labels: ['Tomato', 'Blueberry', 'Banana', 'Lime', 'Orange'],
  datasets: [{
    label: '# of votes',
    data: [12, 19, 3, 5, 3],
  }]
}
{{< /chart >}}
<!-- prettier-ignore-end -->

您可以在 [图表示例]({{< ref "charts" >}}) 页面上查看一些更多 Chart.js 示例。

## 导入源码

此短代码用于轻松从外部源导入代码，无需复制和粘贴

<!-- prettier-ignore-start -->
| Parameter | Description                        |
| --------- | ---------------------------------- |
| `url`     | **必需的** 外部托管代码文件的 URL. |
| `type`    | 用于语法突出显示的代码类型.        |
| `startLine` | **可选** 从代码文件中导入的起始行. |
| `endLine` | **可选** 从代码文件中导入的结束行. |


<!-- prettier-ignore-end -->


**Example:**

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" */>}}

```

{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" >}}

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18" */>}}

```

{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18">}}

## Gist

`gist` 短代码允许你通过指定 Gist 用户名、ID 以及可选的特定文件，直接将 GitHub Gist 嵌入到内容中。

| 参数        | 描述                       |
| --------- | ------------------------ |
| `[0]`     | \[字符串] GitHub 用户名        |
| `[1]`     | \[字符串] Gist ID           |
| `[2]`（可选） | \[字符串] Gist 中要嵌入的文件名（可选） |

**示例 1：嵌入整个 Gist**

```md
{{</* gist "octocat" "6cad326836d38bd3a7ae" */>}}
```

{{< gist "octocat" "6cad326836d38bd3a7ae" >}}

**示例 2：嵌入 Gist 中的特定文件**

```md
{{</* gist "rauchg" "2052694" "README.md" */>}}
```

{{< gist "rauchg" "2052694" "README.md" >}}

## KaTeX

`katex` 简码可用于使用 KaTeX 包向文章内容添加数学表达式。有关可用语法，请参阅[支持的 TeX 函数](https://katex.org/docs/supported.html) 的在线参考。

要在文章中加入数学表达式，只需将简码放在任意位置即可。每篇文章只需加入一次，KaTeX 将自动呈现该页面上的任何标记。支持内联和块表示法。

可以通过将表达式包装在 `\(` 和 `\)` 分隔符中来生成内联表示法。或者，可以使用 `$$` 分隔符生成块符号。

**例如：**

```md
{{</* katex */>}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)
```

{{< katex >}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)

要用 `$x_i$` 这样的写法输入行内公式，请在 `config/_default/params.toml` 的 `[katex]` 下设置 `enableSingleDollar = true`，并在 `config/_default/markup.toml` 的 `[goldmark.extensions.passthrough.delimiters]` 下，将 `['$', '$']` 追加到 `inline` 列表。请保留原有分隔符，并确保已启用 passthrough。同一句话中的两个美元金额可能被误识别为公式，因此该选项默认关闭。

查看 [数学符号示例]({{< ref "mathematical-notation" >}}) 页面以获取更多示例。

## Markdown 导入

此简码允许您从外部源导入 Markdown 文件。这对于包含来自其他仓库或网站的内容非常有用，而无需复制和粘贴内容。

<!-- prettier-ignore-start -->
| 参数  | 功能                                    |
| ----- | --------------------------------------- |
| `url` | **必填** 外部托管 Markdown 文件的 URL。 |


<!-- prettier-ignore-end -->


**例如：**

```md
{{</* mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" */>}}

```

{{< mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" >}}

## Mermaid

`mermaid` 允许您使用文本绘制可视化的图表。底层使用 Mermaid，并支持各种图表、图表和其他输出格式。

只需在 `mermaid` 简码中编写您的 Mermaid 语法，然后让插件完成其余的工作。

有关语法和支持的图表类型的详细信息，请参阅[官方 Mermaid 文档](https://mermaid-js.github.io/)。

**例如：**

```md
{{</* mermaid */>}}
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
{{</* /mermaid */>}}
```

{{< mermaid >}}
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
{{< /mermaid >}}

`mermaid` 代码块效果相同，并且也能在 GitHub 上显示：

````md
```mermaid
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
```
````

您可以在[图表和流程图示例]({{< ref "diagrams-flowcharts" >}}) 页面上看到一些其他 Mermaid 示例。
