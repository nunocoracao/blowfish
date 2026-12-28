---
title: "Recipes"
weight: 155
draft: false
description: "Complete settings for common kinds of sites, ready to copy."
featureimage: "images/v3/content-examples.png"
slug: "recipes"
tags: ["config", "docs"]
---

Each recipe lists only what differs from the defaults. The settings go in `config/_default/params.toml`. If your whole site is configured in one `hugo.toml`, put `params.` in front of every table name, for example `[params.homepage]`.

## Blog with a front page

A masthead, one large lead article, and the rest as cards.

```toml
mainSections = ["posts"]

[homepage]
  layout = "editorial"
  showRecent = true
  showRecentTitle = false
  showRecentItems = 7
  magazineView = true
  showMoreLink = true
  showMoreLinkDest = "/posts/"

[list]
  magazineView = true

[taxonomy]
  showArticles = true
  orderByCount = true
```

## Documentation

Pages in your own order, a table of contents, and a link to edit each page.

```toml
[header]
  layout = "fixed"

[article]
  showDate = false
  showAuthor = false
  showTableOfContents = true
  showBreadcrumbs = true
  showEdit = true
  editURL = "https://github.com/you/your-site/edit/main/content"

[list]
  orderByWeight = true
  groupByYear = false
  showDescription = true
```

Give every page a `weight` and a `description` in its front matter. The previous and next links follow the same order.

## Portfolio

Projects as cards. A project that lives elsewhere links straight to its site.

```toml
mainSections = ["projects"]

[homepage]
  layout = "profile"
  showRecent = true
  cardView = true

[list]
  cardView = true
  groupByYear = false
  showDescription = true
```

```yaml
# content/projects/lemonade/index.md
title: "Lemonade"
description: "A recipe app for sour fruit."
externalUrl: "https://example.com/lemonade"
showReadingTime: false
build:
  render: "never"
  list: "local"
```

## Photo page

A page that uses the full width, with a gallery of every image in its `photos` folder.

```md
---
title: "Iceland"
date: 2026-06-01
contentWidth: "full"
showTableOfContents: false
---

{{</* gallery images="photos/*" columns="3" /*/>}}
```

## Notes in nested folders

One list of every note, however deep its folder is. Put this in the front matter of `content/notes/_index.md`:

```yaml
title: "Notes"
includeSubsections: true
cascade:
  showDescription: true
```

## Comments with giscus

Create the settings at [giscus.app](https://giscus.app), then paste the script that it gives you into `layouts/partials/comments.html`:

```html
<script
  src="https://giscus.app/client.js"
  data-repo="you/your-site"
  data-repo-id="..."
  data-category="Comments"
  data-category-id="..."
  data-mapping="pathname"
  data-theme="preferred_color_scheme"
  crossorigin="anonymous"
  async></script>
```

```toml
[article]
  showComments = true
```

Set `showComments: false` in the front matter of a page that should have none.
