---
title: "Avvio rapido"
weight: 15
draft: false
description: "Da zero a un sito funzionante in cinque minuti."
featureimage: "images/v3/installation.png"
slug: "quick-start"
tags: ["installation", "docs"]
---

Ti servono [Git](https://git-scm.com/) e [Hugo](https://gohugo.io/installation/) 0.169.0 o successivo. Preferisci una procedura guidata? Esegui `npx blowfish-tools new mysite` e rispondi alle domande.

## Creare il sito

```shell
hugo new site mysite
cd mysite
git init
git submodule add -b main https://github.com/nunocoracao/blowfish.git themes/blowfish
```

## Configurarlo

Sostituisci tutto il contenuto di `hugo.toml` con questo:

```toml
baseURL = "https://example.com/"
locale = "it"
title = "Il mio sito"
theme = "blowfish"

[outputs]
  home = ["HTML", "RSS", "JSON"] # JSON: l'indice di ricerca

[params]
  colorScheme = "ocean"

[params.author]
  name = "Il tuo nome"
  headline = "Una frase su di te"

[params.homepage]
  layout = "profile"
  showRecent = true

[[menus.main]]
  name = "Articoli"
  pageRef = "posts"
```

## Scrivere un articolo

```shell
hugo new content posts/hello/index.md
```

Aggiungi qualche riga di testo a `content/posts/hello/index.md` e avvia il server. L'opzione `-D` include le bozze.

```shell
hugo server -D
```

Apri l'indirizzo mostrato da Hugo. Per aggiungere un'immagine all'articolo, salvala accanto al suo `index.md` con un nome che inizia con `feature`, come `feature.jpg`.

## Prossimi passi

Tutte le impostazioni funzionano da questo unico file, perché il tema fornisce i valori predefiniti. I siti più grandi spesso [dividono la configurazione in più file]({{< ref "docs/installation" >}}).

- Scegli un [layout per la homepage]({{< ref "docs/homepage-layout" >}}).
- Cerca un'impostazione in [Configurazione]({{< ref "docs/configuration" >}}).
- Arricchisci i contenuti con gli [shortcode]({{< ref "docs/shortcodes" >}}).
- Metti online il sito con [Hosting e deployment]({{< ref "docs/hosting-deployment" >}}).
