---
title: "快速开始"
weight: 15
draft: false
description: "五分钟内从零搭建一个可运行的网站。"
featureimage: "images/v3/installation.png"
slug: "quick-start"
tags: ["installation", "docs"]
---

你需要 [Git](https://git-scm.com/) 和 [Hugo](https://gohugo.io/installation/) 0.169.0 或更高版本。想要向导式安装？请改为运行 `npx blowfish-tools new mysite` 并回答提示的问题。

## 创建网站

```shell
hugo new site mysite
cd mysite
git init
git submodule add -b main https://github.com/nunocoracao/blowfish.git themes/blowfish
```

## 配置网站

将 `hugo.toml` 的全部内容替换为：

```toml
baseURL = "https://example.com/"
locale = "zh-CN"
title = "我的网站"
theme = "blowfish"

[outputs]
  home = ["HTML", "RSS", "JSON"] # JSON: 搜索索引

[params]
  colorScheme = "ocean"

[params.author]
  name = "你的名字"
  headline = "一句话介绍"

[params.homepage]
  layout = "profile"
  showRecent = true

[[menus.main]]
  name = "文章"
  pageRef = "posts"
```

## 写一篇文章

```shell
hugo new content posts/hello/index.md
```

在 `content/posts/hello/index.md` 中写几行文字，然后启动服务器。`-D` 参数会包含草稿。

```shell
hugo server -D
```

打开 Hugo 显示的地址。要为文章添加图片，请将名称以 `feature` 开头的图片（例如 `feature.jpg`）保存在 `index.md` 旁边。

## 接下来

所有设置都可以写在这一个文件中，因为主题提供了默认值。大型网站通常会[将配置拆分为多个文件]({{< ref "docs/installation" >}})。

- 选择[主页布局]({{< ref "docs/homepage-layout" >}})。
- 在[配置]({{< ref "docs/configuration" >}})中查找设置项。
- 用[简码]({{< ref "docs/shortcodes" >}})丰富内容。
- 通过[托管与部署]({{< ref "docs/hosting-deployment" >}})让网站上线。
