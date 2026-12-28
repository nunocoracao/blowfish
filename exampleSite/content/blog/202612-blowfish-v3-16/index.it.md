---
title: "Blowfish 3.16: pagine più veloci, nuovi layout e una documentazione per iniziare"
description: "Blowfish 3.16 serve immagini WebP responsive, riordina tutti i layout, aggiunge una homepage editoriale, elenchi in stile rivista, note a margine e schede di link, rinnova galleria e carosello e offre un avvio rapido in cinque minuti."
date: 2026-12-28T12:00:00Z
tags: ["blowfish", "hugo", "release", "performance"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.16 è disponibile ed è l'aggiornamento più grande dalla versione 3. Le pagine con immagini grandi si caricano molto più in fretta, tutti i layout sono stati riordinati, ci sono nuovi layout e shortcode da provare, e la documentazione ora inizia con una guida di cinque minuti. Nessuna opzione e nessun template è stato rimosso.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.16.0" target="_blank" >}}
Note di rilascio su GitHub
{{< /button >}}

## Pagine più veloci

Le immagini erano ciò che rallentava di più Blowfish. Immagini di testata, schede, sfondi, avatar e immagini nei tuoi articoli vengono ora convertiti in WebP e offerti in più dimensioni, così un telefono non scarica più un'immagine pensata per uno schermo desktop. Le pagine riservano anche lo spazio per le immagini, così il testo non salta durante il caricamento.

Non devi cambiare nulla: Hugo crea le immagini quando compila il tuo sito. Questi sono i punteggi di Lighthouse per le prestazioni su mobile e il tempo necessario perché sia visibile l'elemento più grande (LCP):

| Pagina | Punteggio | LCP | Download |
| --- | --- | --- | --- |
| Documentazione, homepage | 75 → 98 | 12,9 s → 2,3 s | 2,2 MB → 190 KB |
| Documentazione, Per iniziare | 75 → 98 | 9,8 s → 2,3 s | 1,6 MB → 167 KB |
| Piccolo blog, homepage | 100 → 100 | 1,7 s → 1,7 s | 1,4 MB → 472 KB |
| Piccolo blog, articolo | 99 → 100 | 1,8 s → 1,4 s | 115 KB → 71 KB |

La documentazione usa grandi immagini PNG, quindi è quella che ha guadagnato di più. Il piccolo blog era già veloce, e la sua homepage ora scarica un terzo dei dati.

Ogni valore è la mediana di tre esecuzioni di Lighthouse 13.2 sullo stesso computer, con strumenti di analisi e Firebase bloccati per entrambe le versioni. Il piccolo blog ha sei articoli, con foto fino a 24 megapixel. I tuoi punteggi dipendono dalle tue immagini, dal tuo hosting e dagli script di terze parti che aggiungi.

La prima build richiede più tempo, perché Hugo deve creare più immagini. Per mantenere i formati originali, imposta `enableWebP = false` in `params.toml`.

## Tutti i layout, riordinati

Homepage, elenchi e articoli si erano allontanati nel corso degli anni: larghezze, spazi e forme delle immagini diverse. Ora seguono un unico sistema. Il tuo sito resta riconoscibile, ma i bordi sono allineati, le schede hanno le stesse proporzioni e gli articoli senza indice sono centrati.

Puoi anche impostare la larghezza del testo con `article.contentWidth` e scegliere come vengono ritagliate le miniature e le immagini di testata. La [guida alle miniature]({{< ref "docs/thumbnails" >}}) mostra come fare.

## Nuovi layout da provare

- **Homepage editoriale:** una testata con il tuo logo, un titolo grande e una breve descrizione, con i tuoi articoli subito sotto. Imposta `homepage.layout = "editorial"`.
- **Elenchi in stile rivista:** un grande articolo di apertura seguito da una griglia di schede. Imposta `magazineView = true` per la homepage, gli elenchi o i termini.
- **Sezioni annidate:** `list.includeSubsections = true` elenca gli articoli di tutte le cartelle di una sezione, dal più recente.
- **Pagine dei tag più ricche:** `taxonomy.showArticles = true` mostra gli ultimi articoli di ogni tag.
- **Descrizioni sulle schede:** `list.showDescription = true` mostra la descrizione di un articolo al posto del riassunto.

I dettagli sono nella [documentazione dei layout della homepage]({{< ref "docs/homepage-layout" >}}).

## Galleria e carosello, rinnovati

Il carosello ora segue il dito, funziona con i tasti freccia e si ferma quando qualcuno prende il controllo o preferisce meno animazioni. La galleria può mostrare un'intera cartella di immagini in una riga, con le didascalie:

```md
{{</* gallery images="gallery/*" columns="3" /*/>}}
```

Le gallerie e i caroselli che hai già continuano a funzionare. Vedi gli [shortcode per immagini e video]({{< ref "docs/shortcodes-media" >}}).

## Note a margine e schede di link

Il nuovo shortcode `sidenote` mette una nota dietro un piccolo pulsante{{< sidenote >}}Come questa. Funziona senza JavaScript.{{< /sidenote >}} nel testo. Quando stampi la pagina, la nota appare tra parentesi.

`linkCard` mostra un'altra pagina come scheda di anteprima. Titolo, descrizione e immagine vengono recuperati quando il tuo sito viene compilato, quindi i tuoi lettori non caricano nulla dall'altro sito:

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

## Diagrammi in semplice Markdown

Un blocco di codice `mermaid` ora viene mostrato come diagramma, proprio come su GitHub. Lo shortcode `mermaid` funziona ancora.

## Ricerca per siti grandi

Fuse.js resta la ricerca predefinita. Se il tuo sito è grande, ora puoi usare la ricerca di Hugo nella stessa finestra: carica il suo indice in piccole parti invece che tutto insieme. Richiede Hugo 0.173 o successivo ed è ancora sperimentale in Hugo. La [documentazione di configurazione]({{< ref "docs/configuration#theme-parameters" >}}) spiega come attivarla.

## Analisi che attendono il consenso

Con `requireConsent = true`, Blowfish trattiene gli strumenti di analisi e Firebase finché il lettore non accetta. Non è incluso alcun banner: collega quello che preferisci, come mostra la [documentazione dei partial]({{< ref "docs/partials#chiedere-il-consenso" >}}).

## Una documentazione per iniziare

- L'[avvio rapido]({{< ref "docs/quick-start" >}}) ti porta da zero al primo articolo in cinque minuti.
- Le [ricette (in inglese)]({{< ref path="docs/recipes" lang="en" >}}) sono configurazioni complete da copiare: un blog, una documentazione, un portfolio, una pagina di foto e altro.
- La [guida per cambiare tema (in inglese)]({{< ref path="docs/switching-themes" lang="en" >}}) ti aiuta a passare da PaperMod, Congo o Stack.
- La pagina degli shortcode era molto lunga e ora è divisa in cinque pagine. I vecchi link funzionano ancora.
- La [pagina degli utenti]({{< ref "users" >}}) si può filtrare per tipo di sito, e puoi aggiungere il tuo con un breve modulo invece di una pull request.

## Correzioni minori

- Diversi colori hanno un contrasto migliore, e gli screen reader ora dicono che cosa significano icone, visualizzazioni e "mi piace".
- I menu e le testate fisse non lasciano più intravedere la pagina.
- Gli articoli correlati mostrano tre voci se non imposti un limite.
- Gli articoli senza data non mostrano più il 1° gennaio dell'anno 1.
- Le pagine con un'immagine `feature.*` la usano nelle anteprime dei link.

## Da controllare dopo l'aggiornamento

- I blocchi di codice `mermaid` che prima apparivano come codice ora sono diagrammi.
- Se hai CSS personalizzato per larghezze, spazi o dimensioni delle immagini, guarda la homepage, un elenco e un articolo.

Blowfish ora richiede Hugo 0.169.0 o successivo e non avvisa più per le versioni di Hugo più recenti del tema.

## Come aggiornare

Se hai installato Blowfish come modulo Hugo:

```shell
hugo mod get -u
```

Se lo hai installato come sottomodulo Git:

```shell
git submodule update --remote --merge
```

Arrivi da Blowfish 2? Segui prima la [guida all'aggiornamento]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Grazie

Molte di queste funzionalità sono nate dalle vostre idee. Grazie a [chris-gillatt](https://github.com/chris-gillatt) (homepage editoriale e descrizioni sulle schede), [stilicho2011](https://github.com/stilicho2011) (sezioni annidate), [ferstar](https://github.com/ferstar) (blocchi di codice Mermaid), [hyamanieu](https://github.com/hyamanieu) (note a margine), [juanbretti](https://github.com/juanbretti) (schede di link) e [GabrielClmcn](https://github.com/GabrielClmcn) (consenso), e a tutte le persone che hanno segnalato problemi.
