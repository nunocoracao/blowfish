---
title: "Blowfish 3.17: readable numbers, simpler navigation, and galleries that stay in place"
description: "Blowfish 3.17 formats large numbers in the language of the page, makes the header and breadcrumbs easier to use with a screen reader or keyboard, and fixes galleries inside tabs."
date: 2026-12-30
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.17 is out. It makes large numbers easier to read, simplifies the header and breadcrumbs for screen reader and keyboard users, and fixes galleries that covered the content below them. No option or template was removed, but check the note on custom CSS below.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.17.0" target="_blank" >}}
Release notes on GitHub
{{< /button >}}

## Numbers you can read

A GitHub card for a big repository used to show `1341123`. Large numbers now have thousands separators, and they follow the language of the page: `1,341,123` in English, `1.341.123` in German.

This covers the repository and Hugging Face cards, word counts, the number of articles per tag, and Firebase views and likes. Homepage buttons with a star count now shorten a million stars to `1M`. There is nothing to configure.

## One link instead of two

The logo and the site title in the header were two links to the same page. With the keyboard you had to tab past both, and screen readers read the title twice. They are now one link, and the header looks the same as before.

## Breadcrumbs you can jump to

Breadcrumbs are now a labelled navigation area, so screen reader users can jump straight to them and no longer hear the `/` between the links. The label is translated into all 36 languages of the theme.

Thanks to [Timdebruijn](https://github.com/Timdebruijn) for both of these.

## Galleries in tabs

In 3.16, a gallery inside a closed tab could cover the text and buttons below it once you opened the tab. Galleries now arrange themselves when they become visible, and image sizes set in your own CSS work again.

Thanks to [0zunu](https://github.com/0zunu) for the report.

## Background blur on phones

With background blur on, a strip at the bottom of the screen stayed sharp while the browser's address bar slid away. The blur now covers the whole screen.

Thanks to [tiennm99](https://github.com/tiennm99) for the fix.

## If you use custom CSS

Two selectors may need a small change:

- **Header title:** `.main-menu > a.truncate` is now `.main-menu > a .truncate`.
- **Breadcrumbs:** the list is now inside a `<nav>`, so `header > ol` is now `header > nav > ol`.

## Smaller fixes

- The French "scroll to top" and Simplified Chinese "skip to main content" labels now say the right thing.
- The search dialog no longer has a stray `ZgotmplZ` attribute in the HTML.
- KaTeX is updated to 0.19.3 and Chart.js to 4.6.4.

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

Thanks to [Timdebruijn](https://github.com/Timdebruijn), [tiennm99](https://github.com/tiennm99) and [ahugais](https://github.com/ahugais) for their contributions to this release, and to everyone who reported issues and reviewed changes.
