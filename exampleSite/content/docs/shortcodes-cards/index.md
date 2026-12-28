---
title: "Shortcodes: Link and repository cards"
weight: 64
draft: false
description: "Preview cards for web pages and repositories."
featureimage: "images/v3/shortcodes-cards.jpg"
slug: "shortcodes-cards"
tags: ["shortcodes", "mermaid", "icon", "lead", "docs"]
---

## Ansible Galaxy Card

`ansible` renders a card for an [Ansible Galaxy](https://galaxy.ansible.com/) entry, fetched at build time. It accepts either a `role` or a `collection` parameter, both in `namespace.name` form.

<!-- prettier-ignore-start -->
| Parameter    | Description                                                                          |
| ------------ | ------------------------------------------------------------------------------------ |
| `role`       | [String] Galaxy role in the format `namespace.name`, e.g. `geerlingguy.docker`       |
| `collection` | [String] Galaxy collection in the format `namespace.name`, e.g. `community.general`  |
<!-- prettier-ignore-end -->

Set exactly one of `role` or `collection` per call.

All card values are fetched at build time via Hugo's `resources.GetRemote`. Galaxy does not allow cross-origin requests, so the card is not refreshed in the browser — rebuild the site to update the values.

**Example 1: Role**

```md
{{</* ansible role="geerlingguy.docker" */>}}
```

{{< ansible role="geerlingguy.docker" >}}

**Example 2: Collection**

```md
{{</* ansible collection="community.general" */>}}
```

{{< ansible collection="community.general" >}}

## Codeberg Card

`codeberg` allows you to quickly link a Codeberg repository via the Codeberg API, providing real-time updates on stats such as stars and forks.

<!-- prettier-ignore-start -->
| Parameter | Description                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] codeberg repo in the format of `username/repo` |
<!-- prettier-ignore-end -->

**Example 1:**

```md
{{</* codeberg repo="forgejo/forgejo" */>}}
```

{{< codeberg repo="forgejo/forgejo" >}}

## Forgejo Card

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

## Gitea Card

`gitea` allows you to quickly link a Gitea repository via the gitea API, providing real-time updates on stats such as stars and forks.

<!-- prettier-ignore-start -->
| Parameter | Description                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] gitea repo in the format of `username/repo`  |
| `server`  | [String] server URL like `https://git.fsfe.org`       |
<!-- prettier-ignore-end -->

**Example 1:**

```md
{{</* gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" */>}}
```

{{< gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" >}}

## GitHub Card

`github` allows you to quickly link a github repository, all while showing and updating in realtime stats about it, such as the number of stars and forks it has.

<!-- prettier-ignore-start -->
| Parameter       | Description                                                   |
|-----------------|---------------------------------------------------------------|
| `repo`          | [String] github repo in the format of `username/repo`         |
| `showThumbnail` | **Optional** [boolean] display a thumbnail for the repository. Defaults to `true` |
<!-- prettier-ignore-end -->

**Example 1:**

```md
{{</* github repo="nunocoracao/blowfish" showThumbnail=true */>}}
```

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

## GitLab Card

`gitlab` allows you to quickly link a GitLab Project (GitLab's jargon for repo).
It displays realtime stats about it, such as the number of stars and forks it has.
Unlike `github` it can't display the main programming language of a project.
Finally, custom GitLab instance URL can be provided, as long as the `api/v4/projects/` endpoint is available, making this shortcode compatible with most self-hosted / enterprise deployments.

<!-- prettier-ignore-start -->
| Parameter   | Description                                                             |
| ----------- | ----------------------------------------------------------------------- |
| `projectID` | [String] gitlab numeric ProjectID                                       |
| `baseURL`   | [String] optional gitlab instance URL, default is `https://gitlab.com/` |
<!-- prettier-ignore-end -->

**Example 1:**

```md
{{</* gitlab projectID="278964" */>}}
```

{{< gitlab projectID="278964" >}}

## Hugging Face Card

`huggingface` allows you to quickly link a Hugging Face model or dataset, displaying real-time information such as the number of likes and downloads, along with type and description.

| Parameter  | Description                                                    |
|------------|----------------------------------------------------------------|
| `model`    | [String] Hugging Face model in the format of `username/model` |
| `dataset`  | [String] Hugging Face dataset in the format of `username/dataset` |

**Note:** Use either `model` or `dataset` parameter, not both.

**Example 1 (Model):**

```md
{{</* huggingface model="google-bert/bert-base-uncased" */>}}
```

{{< huggingface model="google-bert/bert-base-uncased" >}}

**Example 2 (Dataset):**

```md
{{</* huggingface dataset="stanfordnlp/imdb" */>}}
```

{{< huggingface dataset="stanfordnlp/imdb" >}}

## Link Card

`linkCard` shows a page on another site as a preview card. The title, description and image come from the Open Graph tags of that page when your site is built, so your readers load nothing from it.

<!-- prettier-ignore-start -->
| Parameter | Description |
| --- | --- |
| `url` | **Required.** Address of the page |
| `title` | Replaces the title of the page |
| `description` | Replaces its description |
| `image` | Replaces its image with a file from the page bundle, a file in `assets/` or a URL. Set it to `"false"` for no image |
<!-- prettier-ignore-end -->

If the page cannot be reached, the build prints a warning and the card shows what you wrote, or else the address.

**Example:**

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

{{< linkCard url="https://gohugo.io/" >}}
