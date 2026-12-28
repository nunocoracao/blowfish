---
title: "Blowfish 3.14: search and code blocks for everyone, download buttons, and dark-mode printing"
description: "Blowfish 3.14 announces search results to screen readers, makes the code copy button work from the keyboard, adds icons and release versions to buttons, prints in light colours from dark mode, and adds options for inline CSS and Umami."
date: 2026-12-23
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.14 is out. It continues the accessibility work in search and code blocks, gives the `button` shortcode icons and a live release version, fixes printing from dark mode, adds two opt-in options, and has no breaking changes.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.14.0" target="_blank" >}}
Release notes on GitHub
{{< /button >}}

## Search tells you what it found

Search results used to appear without a word to screen reader users, and a search with no hits left an empty panel that looked the same as a search that had not run.

Now, once you pause typing, screen readers hear how many results there are, for example "Results: 24". When nothing matches, "No results" is also shown on screen. Both messages are translated into all 36 languages of the theme.

## The code copy button works from the keyboard

The copy button on code blocks only existed for mouse users: it was hidden in a way that also removed it from the tab order. It can now be reached with `Tab`, appears when it has focus, keeps focus after copying instead of sending you back to the top of the page, and announces "Copied" to screen readers. Nothing changes for mouse users.

Thanks to [Timdebruijn](https://github.com/Timdebruijn) for both of these.

## Download buttons with icons and a release version

The `button` shortcode has four new optional parameters: `icon`, `iconPosition`, `version` and `repo`. With `version="latest"` and a GitHub, Codeberg or other Forgejo/Gitea repository, Blowfish looks up the newest release when the site is built and shows it as a badge:

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
Download
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
Download
{{< /button >}}

Set `params.release.version` as a fallback, or `params.release.lookup = false` for offline builds. See the [`button` shortcode docs]({{< ref "docs/shortcodes-layout#button" >}}) for every option.

Thanks to [head1328](https://github.com/head1328) for this feature.

## Printing from dark mode

Printing a page while in dark mode gave white titles on white paper. Every dark-mode style is now switched off for print, so a page prints the same way from dark mode as from light mode.

## Opt-in inline CSS

A new `inlineCSS` option writes the stylesheet into the page instead of linking it, which removes one render-blocking request:

```toml
inlineCSS = true
```

It is off by default: every page gets bigger and the CSS is no longer cached between pages, so measure before you turn it on. The [configuration docs]({{< ref "docs/configuration" >}}) list the caveats.

Thanks to [alrayyes](https://github.com/alrayyes) for this option.

## Umami: change data before it is sent

Umami Analytics has a new `beforeSend` option. It names a JavaScript function that Umami calls before sending anything, so your site can change or drop what is recorded, for example to keep tokens in query strings out of your analytics:

```toml
[umamiAnalytics]
  beforeSend = "umamiBeforeSend"
```

It needs Umami 2.18 or later. The [partials docs]({{< ref "docs/partials#umami-analytics" >}}) have a complete example.

Thanks to [acpuchades](https://github.com/acpuchades) for this option, and for the dark-mode printing fix.

## Smaller fixes

- The Dutch "Updated" label now reads "Bijgewerkt".
- The documentation for these features is available in every language of the docs.

## Updated libraries

- Mermaid 13.0.0

The supported Hugo range is now 0.170.0 to 0.173.0.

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

Thanks to [Timdebruijn](https://github.com/Timdebruijn), [head1328](https://github.com/head1328), [acpuchades](https://github.com/acpuchades) and [alrayyes](https://github.com/alrayyes) for their contributions to this release, and to everyone who reported issues and reviewed changes.
