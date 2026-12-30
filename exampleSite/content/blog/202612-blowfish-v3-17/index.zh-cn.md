---
title: "Blowfish 3.17：更易读的数字、更简单的导航，以及不再错位的图库"
description: "Blowfish 3.17 按页面语言格式化较大的数字，让屏幕阅读器和键盘用户更容易使用页眉和面包屑导航，并修复了标签页中的图库。"
date: 2026-12-30
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.17 发布了。本版本让较大的数字更易读，为使用屏幕阅读器和键盘的用户简化了页眉和面包屑导航，并修复了图库遮挡下方内容的问题。没有移除任何选项或模板，但如果你使用自定义 CSS，请查看下文的说明。
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.17.0" target="_blank" >}}
GitHub 上的发行说明
{{< /button >}}

## 更易读的数字

以前，大型仓库的 GitHub 卡片会显示 `1341123`。现在，较大的数字会按页面语言加上千位分隔符：英语为 `1,341,123`，德语为 `1.341.123`。

这适用于仓库卡片和 Hugging Face 卡片、字数统计、每个标签的文章数，以及 Firebase 的浏览量和点赞数。主页上显示星标数的按钮现在会把一百万颗星缩写为 `1M`。无需任何配置。

## 两个链接合为一个

页眉中的徽标和网站标题原本是指向同一页面的两个链接。使用键盘时需要依次经过两者，屏幕阅读器也会把标题读两遍。现在它们合并为一个链接，页眉外观保持不变。

## 可以直接跳转的面包屑导航

面包屑导航现在是一个带名称的导航区域，屏幕阅读器用户可以直接跳转到这里，也不会再听到链接之间的 `/`。该名称已翻译成主题支持的全部 36 种语言。

感谢 [Timdebruijn](https://github.com/Timdebruijn) 完成这两项改进。

## 标签页中的图库

在 3.16 中，位于未打开标签页里的图库，在打开该标签页后可能会遮挡下方的文字和按钮。现在图库会在变为可见时重新排列，你在自己的 CSS 中设置的图片尺寸也重新生效。

感谢 [0zunu](https://github.com/0zunu) 报告此问题。

## 手机上的背景模糊

启用背景模糊后，在浏览器地址栏收起的过程中，屏幕底部会有一条区域没有模糊效果。现在模糊效果会覆盖整个屏幕。

感谢 [tiennm99](https://github.com/tiennm99) 的修复。

## 如果你使用自定义 CSS

有两个选择器可能需要稍作修改：

- **页眉标题：** `.main-menu > a.truncate` 改为 `.main-menu > a .truncate`。
- **面包屑导航：** 列表现在位于 `<nav>` 中，因此 `header > ol` 改为 `header > nav > ol`。

## 小修复

- 法语的"返回顶部"和简体中文的"跳到正文"标签现在含义正确。
- 搜索对话框的 HTML 中不再有多余的 `ZgotmplZ` 属性。
- KaTeX 更新至 0.19.3，Chart.js 更新至 4.6.4。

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

感谢 [Timdebruijn](https://github.com/Timdebruijn)、[tiennm99](https://github.com/tiennm99) 和 [ahugais](https://github.com/ahugais) 为本次发布做出的贡献，也感谢所有报告问题和审阅变更的朋友。
