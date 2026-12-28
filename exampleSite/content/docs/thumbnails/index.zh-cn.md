---
title: "缩略图"
featureimage: "images/v3/thumbnails.png"
weight: 100
draft: false
description: "为你的文章配置缩略图。"
slug: "thumbnails"
tags: ["缩略图", "配置", "文档"]
series: ["部署教程"]
series_order: 6
---

## 缩略图

Blowfish 对视觉支持进行了增强，可以让你轻松地为文章添加缩略图。你只需要将一个以 `feature*` 开头的图像文件（支持几乎所有格式，但更推荐 `.png` 或 `.jpg`）放置在文章所在的目录中，如下面所示：

```shell
content
└── awesome_article
    ├── index.md
    └── featured.png
```

这将告诉 Blowfish 这篇文章有一个特征图片，这个图片可以在网站作为缩略图使用，也可以用于社交平台上的 <a target="_blank" href="https://oembed.com/">oEmbed</a> 卡片。

## 文件结构

如果你仅仅使用一个 `.md` 文件作为文章，文件结构如下所示：

```shell
content
└── awesome_article.md
```

如果想添加缩略图，你需要将单个 Markdown 文件放在文件夹中。创建一个与文章同名的目录，在其中创建 `index.md` 文件。文件结构如下所示：

```shell
content
└── awesome_article
    └── index.md
```

然后你只需要像之前那样添加一个特征图片。如果你想看示例，你可以参考[这个示例]({{< ref "thumbnail_sample" >}})。

## Hero 图片

缩略图也可以显示为每篇文章的 hero 图片。开启此功能，可以使用全局的 `article.showHero` 参数来控制整个站点所有文章，或者扉页参数 `showHero` 来控制其中一个文章。如果你想覆盖 hero 图片的样式，你可以在 `./layouts/partials/` 文件夹中创建一个名为 `hero.html` 的文件，它会覆盖主题中的默认部分。

## 选择和裁剪图片

Hero 图片和缩略图会填满一个随屏幕变化的区域，因此图片边缘经常被裁掉。请让主体靠近中间，并使用宽度至少 1200 像素的横向图片。

| 位置 | 形状 |
| --- | --- |
| 卡片和列表 | 约 3:2，会裁剪 |
| Hero `basic` | 宽而矮，会裁剪 |
| Hero `big` | 保持图片形状，直到最大高度 |
| Hero `background` 和 `thumbAndBackground` | 标题后方占满宽度，裁剪最多 |

如果裁掉了错误的部分，可以指定保留哪一部分，或显示完整图片：

```yaml
imagePosition: "50% 20%"
imageFit: "contain"
imagePositionFeature: "left"
imageFitFeature: "contain"
```
