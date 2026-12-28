---
title: "简码：链接与仓库卡片"
weight: 64
draft: false
description: "网页和代码仓库的预览卡片。"
featureimage: "images/v3/shortcodes-cards.jpg"
slug: "shortcodes-cards"
tags: ["简码", "mermaid", "图标", "lead", "docs"]
---

## Ansible Galaxy 卡片

`ansible` 会为 [Ansible Galaxy](https://galaxy.ansible.com/) 条目渲染一张卡片,数据在构建时获取。它接受 `role` 或 `collection` 参数,两者均为 `namespace.name` 格式。

<!-- prettier-ignore-start -->
| 参数 | 功能 |
| ------------ | ------------------------------------------------------------------------------------ |
| `role`       | [String] `namespace.name` 格式的 Galaxy 角色,例如 `geerlingguy.docker` |
| `collection` | [String] `namespace.name` 格式的 Galaxy 集合,例如 `community.general` |
<!-- prettier-ignore-end -->

每次调用只能设置 `role` 或 `collection` 中的一个。

卡片的所有值都是在构建时通过 Hugo 的 `resources.GetRemote` 获取的。Galaxy 不允许跨域请求,因此卡片不会在浏览器中刷新——重新构建站点即可更新这些值。

**例1:** 角色

```md
{{</* ansible role="geerlingguy.docker" */>}}
```

{{< ansible role="geerlingguy.docker" >}}

**例2:** 集合

```md
{{</* ansible collection="community.general" */>}}
```

{{< ansible collection="community.general" >}}

## Codeberg Card

`codeberg` 允许您通过 Codeberg API 快速链接 Codeberg 存储库，提供星号和分叉等统计信息的实时更新.

<!-- prettier-ignore-start -->
| Parameter | Description                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] Codeberg 存储库的格式为 `username/repo` |
<!-- prettier-ignore-end -->

**Example 1:**

```md
{{</* codeberg repo="forgejo/forgejo" */>}}
```
{{< codeberg repo="forgejo/forgejo" >}}

## Forgejo 卡片

`forgejo` allows you to quickly link a Forgejo repository via the forgejo API, providing real-time updates on stats such as stars and forks.

<!-- prettier-ignore-start -->
| Parameter | Description                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] forgejo repo in the format of `username/repo`|
| `server`  | [String] server URL like `https://codeberg.org`|
<!-- prettier-ignore-end -->

**Example 1:**

```md
{{</* forgejo server="https://codeberg.org" repo="forgejo/forgejo" */>}}
```
{{< forgejo server="https://codeberg.org" repo="forgejo/forgejo" >}}

<br/><br/><br/>


**例如：**

```md
{{</* figure
    src="abstract.jpg"
    alt="Abstract purple artwork"
    caption="Photo by [Jr Korpa](https://unsplash.com/@jrkorpa) on [Unsplash](https://unsplash.com/)"
    */>}}

<!-- OR -->

![Abstract purple artwork](abstract.jpg "Photo by [Jr Korpa](https://unsplash.com/@jrkorpa) on [Unsplash](https://unsplash.com/)")
```

{{< figure src="abstract.jpg" alt="Abstract purple artwork" caption="Photo by [Jr Korpa](https://unsplash.com/@jrkorpa) on [Unsplash](https://unsplash.com/)" >}}

## Gitea 卡片

`gitea` 允许你通过 gitea API 快速链接一个 Gitea 仓库，提供诸如 stars 和 forks 等统计数据的实时更新。

<!-- prettier-ignore-start -->
| 参数       | 描述                                      |
| -------- | --------------------------------------- |
| `repo`   | \[字符串] 以 `用户名/仓库名` 格式表示的 gitea 仓库       |
| `server` | \[字符串] 服务器 URL，如 `https://git.fsfe.org` |
<!-- prettier-ignore-end -->

**示例 1：**

```md
{{</* gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" */>}}
```

{{< gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" >}}

## GitHub 卡片

`github` 允许您快速链接到 github Repo，同时显示和更新有关它的实时统计信息，例如它的 star 和 fork 数。

<!-- prettier-ignore-start -->
| 参数   | 功能                                           |
| ------ | ---------------------------------------------- |
| `repo` | \[字符串] 格式为 `username/repo` 的 github repo |
| `showThumbnail` | **可选** \[布尔值] 是否显示缩略图，默认为 `true` |
<!-- prettier-ignore-end -->

**例1:**

```md
{{</* github repo="nunocoracao/blowfish" */>}}
```

{{< github repo="nunocoracao/blowfish" >}}

## GitLab 卡片

`gitlab` 允许您快速链接 GitLab 项目（GitLab 的 Repo）。
显示有关的实时统计数据，例如它拥有的 star 和 fork 的数量。
与 `github` 不同，它无法显示项目的主要编程语言。
最后，只要 `api/v4/projects/` 可用，就可以提供自定义 GitLab 实例 URL，从而使此简码能够显示大多数自托管/企业组织。

<!-- prettier-ignore-start -->
| 参数        | 功能                                                        |
| ----------- | ----------------------------------------------------------- |
| `projectID` | [String] gitlab 数字项目ID                                  |
| `baseURL`   | [String] 可选 gitlab 实例 URL，默认为 `https://gitlab.com/` |
<!-- prettier-ignore-end -->

**例1:**

```md
{{</* gitlab projectID="278964" */>}}
```

{{< gitlab projectID="278964" >}}

## Hugging Face 卡片

`huggingface` 让您能够快速链接 Hugging Face 模型或数据集，显示实时信息如点赞数和下载量，以及类型和描述。

| 参数      | 描述                                                         |
|-----------|--------------------------------------------------------------|
| `model`   | [字符串] 格式为 `用户名/模型名` 的 Hugging Face 模型         |
| `dataset` | [字符串] 格式为 `用户名/数据集名` 的 Hugging Face 数据集     |

**注意：** 使用 `model` 或 `dataset` 参数中的一个，不要同时使用。

**示例1（模型）：**

```md
{{</* huggingface model="google-bert/bert-base-uncased" */>}}
```

{{< huggingface model="google-bert/bert-base-uncased" >}}

**示例2（数据集）：**

```md
{{</* huggingface dataset="stanfordnlp/imdb" */>}}
```

{{< huggingface dataset="stanfordnlp/imdb" >}}

## 链接卡片

`linkCard` 将其他网站的页面显示为预览卡片。标题、描述和图片在构建站点时从该页面的 Open Graph 标签中读取，因此读者不会从该网站加载任何内容。

<!-- prettier-ignore-start -->
| 参数 | 描述 |
| --- | --- |
| `url` | **必填。** 页面地址 |
| `title` | 替换页面标题 |
| `description` | 替换页面描述 |
| `image` | 用页面包中的文件、`assets/` 中的文件或 URL 替换图片。设为 `"false"` 则不显示图片 |
<!-- prettier-ignore-end -->

如果无法访问该页面，构建时会输出警告，卡片将显示你填写的内容，否则显示地址。

**示例:**

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

{{< linkCard url="https://gohugo.io/" >}}
