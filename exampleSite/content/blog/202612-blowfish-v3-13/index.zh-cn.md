---
title: "Blowfish 3.13：更无障碍的导航和更整洁的搜索"
description: "Blowfish 3.13 让主题自身的链接也会提示将在新标签页中打开，修复了移动端菜单的键盘焦点，整理了搜索，并新增了一个从页面标题中去掉站点标题的选项。"
date: 2026-12-17
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.13 已发布。这个版本延续了 3.12 的无障碍改进，修复了搜索、短代码和语言重定向中的几个问题，新增了一个选项，没有破坏性变更。
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.13.0" target="_blank" >}}
GitHub 上的发行说明
{{< /button >}}

## 主题自身的链接也会提示新标签页

从 Blowfish 3.12 开始，Markdown 链接在新标签页中打开时会告知屏幕阅读器用户。但主题自身的链接没有这样做：社交图标、分享按钮、指向外部的菜单项、仓库卡片、页脚的署名链接，以及贡献者和赞助者的头像，都会在不作任何提示的情况下打开新标签页。

从 3.13 开始，这些链接都带有同一条已翻译的提示“(在新标签页中打开)”。对于有可见文字的链接，这条提示在页面上不可见，只由屏幕阅读器读出。对于只有图标的链接，提示是标签的一部分，因此也会出现在悬停提示中，例如“Github (在新标签页中打开)”。邮件链接不会打开标签页，所以保持不变。

感谢 [Timdebruijn](https://github.com/Timdebruijn) 的这项工作。

## 移动端菜单的键盘焦点

移动端菜单是一个对话框，但键盘焦点此前不会跟随它。现在打开菜单时，焦点会移到关闭按钮上；关闭菜单时，焦点会回到打开它的按钮。这样使用键盘或屏幕阅读器的用户不会丢失在页面中的位置。

## 更整洁的搜索

修复了两个搜索问题：

- 用 `/` 或 `Ctrl K` 打开搜索，或者删除搜索词时，不再列出站点的所有页面。搜索框为空时不显示任何结果。
- 没有结果时按 `Enter` 不再重新加载页面。

## 短代码修复

- **步骤中的格式：** `steps` 短代码中的文字可以重新使用粗体、链接、列表和行内代码。
- **指向同一页面的链接：** 写在 `alert`、`lead`、`step`、`stat`、`feature`、`keyword`、`accordionItem` 或 `timelineItem` 中的 `[见下文](#section)` 这类链接，现在会指向当前页面。此前它指向首页。

感谢 [drupol](https://github.com/drupol) 修复 `steps`，感谢 [comnam90](https://github.com/comnam90) 报告链接问题。

## 不带站点名称的页面标题

默认情况下，每个页面在浏览器中的标题都以站点标题结尾，例如“Installation · Blowfish”。新增的选项可以去掉这个后缀：

```toml
[seo]
  disableTitleSuffix = true
```

它作用于除首页外所有页面的 HTML `<title>` 和 `<meta name="title">` 标签。与 front matter 参数 `seoTitle` 搭配使用，可以完全控制页面标题。

## 语言重定向尊重直接链接

启用 `languageRedirect.enabled` 后，访问者通过链接进入另一种语言的首页（例如 `/es/`）时，会被送回其浏览器语言对应的首页。现在，按浏览器语言的重定向只在默认语言的首页上进行，因此直接链接和搜索引擎爬虫都会到达链接指向的页面。访问者手动选择的语言仍会在整个站点中被记住。

感谢 [acpuchades](https://github.com/acpuchades) 提供这项修复以及下面这一项。

## Umami 事件按正确顺序加载

Umami 跟踪脚本现在使用 `defer` 加载，与 Umami 官方代码片段一致。页面加载完成时发送的自定义事件，不会再因为跟踪脚本尚未就绪而丢失。

## 库更新

主题内置的库已更新：

- Mermaid 12.4.1
- Chart.js 4.6.3

支持的 Hugo 版本范围现在是 0.169.0 到 0.172.3。Hugo 0.169 及更高版本针对主题 `head.html` 输出的两条弃用警告已经消失。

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

有三位贡献者在这个版本中首次提交了贡献：[acpuchades](https://github.com/acpuchades)、[aeciopires](https://github.com/aeciopires)、[ChetanThapliyal](https://github.com/ChetanThapliyal)。谢谢你们，也感谢所有报告问题和审查变更的人。
