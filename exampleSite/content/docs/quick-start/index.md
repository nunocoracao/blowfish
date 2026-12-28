---
title: "Quick Start"
weight: 15
draft: false
description: "From nothing to a running site in five minutes."
featureimage: "images/v3/installation.png"
slug: "quick-start"
tags: ["installation", "docs"]
---

You need [Git](https://git-scm.com/) and [Hugo](https://gohugo.io/installation/) 0.169.0 or later. Prefer a guided setup? Run `npx blowfish-tools new mysite` instead and answer its questions.

## Create the site

```shell
hugo new site mysite
cd mysite
git init
git submodule add -b main https://github.com/nunocoracao/blowfish.git themes/blowfish
```

## Configure it

Replace everything in `hugo.toml` with this:

```toml
baseURL = "https://example.com/"
locale = "en"
title = "My website"
theme = "blowfish"

[outputs]
  home = ["HTML", "RSS", "JSON"] # JSON: the search index

[params]
  colorScheme = "ocean"

[params.author]
  name = "Your name"
  headline = "A line about you"

[params.homepage]
  layout = "profile"
  showRecent = true

[[menus.main]]
  name = "Posts"
  pageRef = "posts"
```

## Write a post

```shell
hugo new content posts/hello/index.md
```

Add a few lines of text to `content/posts/hello/index.md` and start the server. The `-D` flag includes drafts.

```shell
hugo server -D
```

Open the address that Hugo prints. To give the post a picture, save one next to its `index.md` with a name that starts with `feature`, such as `feature.jpg`.

## Where to go next

Every setting works from this one file, because the theme supplies the defaults. Larger sites often [split the configuration into several files]({{< ref "docs/installation#set-up-theme-configuration-files" >}}).

- Pick a [homepage layout]({{< ref "docs/homepage-layout" >}}).
- Look up a setting in [Configuration]({{< ref "docs/configuration" >}}).
- Add content with [shortcodes]({{< ref "docs/shortcodes" >}}).
- Put the site online with [Hosting & Deployment]({{< ref "docs/hosting-deployment" >}}).
