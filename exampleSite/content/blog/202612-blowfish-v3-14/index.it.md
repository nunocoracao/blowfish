---
title: "Blowfish 3.14: ricerca e blocchi di codice per tutti, pulsanti di download e stampa dalla modalità scura"
description: "Blowfish 3.14 annuncia i risultati di ricerca agli screen reader, rende il pulsante di copia del codice utilizzabile da tastiera, aggiunge icone e versioni ai pulsanti, stampa in colori chiari dalla modalità scura e aggiunge opzioni per il CSS inline e Umami."
date: 2026-12-23
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.14 è disponibile. Prosegue il lavoro sull'accessibilità di ricerca e blocchi di codice, dà allo shortcode `button` icone e l'ultima versione rilasciata, corregge la stampa dalla modalità scura, aggiunge due opzioni facoltative e non contiene modifiche incompatibili.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.14.0" target="_blank" >}}
Note di rilascio su GitHub
{{< /button >}}

## La ricerca dice cosa ha trovato

I risultati di ricerca comparivano senza che gli screen reader dicessero nulla, e una ricerca senza risultati lasciava un pannello vuoto, identico a una ricerca non ancora avviata.

Ora, appena smetti di digitare per un attimo, gli screen reader annunciano quanti risultati ci sono, ad esempio "Risultati: 24". Quando non c'è nessuna corrispondenza, sullo schermo compare anche "Nessun risultato". Entrambi i messaggi sono tradotti in tutte le 36 lingue del tema.

## Il pulsante di copia del codice funziona da tastiera

Il pulsante di copia dei blocchi di codice esisteva solo per chi usa il mouse: era nascosto in un modo che lo toglieva anche dall'ordine di tabulazione. Ora si raggiunge con `Tab`, compare quando ha il focus, mantiene il focus dopo la copia invece di riportarti all'inizio della pagina e annuncia "Copiato" agli screen reader. Per chi usa il mouse non cambia nulla.

Grazie a [Timdebruijn](https://github.com/Timdebruijn) per entrambe le modifiche.

## Pulsanti di download con icone e versione

Lo shortcode `button` ha quattro nuovi parametri facoltativi: `icon`, `iconPosition`, `version` e `repo`. Con `version="latest"` e un repository su GitHub, Codeberg o un altro server Forgejo/Gitea, Blowfish recupera l'ultima release durante la build del sito e la mostra come badge:

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
Scarica
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
Scarica
{{< /button >}}

Imposta `params.release.version` come valore di riserva, oppure `params.release.lookup = false` per le build offline. Tutte le opzioni sono nella [documentazione dello shortcode `button`]({{< ref "docs/shortcodes-layout#button" >}}).

Grazie a [head1328](https://github.com/head1328) per questa funzione.

## Stampare dalla modalità scura

Stampare una pagina in modalità scura dava titoli bianchi su carta bianca. Ora in stampa tutti gli stili della modalità scura sono disattivati, quindi una pagina si stampa allo stesso modo dalla modalità scura e da quella chiara.

## CSS inline facoltativo

La nuova opzione `inlineCSS` scrive il foglio di stile direttamente nella pagina invece di collegarlo, eliminando una richiesta che blocca il rendering:

```toml
inlineCSS = true
```

È disattivata per impostazione predefinita: ogni pagina diventa più grande e il CSS non viene più messo in cache tra le pagine, quindi misura prima di attivarla. La [documentazione della configurazione]({{< ref "docs/configuration" >}}) elenca i limiti.

Grazie a [alrayyes](https://github.com/alrayyes) per questa opzione.

## Umami: modificare i dati prima dell'invio

Umami Analytics ha una nuova opzione `beforeSend`. Indica una funzione JavaScript che Umami chiama prima di inviare qualsiasi dato, così il tuo sito può modificare o scartare ciò che viene registrato, ad esempio per tenere fuori dalle statistiche i token nelle query string:

```toml
[umamiAnalytics]
  beforeSend = "umamiBeforeSend"
```

Richiede Umami 2.18 o successivo. La [documentazione dei partial]({{< ref "docs/partials#umami-analytics" >}}) contiene un esempio completo.

Grazie a [acpuchades](https://github.com/acpuchades) per questa opzione e per la correzione della stampa dalla modalità scura.

## Correzioni minori

- L'etichetta olandese per "Aggiornato" ora è scritta correttamente: "Bijgewerkt".
- La documentazione di queste funzioni è disponibile in tutte le lingue della documentazione.

## Librerie aggiornate

- Mermaid 13.0.0

L'intervallo di versioni di Hugo supportato è ora da 0.170.0 a 0.173.0.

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

Grazie a [Timdebruijn](https://github.com/Timdebruijn), [head1328](https://github.com/head1328), [acpuchades](https://github.com/acpuchades) e [alrayyes](https://github.com/alrayyes) per i loro contributi a questa versione, e a tutte le persone che hanno segnalato problemi e revisionato le modifiche.
