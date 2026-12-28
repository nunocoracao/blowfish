---
title: "ショートコード：コード、チャート、数式"
weight: 65
draft: false
description: "図、チャート、数式、インポートしたコード。"
featureimage: "images/v3/shortcodes-code.jpg"
slug: "shortcodes-code"
tags: ["shortcodes", "mermaid", "icon", "lead", "docs"]
---

## チャート

`chart` は Chart.js ライブラリを使用して、シンプルな構造化データを使用して記事にチャートを埋め込みます。[さまざまなチャートスタイル](https://www.chartjs.org/docs/latest/samples/)をサポートしており、すべてをショートコード内から設定できます。ショートコードタグの間にチャートパラメータを指定するだけで、Chart.js が残りの処理を行います。

構文とサポートされているチャートタイプの詳細については、[公式 Chart.js ドキュメント](https://www.chartjs.org/docs/latest/general/)を参照してください。

**例:**

```js
{{</* chart */>}}
type: 'bar',
data: {
  labels: ['トマト', 'ブルーベリー', 'バナナ', 'ライム', 'オレンジ'],
  datasets: [{
    label: '# 投票数',
    data: [12, 19, 3, 5, 3],
  }]
}
{{</* /chart */>}}
```

<!-- prettier-ignore-start -->
{{< chart >}}
type: 'bar',
data: {
  labels: ['トマト', 'ブルーベリー', 'バナナ', 'ライム', 'オレンジ'],
  datasets: [{
    label: '# 投票数',
    data: [12, 19, 3, 5, 3],
  }]
}
{{< /chart >}}
<!-- prettier-ignore-end -->

[チャートのサンプル]({{< ref "charts" >}})ページで、Chart.js の他の例を見ることができます。

## コードインポーター

このショートコードは、コピーアンドペーストせずに外部ソースから簡単にコードをインポートするためのものです。

<!-- prettier-ignore-start -->
| パラメータ | 説明                                             |
| --------- | ------------------------------------------------------- |
| `url`     | **必須** 外部でホストされているコードファイルへの URL。     |
| `type`    | 構文の強調表示に使用されるコードタイプ。                 |
| `startLine` | **オプション** インポートを開始する行番号。    |
| `endLine` | **オプション** インポートを終了する行番号。        |

<!-- prettier-ignore-end -->

**例:**

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" */>}}

```
{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/layouts/shortcodes/mdimporter.html" type="go" >}}

```md
{{</* codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18" */>}}

```

{{< codeimporter url="https://raw.githubusercontent.com/nunocoracao/blowfish/main/config/_default/hugo.toml" type="toml" startLine="11" endLine="18">}}

## Gist

`gist`ショートコードは、Gistのユーザー名、ID、必要に応じて特定のファイル名を指定することで、GitHub Gistをコンテンツに直接埋め込むことができます。

| パラメーター   | 説明                             |
| ------------ | -------------------------------- |
| `[0]`        | \[文字列] GitHubのユーザー名        |
| `[1]`        | \[文字列] GistのID                |
| `[2]`（オプション） | \[文字列] Gist内で埋め込む特定のファイル名（オプション） |

**例1：Gist全体を埋め込む**

```md
{{</* gist "octocat" "6cad326836d38bd3a7ae" */>}}
```

{{< gist "octocat" "6cad326836d38bd3a7ae" >}}

**例2：Gistの特定ファイルを埋め込む**

```md
{{</* gist "rauchg" "2052694" "README.md" */>}}
```

{{< gist "rauchg" "2052694" "README.md" >}}

## KaTeX

`katex` ショートコードを使用すると、KaTeX パッケージを使用して記事のコンテンツに数式を追加できます。利用可能な構文については、[サポートされている TeX 関数](https://katex.org/docs/supported.html)のオンラインリファレンスを参照してください。

記事に数式を含めるには、コンテンツを含むショートコードを任意の場所に配置するだけです。記事ごとに1回だけ含める必要があり、KaTeX はそのページのマークアップを自動的にレンダリングします。インライン表記とブロック表記の両方がサポートされています。

インライン表記は、式を `\(` と `\)` デリミタで囲むことで生成できます。また、ブロック表記は `$$` デリミタを使用して生成できます。

**例:**

```md
{{</* katex */>}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)
```

{{< katex >}}
\(f(a,b,c) = (a^2+b^2+c^2)^3\)

行内数式を `$x_i$` のように書くには、`config/_default/params.toml` の `[katex]` で `enableSingleDollar = true` を設定します。`config/_default/markup.toml` の `[goldmark.extensions.passthrough.delimiters]` で、既存の区切り文字を残したまま `inline` のリストに `['$', '$']` を追加し、passthrough が有効であることを確認してください。同じ文にドル表記の金額が 2 つあると数式と誤認されることがあるため、この機能はデフォルトで無効です。

[数式表記のサンプル]({{< ref "mathematical-notation" >}})ページで、その他の例を確認できます。

## Markdown インポーター

このショートコードを使用すると、外部のソースからマークダウンファイルをインポートできます。これは、コンテンツをコピー&ペーストすることなく、他のリポジトリやウェブサイトからコンテンツを含めるのに役立ちます。

<!-- prettier-ignore-start -->
| パラメータ | 説明                                             |
| --------- | ------------------------------------------------------- |
| `url`     | **必須** 外部でホストされている Markdown ファイルへの URL。 |

<!-- prettier-ignore-end -->

**例:**

```md
{{</* mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" */>}}

```

{{< mdimporter url="https://raw.githubusercontent.com/nunocoracao/nunocoracao/master/README.md" >}}

## Mermaid

`mermaid` を使用すると、テキストを使用して詳細な図や視覚化を描画できます。内部で Mermaid を使用し、さまざまな図、チャート、その他の出力形式をサポートしています。

`mermaid` ショートコード内に Mermaid 構文を記述するだけで、プラグインが残りの処理を行います。

構文とサポートされている図の種類の詳細については、[公式 Mermaid ドキュメント](https://mermaid-js.github.io/)を参照してください。

**例:**

```md
{{</* mermaid */>}}
graph LR;
A[レモン]-->B[レモネード];
B-->C[利益]
{{</* /mermaid */>}}
```

{{< mermaid >}}
graph LR;
A[レモン]-->B[レモネード];
B-->C[利益]
{{< /mermaid >}}

`mermaid` コードブロックでも同じことができ、GitHub でも表示されます：

````md
```mermaid
graph LR;
A[Lemons]-->B[Lemonade];
B-->C[Profit]
```
````

[図とフローチャートのサンプル]({{< ref "diagrams-flowcharts" >}})ページで、Mermaid の追加の例を見ることができます。
