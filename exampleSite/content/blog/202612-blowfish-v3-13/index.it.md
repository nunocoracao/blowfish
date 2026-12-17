---
title: "Blowfish 3.13: navigazione più accessibile e una ricerca più ordinata"
description: "Blowfish 3.13 annuncia le nuove schede sui link del tema stesso, corregge il focus da tastiera nel menu mobile, riordina la ricerca e aggiunge un'opzione per togliere il titolo del sito dai titoli delle pagine."
date: 2026-12-17
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.13 è disponibile. Prosegue il lavoro sull'accessibilità della versione 3.12, corregge alcuni bug nella ricerca, negli shortcode e nei reindirizzamenti di lingua, aggiunge una nuova opzione e non contiene modifiche incompatibili.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.13.0" target="_blank" >}}
Note di rilascio su GitHub
{{< /button >}}

## I link del tema annunciano la nuova scheda

Blowfish 3.12 ha iniziato ad avvisare chi usa uno screen reader quando un link Markdown si apre in una nuova scheda. I link del tema stesso non lo facevano: le icone social, i pulsanti di condivisione, le voci di menu esterne, le card dei repository, i crediti nel footer e gli avatar di contributori e sponsor aprivano una nuova scheda senza dirlo.

Dalla versione 3.13 riportano tutti la stessa nota tradotta "(si apre in una nuova scheda)". Sui link con testo visibile la nota è invisibile e viene letta solo dagli screen reader. Sui link composti solo da un'icona fa parte dell'etichetta, quindi compare anche nel tooltip, per esempio "Github (si apre in una nuova scheda)". I link email restano invariati, perché non aprono una scheda.

Grazie a [Timdebruijn](https://github.com/Timdebruijn) per questo lavoro.

## Focus da tastiera nel menu mobile

Il menu mobile è una finestra di dialogo, ma il focus da tastiera non lo seguiva mai. Ora l'apertura del menu sposta il focus sul pulsante di chiusura, e la chiusura lo riporta al pulsante che lo ha aperto, così chi usa la tastiera o uno screen reader non perde la posizione nella pagina.

## Una ricerca più ordinata

Sono stati corretti due bug della ricerca:

- Aprire la ricerca con `/` o `Ctrl K`, oppure cancellare la query, non elenca più tutte le pagine del sito. Un campo di ricerca vuoto non mostra risultati.
- Premere `Enter` senza risultati non ricarica più la pagina.

## Correzioni agli shortcode

- **Formattazione nei passaggi:** il testo all'interno dello shortcode `steps` può di nuovo usare grassetto, link, elenchi e codice in linea.
- **Link alla stessa pagina:** un link come `[vedi sotto](#section)` all'interno di `alert`, `lead`, `step`, `stat`, `feature`, `keyword`, `accordionItem` o `timelineItem` ora punta alla pagina corrente. Prima puntava alla home page.

Grazie a [drupol](https://github.com/drupol) per la correzione di `steps` e a [comnam90](https://github.com/comnam90) per aver segnalato il bug dei link.

## Titoli di pagina senza il nome del sito

Per impostazione predefinita, il titolo di ogni pagina nel browser termina con il titolo del sito, come in "Installation · Blowfish". Una nuova opzione rimuove questo suffisso:

```toml
[seo]
  disableTitleSuffix = true
```

Si applica al `<title>` dell'HTML e al tag `<meta name="title">` di tutte le pagine tranne la home page. Usala insieme al parametro `seoTitle` del front matter per controllare completamente i titoli delle pagine.

## I reindirizzamenti di lingua rispettano i link diretti

Con `languageRedirect.enabled`, chi seguiva un link alla home page di un'altra lingua, come `/es/`, veniva rimandato alla home page della lingua del proprio browser. Il reindirizzamento in base alla lingua del browser ora avviene solo dalla home page della lingua predefinita, quindi i link diretti e i crawler dei motori di ricerca arrivano dove erano indirizzati. Una lingua scelta manualmente continua a essere ricordata in tutto il sito.

Grazie ad [acpuchades](https://github.com/acpuchades) per questa correzione e per la successiva.

## Gli eventi di Umami si caricano nell'ordine giusto

Il tracker di Umami ora viene caricato con `defer`, come nello snippet di Umami stesso. Gli eventi personalizzati inviati al termine del caricamento della pagina non vanno più persi perché il tracker non era ancora pronto.

## Librerie aggiornate

Le librerie incluse nel tema sono state aggiornate:

- Mermaid 12.4.1
- Chart.js 4.6.3

L'intervallo di versioni di Hugo supportato ora va da 0.169.0 a 0.172.3. I due avvisi di deprecazione che Hugo 0.169 e successivi mostravano per il file `head.html` del tema sono spariti.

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

Tre persone hanno dato il loro primo contributo in questa versione: [acpuchades](https://github.com/acpuchades), [aeciopires](https://github.com/aeciopires), [ChetanThapliyal](https://github.com/ChetanThapliyal). Grazie, e grazie a chi ha segnalato problemi e revisionato le modifiche.
