---
title: "Blowfish 3.12：更易访问的外部链接与更丰富的 llms.txt"
description: "Blowfish 3.12 会在链接将在新标签页中打开时告知屏幕阅读器用户，为 llms.txt 添加页面描述，并更新了内置的库。"
date: 2026-12-04
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.12 已发布。这是一个小版本：一项无障碍改进、更实用的 `llms.txt`、内置库的更新，并且没有破坏性变更。
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.12.0" target="_blank" >}}
GitHub 上的发布说明
{{< /button >}}

## 外部链接会提示将在新标签页中打开

默认情况下，Blowfish 会在新标签页中打开 Markdown 中的外部链接。此前屏幕阅读器用户不会得到任何提示，可能会进入一个“后退”按钮不再起作用的新标签页。

从 3.12 开始，这些链接会带有翻译后的“（在新标签页中打开）”提示，屏幕阅读器会在链接文本之后读出。该提示在页面上不可见，也不会出现在搜索索引、RSS 订阅和摘要中。主题支持的全部 36 种语言都已提供翻译。

该提示跟随已有的 `article.externalLinkForceNewTab` 选项。关闭该选项后，新标签页行为和提示都会一并取消：

```toml
[article]
  externalLinkForceNewTab = false
```

感谢 [Timdebruijn](https://github.com/Timdebruijn) 的贡献。

## llms.txt 中的页面描述

如果您的网站发布了 `llms.txt`，现在每个条目的末尾都会附上一段简短说明，内容取自页面的 `description`；如果没有描述，则取自页面摘要：

```text
- [安装](https://example.com/docs/installation/): 如何安装 Blowfish 主题。
```

两者都没有的页面仍按原样列出。为了获得最佳效果，请为页面填写简洁的 `description`。感谢 [PierreMesure](https://github.com/PierreMesure)。

## 库更新

主题内置的库已更新：

- Mermaid 12.4.0
- Chart.js 4.6.2
- lite-youtube-embed 0.4.0 (该版本改变了在 iPhone 和 iPad 的 Safari 中开始播放的方式)

支持的 Hugo 版本范围现在是 0.168.0 至 0.171.0。

## 本站有了博客

本站的“指南”栏目现已成为您正在阅读的博客，旧的 `/guides/` 链接会重定向到这里。欢迎社区投稿：[查看如何撰写文章]({{< ref "blog/template" >}})。

## 如何升级

如果您以 Hugo 模块方式安装 Blowfish：

```shell
hugo mod get -u
```

如果您以 Git 子模块方式安装：

```shell
git submodule update --remote --merge
```

从 Blowfish 2 升级？请先阅读[升级指南]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}})。

## 致谢

本次发布有四位贡献者首次参与：[mario-ebenhofer](https://github.com/mario-ebenhofer), [steve-legere](https://github.com/steve-legere), [sebastianolmos](https://github.com/sebastianolmos), [Timdebruijn](https://github.com/Timdebruijn)。感谢他们，也感谢所有报告问题和审阅变更的朋友。
