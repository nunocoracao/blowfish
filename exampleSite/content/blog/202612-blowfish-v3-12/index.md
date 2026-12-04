---
title: "Blowfish 3.12: accessible external links and a richer llms.txt"
description: "Blowfish 3.12 tells screen reader users when a link opens in a new tab, adds page descriptions to llms.txt, and updates the bundled libraries."
date: 2026-12-04
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.12 is out. It is a small release: one accessibility improvement, a more useful `llms.txt`, updated bundled libraries, and no breaking changes.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.12.0" target="_blank" >}}
Release notes on GitHub
{{< /button >}}

## External links announce the new tab

By default, Blowfish opens external Markdown links in a new tab. Until now, nothing told screen reader users that this was about to happen, and they could end up in a new tab where the back button no longer works.

From 3.12, those links carry a translated "(opens in a new tab)" note that screen readers announce after the link text. The note is invisible on the page and stays out of your search index, RSS feed, and summaries. It is available in all 36 languages the theme supports.

The note follows the existing `article.externalLinkForceNewTab` option. Turn that off and both the new tab and the note go away:

```toml
[article]
  externalLinkForceNewTab = false
```

Thanks to [Timdebruijn](https://github.com/Timdebruijn) for this contribution.

## Page descriptions in llms.txt

If your site publishes an `llms.txt`, each entry now ends with a short note taken from the page's `description`, or from its summary when there is no description:

```text
- [Installation](https://example.com/docs/installation/): How to install the Blowfish theme.
```

Pages without either are listed as before. For the best result, give your pages a concise `description`. Thanks to [PierreMesure](https://github.com/PierreMesure).

## Updated libraries

The libraries bundled with the theme are updated:

- Mermaid 12.4.0
- Chart.js 4.6.2
- lite-youtube-embed 0.4.0 (this version changes how playback starts on iPhone and iPad Safari)

The supported Hugo range is now 0.168.0 to 0.171.0.

## A blog for this site

The Guides section of this site is now the blog you are reading, and old `/guides/` links redirect here. Posts from the community are welcome: [see how to write one]({{< ref "blog/template" >}}).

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

Four people made their first contribution in this release: [mario-ebenhofer](https://github.com/mario-ebenhofer), [steve-legere](https://github.com/steve-legere), [sebastianolmos](https://github.com/sebastianolmos), [Timdebruijn](https://github.com/Timdebruijn). Thank you, and thanks to everyone who reported issues and reviewed changes.
