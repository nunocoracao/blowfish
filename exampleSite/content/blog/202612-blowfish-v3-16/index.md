---
title: "Blowfish 3.16: faster pages, new layouts, and docs that get you started"
description: "Blowfish 3.16 serves responsive WebP images, tidies up every layout, adds an editorial homepage, magazine lists, sidenotes and link cards, rebuilds the gallery and carousel, and brings a five-minute quick start."
date: 2026-12-28T12:00:00Z
tags: ["blowfish", "hugo", "release", "performance"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.16 is out, and it is the biggest update since version 3. Pages with large images load much faster, every layout got a clean-up, there are new layouts and shortcodes to try, and the docs now start with a five-minute guide. No option or template was removed.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.16.0" target="_blank" >}}
Release notes on GitHub
{{< /button >}}

## Faster pages

Images were the main thing slowing Blowfish down. Heroes, cards, backgrounds, avatars and pictures in your articles are now converted to WebP and offered in several sizes, so a phone no longer downloads a picture made for a desktop screen. Pages also reserve the space for them, so the text does not jump while they load.

You do not have to change anything: Hugo creates the images when it builds your site. These are Lighthouse's mobile performance scores, and the time until the largest element is visible (LCP):

| Page | Score | LCP | Download |
| --- | --- | --- | --- |
| Docs, home | 75 → 98 | 12.9 s → 2.3 s | 2.2 MB → 190 KB |
| Docs, Getting Started | 75 → 98 | 9.8 s → 2.3 s | 1.6 MB → 167 KB |
| Small blog, home | 100 → 100 | 1.7 s → 1.7 s | 1.4 MB → 472 KB |
| Small blog, article | 99 → 100 | 1.8 s → 1.4 s | 115 KB → 71 KB |

The docs site uses large PNG pictures, so it gained the most. The small blog was already fast, and its homepage now downloads a third of the data.

Each value is the median of three runs of Lighthouse 13.2 on the same computer, with analytics and Firebase blocked for both versions. The small blog has six posts, with photos of up to 24 megapixels. Your own scores depend on your images, your hosting and the third-party scripts you add.

The first build takes longer, because Hugo has more images to create. To keep the original formats, set `enableWebP = false` in `params.toml`.

## Every layout, cleaned up

Homepages, lists and articles had grown apart over the years: different widths, spacing and image shapes. They now follow one system. Your site stays recognisable, but edges line up, cards have the same proportions, and articles without a table of contents are centred.

You can also set the width of the text with `article.contentWidth`, and choose how thumbnails and hero images are cropped. The [thumbnails guide]({{< ref "docs/thumbnails" >}}) shows how.

## New layouts to try

- **Editorial homepage:** a masthead with your logo, a large title and a short description, with your articles right below. Set `homepage.layout = "editorial"`.
- **Magazine lists:** a large lead article followed by a grid of cards. Set `magazineView = true` for the homepage, lists or terms.
- **Nested sections:** `list.includeSubsections = true` lists the articles of all the folders below a section, newest first.
- **Richer tag pages:** `taxonomy.showArticles = true` shows the latest articles of each tag.
- **Descriptions on cards:** `list.showDescription = true` shows the description of an article instead of its summary.

The [homepage layout docs]({{< ref "docs/homepage-layout" >}}) have the details.

## Gallery and carousel, rebuilt

The carousel now follows your finger, works with the arrow keys, and stops playing when a reader takes over or prefers reduced motion. The gallery can show a whole folder of images in one line, with captions:

```md
{{</* gallery images="gallery/*" columns="3" /*/>}}
```

Galleries and carousels you already have keep working. See the [image and video shortcodes]({{< ref "docs/shortcodes-media" >}}).

## Sidenotes and link cards

The new `sidenote` shortcode puts a note behind a small button{{< sidenote >}}Like this one. It works without JavaScript.{{< /sidenote >}} in the text. When you print the page, the note appears in parentheses.

`linkCard` shows another page as a preview card. Its title, description and image are fetched when your site is built, so your readers load nothing from the other site:

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

## Diagrams in plain Markdown

A `mermaid` code block now renders as a diagram, just like on GitHub. The `mermaid` shortcode still works.

## Search for large sites

Fuse.js is still the default search. If your site is large, you can now use Hugo's own search in the same dialog: it loads its index in small parts instead of all at once. It needs Hugo 0.173 or later and is still experimental in Hugo. The [configuration docs]({{< ref "docs/configuration#theme-parameters" >}}) explain how to turn it on.

## Analytics that wait for consent

With `requireConsent = true`, Blowfish holds back analytics and Firebase until the reader agrees. There is no banner included: connect the one you like, as the [partials docs]({{< ref "docs/partials#asking-for-consent" >}}) show.

## Docs that get you started

- The [quick start]({{< ref "docs/quick-start" >}}) takes you from nothing to a first post in five minutes.
- The [recipes]({{< ref "docs/recipes" >}}) are complete setups to copy: a blog, documentation, a portfolio, a photo page and more.
- [Switching themes]({{< ref "docs/switching-themes" >}}) helps you move from PaperMod, Congo or Stack.
- The shortcode page was very long, so it is now five pages. Old links still work.
- The [users page]({{< ref "users" >}}) can be filtered by type of site, and you add your own site with a short form instead of a pull request.

## Smaller fixes

- Several colours have better contrast, and screen readers now hear what icons, views and likes mean.
- Menus and fixed headers no longer let the page show through.
- Related articles show three entries when you set no limit.
- Articles without a date no longer show "1 January 0001".
- Pages with a `feature.*` image use it in link previews.

## Check after you upgrade

- `mermaid` code blocks that used to show as code are now diagrams.
- If you have custom CSS for widths, spacing or image sizes, look at your homepage, a list and an article.

Blowfish now needs Hugo 0.169.0 or later, and no longer warns about Hugo versions that are newer than the theme.

## How to upgrade

If you installed Blowfish as a Hugo module:

```shell
hugo mod get -u
```

If you installed it as a Git submodule:

```shell
git submodule update --remote --merge
```

Coming from Blowfish 2? Follow the [upgrade guide]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}) first.

## Thank you

Many of these features started as your ideas. Thanks to [chris-gillatt](https://github.com/chris-gillatt) (editorial homepage and descriptions on cards), [stilicho2011](https://github.com/stilicho2011) (nested sections), [ferstar](https://github.com/ferstar) (Mermaid code blocks), [hyamanieu](https://github.com/hyamanieu) (sidenotes), [juanbretti](https://github.com/juanbretti) (link cards) and [GabrielClmcn](https://github.com/GabrielClmcn) (consent), and to everyone who reported issues.
