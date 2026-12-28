---
title: "Passare da un altro tema"
weight: 25
draft: false
description: "Come si chiamano in Blowfish le impostazioni di PaperMod, Congo e Stack."
featureimage: "images/v3/switching-themes.jpg"
slug: "switching-themes"
tags: ["installation", "docs"]
---

Il tuo Markdown resta com'è. Cambiano la configurazione, alcune chiavi del front matter e gli shortcode che facevano parte del vecchio tema.

1. Lavora su un branch, così il sito online continua a funzionare.
2. Sposta altrove le vecchie cartelle `layouts/` e `assets/`. I file al loro interno sostituiscono quelli di Blowfish.
3. Installa Blowfish e parti dalla piccola configurazione in [Avvio rapido]({{< ref "docs/quick-start" >}}).
4. Rinomina le impostazioni e il front matter come indicato sotto.
5. Esegui `hugo server`. Hugo indica ogni shortcode che non trova, con il file e la riga.

## Immagini

I tre temi impostano l'immagine principale di un articolo in modi diversi. Blowfish cerca nella cartella dell'articolo un'immagine il cui nome inizia con `feature`. L'articolo deve quindi avere una cartella propria, come `posts/hello/index.md`. Per usare un'immagine che si trova altrove, imposta `featureimage` nel front matter.

## Da PaperMod

| PaperMod | Blowfish |
| --- | --- |
| `cover.image` | Un'immagine chiamata `feature*` accanto all'articolo, oppure `featureimage` |
| `cover.caption` | `featureimagecaption`, mostrata con `heroStyle: "big"` |
| `cover.hiddenInSingle` | `showHero: false` |
| `ShowToc` | `showTableOfContents` |
| `ShowReadingTime`, `ShowWordCount` | `showReadingTime`, `showWordCount` |
| `ShowPostNavLinks` | `showPagination` |
| `ShowBreadCrumbs` | `showBreadcrumbs` |
| `ShareButtons` | `sharingLinks` |
| `ShowCodeCopyButtons` | `enableCodeCopy` |
| `editPost.URL`, `editPost.appendFilePath` | `editURL`, `editAppendPath`, con `showEdit` attivo |
| `searchHidden` | `excludeFromSearch` |
| `defaultTheme` | `defaultAppearance` e `autoSwitchAppearance` |
| `profileMode` | `homepage.layout = "profile"` |
| `homeInfoParams` | `homepage.layout = "page"`, con il testo in `content/_index.md` |
| `socialIcons` | `links` sotto `params.author` |
| `content/search.md` | Non serve. Imposta `enableSearch` e mantieni `JSON` in `outputs.home` |
| `content/archives.md` | Non serve. Imposta `list.groupByYear` |

In PaperMod la maggior parte di queste impostazioni vale per tutto il sito e si trova sotto `params`. In Blowfish quelle che riguardano gli articoli vanno sotto `params.article` e si possono cambiare per ogni pagina nel front matter.

## Da Congo

Blowfish è nato da Congo, quindi la maggior parte delle impostazioni ha lo stesso nome, e anche la cartella `config/_default` è organizzata allo stesso modo.

| Congo | Blowfish |
| --- | --- |
| Immagini chiamate `feature*`, `cover*` o `thumbnail*` | Funzionano gli stessi nomi |
| `enableImageWebp` | `enableWebP` |
| `header.layout = "hamburger"` o `"hybrid"` | `header.layout = "basic"`. Sugli schermi piccoli il pulsante del menu compare da solo |
| `homepage.recentLimit` | `homepage.showRecentItems` |
| `header.logo` | `logo` nel file della lingua |
| `plausibleAnalytics` | Aggiungi lo script in `layouts/partials/extend-head.html` |
| `profile` (shortcode) | Nessuno. Usa il layout `profile` della homepage |

Gli shortcode `alert`, `badge`, `button`, `chart`, `figure`, `gist`, `icon`, `katex`, `lead` e `mermaid` esistono in entrambi i temi.

## Da Stack

| Stack | Blowfish |
| --- | --- |
| `image` | Un'immagine chiamata `feature*` accanto all'articolo, oppure `featureimage` |
| `toc` | `showTableOfContents` |
| `math` | Lo shortcode [`katex`]({{< ref "docs/shortcodes-code#katex" >}}), una volta in un punto qualsiasi della pagina |
| `readingTime` | `showReadingTime` |
| `comments` | `showComments`, con il codice del tuo provider in `layouts/partials/comments.html` |
| `widgets` con `search` | `enableSearch` |
| `widgets` con `archives` | `list.groupByYear` |
| `widgets` con `categories` o `tag-cloud` | Una voce di menu con `pageRef = "categories"` o `"tags"` |
| `youtube` (shortcode) | Lo shortcode `youtube` di Hugo, oppure `youtubeLite` |
| `quote` (shortcode) | Una citazione Markdown |

Blowfish non ha una barra laterale con widget.

## Controllare il risultato

- Gli indirizzi dipendono dai tuoi contenuti e dall'impostazione `permalinks` di Hugo, non dal tema. Mantieni quell'impostazione e i vecchi link continueranno a funzionare.
- Confronta l'elenco delle pagine in `/sitemap.xml` prima e dopo.
- Apri un articolo con immagini, codice e una tabella, sia in modalità chiara sia in modalità scura.
