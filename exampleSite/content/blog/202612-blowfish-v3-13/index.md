---
title: "Blowfish 3.13: more accessible navigation and a tidier search"
description: "Blowfish 3.13 announces new tabs on the theme's own links, fixes keyboard focus in the mobile menu, tidies up search, and adds an option to drop the site title from page titles."
date: 2026-12-17
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.13 is out. It continues the accessibility work from 3.12, fixes a handful of bugs in search, shortcodes and language redirects, adds one new option, and has no breaking changes.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.13.0" target="_blank" >}}
Release notes on GitHub
{{< /button >}}

## New tabs are announced on the theme's own links

Blowfish 3.12 told screen reader users when a Markdown link opens in a new tab. The theme's own links did not: social icons, sharing buttons, external menu entries, repository cards, the footer credits, and contributor and sponsor avatars all opened a new tab without saying so.

From 3.13, they all carry the same translated "(opens in a new tab)" note. On links with visible text the note is invisible and only read by screen readers. On icon-only links it is part of the label, so it also shows in the tooltip, for example "Github (opens in a new tab)". Email links are left alone, because they do not open a tab.

Thanks to [Timdebruijn](https://github.com/Timdebruijn) for this work.

## Keyboard focus in the mobile menu

The mobile menu is a dialog, but keyboard focus never followed it. Opening the menu now moves focus to its close button, and closing it returns focus to the button that opened it, so keyboard and screen reader users keep their place on the page.

## A tidier search

Two search bugs are fixed:

- Opening search with `/` or `Ctrl K`, or deleting your query, no longer lists every page on the site. An empty search field now shows no results.
- Pressing `Enter` with no results no longer reloads the page.

## Shortcode fixes

- **Formatting inside steps:** text inside the `steps` shortcode can use bold, links, lists and inline code again.
- **Same-page links:** a link such as `[see below](#section)` inside `alert`, `lead`, `step`, `stat`, `feature`, `keyword`, `accordionItem` or `timelineItem` now points to the current page. It used to point to the home page.

Thanks to [drupol](https://github.com/drupol) for the `steps` fix and to [comnam90](https://github.com/comnam90) for reporting the link bug.

## Page titles without the site name

By default, the browser title of every page ends with your site title, as in "Installation · Blowfish". A new option removes that suffix:

```toml
[seo]
  disableTitleSuffix = true
```

It applies to the HTML `<title>` and the `<meta name="title">` tag of every page except the home page. Combine it with the `seoTitle` front matter parameter to control page titles fully.

## Language redirects respect direct links

With `languageRedirect.enabled`, a visitor who followed a link to another language's home page, such as `/es/`, was sent back to the home page of their browser's language. The browser-language redirect now runs only from the default language's home page, so direct links and search crawlers land where they were pointed. A language the visitor chose by hand is still remembered everywhere.

Thanks to [acpuchades](https://github.com/acpuchades) for this fix, and for the next one.

## Umami events load in order

The Umami tracker now loads with `defer`, as in Umami's own snippet. Custom events sent when the page finishes loading no longer get lost because the tracker was not ready yet.

## Updated libraries

The libraries bundled with the theme are updated:

- Mermaid 12.4.1
- Chart.js 4.6.3

The supported Hugo range is now 0.169.0 to 0.172.3. The two deprecation warnings that Hugo 0.169 and later printed for the theme's `head.html` are gone.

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

Three people made their first contribution in this release: [acpuchades](https://github.com/acpuchades), [aeciopires](https://github.com/aeciopires), [ChetanThapliyal](https://github.com/ChetanThapliyal). Thank you, and thanks to everyone who reported issues and reviewed changes.
