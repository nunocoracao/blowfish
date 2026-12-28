---
title: "Blowfish 3.15：美元符号公式、更清晰的菜单，以及恢复正常的 Windows 构建"
description: "Blowfish 3.15 新增可选的 $...$ 行内公式，让屏幕阅读器知道语言菜单的用途和当前所在页面，修复了 Windows 上的构建问题，并让子目录下的网站也能显示文章卡片。"
date: 2026-12-28
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.15 发布了。本版本新增用单个美元符号书写行内公式的可选设置，让使用屏幕阅读器和键盘的用户更容易理解菜单，修复了 Windows 上的构建错误，且没有破坏性变更。
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.15.0" target="_blank" >}}
GitHub 上的发行说明
{{< /button >}}

## 用单个美元符号书写行内公式

许多 Markdown 工具把行内公式写作 `$x_i$`。此前 Blowfish 只支持 `\(x_i\)`，导入的笔记需要改写。启用新选项后，使用 `katex` 短代码的页面可以同时支持这两种写法：

```toml
# config/_default/params.toml
[katex]
  enableSingleDollar = true
```

```toml
# config/_default/markup.toml
[goldmark.extensions.passthrough.delimiters]
  block = [['\[', '\]'], ['$$', '$$']]
  inline = [['\(', '\)'], ['$', '$']]
```

该选项默认关闭，因为同一句话中的两个价格（例如 `$5 和 $10`）可能被误认为公式。详情请参阅[短代码文档]({{< ref "docs/shortcodes" >}})。

感谢 [twj-ink](https://github.com/twj-ink) 贡献此选项。

## 告诉你身在何处的菜单

语言菜单以前只会被读作"简体中文"。现在屏幕阅读器会读出"语言: 简体中文"，并说明列表是否已展开；焦点在列表内时，按 `Escape` 即可关闭。新标签已翻译成主题支持的全部 36 种语言。

主菜单、子导航和页脚中的链接也会告诉屏幕阅读器你当前所在的页面或栏目。外观没有任何变化。

## 关闭搜索后焦点会返回

以前，如果在没有任何元素获得焦点时用 `/` 或 `Ctrl`/`Cmd` + `K` 打开搜索，关闭后再按 `Tab` 会跳到页面末尾。现在焦点会移到搜索按钮，页面也不会滚动。

感谢 [Timdebruijn](https://github.com/Timdebruijn) 完成以上所有改进。

## Windows 上恢复正常构建

自 3.14.0 起，如果 Git 以 Windows 换行符检出主题，网站在 Windows 上会构建失败。此问题已修复。

感谢 [vsrupeshkumar](https://github.com/vsrupeshkumar) 的修复。

## 子目录网站中的文章卡片

如果你的网站位于 `example.org/blog/` 这样的路径下，以前链接中不包含该路径时，`article` 短代码不会显示任何内容。现在可以省略该路径，包含路径的链接也仍然有效。

升级这类网站之前请检查一点：两篇互相嵌入的文章会让构建卡住。没有路径的网站以前就存在这个问题，现在你的网站也可能遇到。

感谢 [tiennm99](https://github.com/tiennm99) 的修复。

## 小修复

- 在多语言网站上，浅色/深色切换按钮的标签会保持页面所用的语言。
- 孟加拉语页脚重新显示主题名称。
- Ansible Galaxy 出现故障时，单个页面包含多个 `ansible` 卡片的网站不再构建失败。

支持的 Hugo 版本范围现为 0.170.0 至 0.173.1。

## 如何升级

如果你以 Hugo 模块的方式安装了 Blowfish：

```shell
hugo mod get -u
```

如果你以 Git 子模块的方式安装：

```shell
git submodule update --remote --merge
```

从 Blowfish 2 升级？请先按照[升级指南]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}})操作。

## 致谢

感谢 [Timdebruijn](https://github.com/Timdebruijn)、[twj-ink](https://github.com/twj-ink)、[vsrupeshkumar](https://github.com/vsrupeshkumar)、[tiennm99](https://github.com/tiennm99) 和 [ahugais](https://github.com/ahugais) 为本次发布做出的贡献，也感谢所有报告问题和审阅变更的朋友。
