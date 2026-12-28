---
title: "Blowfish 3.15: dollar-sign math, clearer menus, and Windows builds that work again"
description: "Blowfish 3.15 adds opt-in $...$ inline math, tells screen readers what the language menu does and which page you are on, fixes builds on Windows, and makes article cards work on sites in a subfolder."
date: 2026-12-28
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.15 is out. It adds an opt-in way to write inline math with single dollar signs, makes the menus clearer for screen reader and keyboard users, fixes a build error on Windows, and has no breaking changes.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.15.0" target="_blank" >}}
Release notes on GitHub
{{< /button >}}

## Inline math with single dollar signs

Many Markdown tools write inline math as `$x_i$`. Until now, Blowfish needed `\(x_i\)` instead, so imported notes had to be rewritten. A new option accepts both on pages that use the `katex` shortcode:

```toml
# config/_default/params.toml
[katex]
  enableSingleDollar = true
```

```toml
# config/_default/markup.toml
[goldmark.extensions.passthrough.delimiters]
  block = [['\[', '\]'], ['$$', '$$']]
  inline = [['\(', '\)'], ['$', '$']]
```

It is off by default, because two prices in one sentence, such as `$5 and $10`, can be mistaken for math. The [shortcode docs]({{< ref "docs/shortcodes" >}}) have the details.

Thanks to [twj-ink](https://github.com/twj-ink) for this option.

## Menus that say where you are

The language menu used to be announced only as "EN". Screen readers now hear "Language: EN" and whether the list is open, and `Escape` closes it when focus is inside. The new label is translated into all 36 languages of the theme.

Links in the main menu, the subnavigation and the footer also tell screen readers which page or section you are on. Nothing changes visually.

## Search gives focus back

If you opened search with `/` or `Ctrl`/`Cmd` + `K` while nothing had focus, closing it sent the next `Tab` to the end of the page. Focus now goes to the search button, and the page does not scroll.

Thanks to [Timdebruijn](https://github.com/Timdebruijn) for all of these.

## Builds work again on Windows

Since 3.14.0, sites failed to build on Windows when Git had checked out the theme with Windows line endings. That is fixed.

Thanks to [vsrupeshkumar](https://github.com/vsrupeshkumar) for the fix.

## Article cards on sites in a subfolder

If your site lives under a path, such as `example.org/blog/`, the `article` shortcode showed nothing unless the link included that path. You can now leave it out, and links that include it keep working.

One thing to check before you upgrade such a site: two articles that embed each other make the build hang. This already happened on sites without a path, and it can now happen on yours too.

Thanks to [tiennm99](https://github.com/tiennm99) for the fix.

## Smaller fixes

- The label of the light/dark switcher stays in the language of the page on multilingual sites.
- The Bengali footer shows the name of the theme again.
- An outage of Ansible Galaxy no longer makes sites with several `ansible` cards on a page fail to build.

The supported Hugo range is now 0.170.0 to 0.173.1.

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

Thanks to [Timdebruijn](https://github.com/Timdebruijn), [twj-ink](https://github.com/twj-ink), [vsrupeshkumar](https://github.com/vsrupeshkumar), [tiennm99](https://github.com/tiennm99) and [ahugais](https://github.com/ahugais) for their contributions to this release, and to everyone who reported issues and reviewed changes.
