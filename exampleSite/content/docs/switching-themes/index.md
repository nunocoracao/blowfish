---
title: "Switching from another theme"
weight: 25
draft: false
description: "What PaperMod, Congo and Stack settings are called in Blowfish."
featureimage: "images/v3/switching-themes.jpg"
slug: "switching-themes"
tags: ["installation", "docs"]
---

Your Markdown stays as it is. What changes is the configuration, a few front matter keys, and any shortcodes that came with the old theme.

1. Work on a branch, so that your live site keeps running.
2. Move your old `layouts/` and `assets/` folders out of the way. Files there replace the ones in Blowfish.
3. Install Blowfish and start from the small configuration in [Quick Start]({{< ref "docs/quick-start" >}}).
4. Rename the settings and front matter below.
5. Run `hugo server`. Hugo names every shortcode that it cannot find, with the file and line.

## Images

The three themes set the main image of an article in different ways. Blowfish looks in the article's folder for an image with a name that starts with `feature`. This needs an article in a folder of its own, such as `posts/hello/index.md`. To point at an image elsewhere, use `featureimage` in the front matter.

## From PaperMod

| PaperMod | Blowfish |
| --- | --- |
| `cover.image` | An image named `feature*` next to the article, or `featureimage` |
| `cover.caption` | `featureimagecaption`, shown with `heroStyle: "big"` |
| `cover.hiddenInSingle` | `showHero: false` |
| `ShowToc` | `showTableOfContents` |
| `ShowReadingTime`, `ShowWordCount` | `showReadingTime`, `showWordCount` |
| `ShowPostNavLinks` | `showPagination` |
| `ShowBreadCrumbs` | `showBreadcrumbs` |
| `ShareButtons` | `sharingLinks` |
| `ShowCodeCopyButtons` | `enableCodeCopy` |
| `editPost.URL`, `editPost.appendFilePath` | `editURL`, `editAppendPath`, with `showEdit` on |
| `searchHidden` | `excludeFromSearch` |
| `defaultTheme` | `defaultAppearance` and `autoSwitchAppearance` |
| `profileMode` | `homepage.layout = "profile"` |
| `homeInfoParams` | `homepage.layout = "page"`, with the text in `content/_index.md` |
| `socialIcons` | `links` under `params.author` |
| `content/search.md` | Not needed. Set `enableSearch` and keep `JSON` in `outputs.home` |
| `content/archives.md` | Not needed. Set `list.groupByYear` |

In PaperMod most of these are set for the whole site under `params`. In Blowfish the ones about articles go under `params.article`, and can be changed per page in the front matter.

## From Congo

Blowfish started from Congo, so most settings have the same name, including the layout of the `config/_default` folder.

| Congo | Blowfish |
| --- | --- |
| Images named `feature*`, `cover*` or `thumbnail*` | The same names work |
| `enableImageWebp` | `enableWebP` |
| `header.layout = "hamburger"` or `"hybrid"` | `header.layout = "basic"`. Small screens get the menu button by themselves |
| `homepage.recentLimit` | `homepage.showRecentItems` |
| `header.logo` | `logo` in the language file |
| `plausibleAnalytics` | Add the script in `layouts/partials/extend-head.html` |
| `profile` shortcode | None. Use the `profile` homepage layout |

The `alert`, `badge`, `button`, `chart`, `figure`, `gist`, `icon`, `katex`, `lead` and `mermaid` shortcodes exist in both themes.

## From Stack

| Stack | Blowfish |
| --- | --- |
| `image` | An image named `feature*` next to the article, or `featureimage` |
| `toc` | `showTableOfContents` |
| `math` | The [`katex`]({{< ref "docs/shortcodes-code#katex" >}}) shortcode, once anywhere on the page |
| `readingTime` | `showReadingTime` |
| `comments` | `showComments`, with your provider's code in `layouts/partials/comments.html` |
| `widgets` with `search` | `enableSearch` |
| `widgets` with `archives` | `list.groupByYear` |
| `widgets` with `categories` or `tag-cloud` | A menu entry with `pageRef = "categories"` or `"tags"` |
| `youtube` shortcode | Hugo's own `youtube`, or `youtubeLite` |
| `quote` shortcode | A Markdown quote |

Blowfish has no sidebar with widgets.

## Check the result

- Addresses come from your content and Hugo's `permalinks` setting, not from the theme. Keep that setting and old links go on working.
- Compare the list of pages in `/sitemap.xml` before and after.
- Open an article with images, code and a table in both light and dark mode.
