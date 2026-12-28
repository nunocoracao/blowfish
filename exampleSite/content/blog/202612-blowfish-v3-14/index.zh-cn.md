---
title: "Blowfish 3.14：人人可用的搜索与代码块、下载按钮，以及深色模式打印"
description: "Blowfish 3.14 会向屏幕阅读器播报搜索结果，让代码复制按钮支持键盘操作，为按钮添加图标和发布版本，在深色模式下也以浅色打印，并新增内联 CSS 和 Umami 选项。"
date: 2026-12-23
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.14 发布了。本版本继续改进搜索和代码块的无障碍体验，为 `button` 短代码加入图标和最新发布版本，修复了深色模式下的打印问题，新增两个可选设置，且没有破坏性变更。
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.14.0" target="_blank" >}}
GitHub 上的发行说明
{{< /button >}}

## 搜索会告诉你找到了什么

以前，搜索结果出现时屏幕阅读器不会有任何提示；没有匹配结果时只留下一个空面板，看起来和尚未搜索时一样。

现在，停止输入片刻后，屏幕阅读器会播报结果数量，例如"结果: 24"。没有匹配时，屏幕上还会显示"没有结果"。这两条消息都已翻译为主题支持的全部 36 种语言。

## 代码复制按钮支持键盘操作

代码块的复制按钮以前只对鼠标用户可用：它的隐藏方式同时把它移出了 Tab 顺序。现在可以用 `Tab` 键访问它，获得焦点时会显示，复制后焦点保留在按钮上而不会跳回页面顶部，并会向屏幕阅读器播报"已复制"。鼠标用户的使用方式不变。

感谢 [Timdebruijn](https://github.com/Timdebruijn) 完成这两项改进。

## 带图标和发布版本的下载按钮

`button` 短代码新增四个可选参数：`icon`、`iconPosition`、`version` 和 `repo`。设置 `version="latest"` 并指定 GitHub、Codeberg 或其他 Forgejo/Gitea 仓库后，Blowfish 会在构建站点时获取最新发布并以徽章显示：

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
下载
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
下载
{{< /button >}}

可以设置 `params.release.version` 作为备用值，离线构建时可设置 `params.release.lookup = false`。全部选项请参阅 [`button` 短代码文档]({{< ref "docs/shortcodes-layout#button" >}})。

感谢 [head1328](https://github.com/head1328) 贡献这一功能。

## 从深色模式打印

在深色模式下打印页面会得到白纸上的白色标题。现在打印时会关闭所有深色模式样式，因此从深色模式打印与从浅色模式打印的效果相同。

## 可选的内联 CSS

新的 `inlineCSS` 选项会把样式表直接写入页面而不是通过链接引入，从而减少一个阻塞渲染的请求：

```toml
inlineCSS = true
```

该选项默认关闭：每个页面都会变大，CSS 也不再在页面之间缓存，因此启用前请先测量。注意事项见 [配置文档]({{< ref "docs/configuration" >}})。

感谢 [alrayyes](https://github.com/alrayyes) 贡献这一选项。

## Umami：发送前修改数据

Umami Analytics 新增 `beforeSend` 选项。它指定一个 Umami 在发送任何数据前调用的 JavaScript 函数，让你的站点可以修改或丢弃要记录的内容，例如避免查询字符串中的令牌进入统计数据：

```toml
[umamiAnalytics]
  beforeSend = "umamiBeforeSend"
```

需要 Umami 2.18 或更高版本。完整示例见 [Partials 文档]({{< ref "docs/partials#umami-analytics" >}})。

感谢 [acpuchades](https://github.com/acpuchades) 贡献这一选项以及深色模式打印的修复。

## 小修复

- 荷兰语的"更新于"标签现在正确写作"Bijgewerkt"。
- 这些功能的文档已提供文档站点的所有语言版本。

## 库更新

- Mermaid 13.0.0

支持的 Hugo 版本范围现为 0.170.0 至 0.173.0。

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

感谢 [Timdebruijn](https://github.com/Timdebruijn)、[head1328](https://github.com/head1328)、[acpuchades](https://github.com/acpuchades) 和 [alrayyes](https://github.com/alrayyes) 为本次发布做出的贡献，也感谢所有报告问题和审阅变更的朋友。
