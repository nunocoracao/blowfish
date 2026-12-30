---
title: "Blowfish 3.17: numeri leggibili, navigazione più semplice e gallerie che restano al loro posto"
description: "Blowfish 3.17 formatta i numeri grandi nella lingua della pagina, rende l'intestazione e il percorso di navigazione più facili da usare con screen reader o tastiera e corregge le gallerie all'interno delle schede."
date: 2026-12-30
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.17 è disponibile. Rende più leggibili i numeri grandi, semplifica l'intestazione e il percorso di navigazione per chi usa screen reader o tastiera e corregge le gallerie che coprivano il contenuto sottostante. Nessuna opzione e nessun template sono stati rimossi, ma leggi la nota sul CSS personalizzato più avanti.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.17.0" target="_blank" >}}
Note di rilascio su GitHub
{{< /button >}}

## Numeri che si leggono

La scheda GitHub di un repository grande mostrava `1341123`. Ora i numeri grandi hanno i separatori delle migliaia, secondo la lingua della pagina: `1,341,123` in inglese, `1.341.123` in tedesco.

Vale per le schede dei repository e di Hugging Face, il numero di parole, il numero di articoli per tag e le visualizzazioni e i "mi piace" di Firebase. I pulsanti della homepage con il numero di stelle ora abbreviano un milione di stelle in `1M`. Non c'è nulla da configurare.

## Un link invece di due

Il logo e il titolo del sito nell'intestazione erano due link alla stessa pagina. Con la tastiera bisognava passare da entrambi, e gli screen reader leggevano il titolo due volte. Ora sono un unico link, e l'aspetto dell'intestazione non cambia.

## Un percorso di navigazione facile da raggiungere

Il percorso di navigazione è ora un'area di navigazione con un nome: chi usa uno screen reader può raggiungerlo direttamente e non sente più la `/` tra i link. Il nome è tradotto in tutte le 36 lingue del tema.

Grazie a [Timdebruijn](https://github.com/Timdebruijn) per entrambe le modifiche.

## Gallerie nelle schede

Nella versione 3.16, una galleria in una scheda chiusa poteva coprire il testo e i pulsanti sottostanti quando si apriva la scheda. Ora le gallerie si dispongono quando diventano visibili, e le dimensioni delle immagini impostate nel tuo CSS funzionano di nuovo.

Grazie a [0zunu](https://github.com/0zunu) per la segnalazione.

## Sfocatura dello sfondo sui telefoni

Con la sfocatura dello sfondo attiva, una striscia in fondo allo schermo restava nitida mentre la barra degli indirizzi del browser scompariva. Ora la sfocatura copre tutto lo schermo.

Grazie a [tiennm99](https://github.com/tiennm99) per la correzione.

## Se usi CSS personalizzato

Due selettori potrebbero richiedere una piccola modifica:

- **Titolo nell'intestazione:** `.main-menu > a.truncate` diventa `.main-menu > a .truncate`.
- **Percorso di navigazione:** l'elenco è ora dentro un `<nav>`, quindi `header > ol` diventa `header > nav > ol`.

## Correzioni minori

- Le etichette "torna all'inizio" in francese e "vai al contenuto" in cinese semplificato ora dicono la cosa giusta.
- La finestra di ricerca non ha più un attributo `ZgotmplZ` superfluo nell'HTML.
- KaTeX è aggiornato alla versione 0.19.3 e Chart.js alla 4.6.4.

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

Grazie a [Timdebruijn](https://github.com/Timdebruijn), [tiennm99](https://github.com/tiennm99) e [ahugais](https://github.com/ahugais) per i loro contributi a questa versione, e a tutte le persone che hanno segnalato problemi e revisionato le modifiche.
