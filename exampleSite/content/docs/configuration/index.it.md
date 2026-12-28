---
date: 2020-08-14
title: "Configurazione"
weight: 40
draft: false
description: "Tutte le configurazioni disponibili in Blowfish."
featureimage: "images/v3/configuration-system.png"
slug: "configurazioni"
tags: ["config", "docs"]
series: ["Documentazione"]
series_order: 4
---

Blowfish è un tema altamente personalizzabile e utilizza alcune delle più recenti funzionalità di Hugo per semplificarne la configurazione.

Il tema viene fornito con una configurazione predefinita che ti consente di essere operativo con un blog di base o un sito Web statico.

{{< alert "wand-magic-sparkles" >}}
Lavori con un agente di programmazione IA? Blowfish include una **skill per agenti** che insegna ad agenti come Claude Code a installare, configurare e usare il tema — consulta la [pagina di installazione]({{< ref "docs/installation" >}}) per configurarla.
{{< /alert >}}

> I file di configurazione forniti con il tema sono forniti in formato TOML dato che questa è la sintassi predefinita di Hugo. Sentiti libero di convertire la tua configurazione in YAML o JSON se lo desideri.

La configurazione predefinita del tema è documentata in ogni file in modo da poter regolare liberamente le impostazioni per soddisfare le proprie esigenze.

{{< alert >}}
Come indicato nelle [istruzioni di installazione]({{< ref "/docs/installation#imposta-i-file-di-configurazione-del-tema" >}}), dovresti adattare la configurazione del tema modificando i file nella cartella `config/_default/` del tuo progetto Hugo ed eliminare il file `hugo.toml` nella radice del progetto.
{{< /alert >}}

## Configurazioni del sito

Le variabili di configurazione standard di Hugo sono rispettate in tutto il tema, tuttavia ci sono alcune cose specifiche da configurare per ottenere la migliore esperienza.

La configurazione del sito viene gestita tramite il file `config/_default/hugo.toml`. La tabella seguente descrive tutte le impostazioni di cui si avvale Blowfish.

Tieni presente che i nomi delle variabili forniti in questa tabella utilizzano il punto per semplificare la struttura dei dati TOML (ad esempio, `outputs.home` si riferisce a `[outputs] home`).

<!-- prettier-ignore-start -->
| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `theme` | `"blowfish"` | Quando si utilizzano i moduli Hugo, questo valore di configurazione deve essere rimosso. Per tutti gli altri tipi di installazione, questo deve essere impostato su `blowfish` affinché il tema funzioni. |
| `baseURL` | _Not set_ | L'URL della radice del sito web. |
| `defaultContentLanguage` | `"en"` | Questo valore determina la lingua predefinita dei componenti del tema e dei contenuti. Consulta la sezione [lingua e i18n](#lingua-e-i18n) più avanti per i codici delle lingue supportate. |
| `enableRobotsTXT` | `true` | Se abilitato, verrà creato un file `robots.txt` nella radice del sito che consentirà ai motori di ricerca di eseguire la scansione dell'intero sito. Se preferisci fornire il tuo file `robots.txt` predefinito, impostalo su `false` e posiziona il file nella directory `static`. Per un controllo completo, puoi fornire un [layout personalizzato]({{< ref "content-examples#layout-personalizzati" >}}) per generare questo file. |
| `pagination.pagerSize` | `10` | Il numero di articoli elencati in ciascuna pagina dell'elenco degli articoli. |
| `summaryLength` | `0` | Il numero di parole utilizzate per generare il riepilogo dell'articolo quando non ne viene fornita una nella [front matter]({{< ref "front-matter" >}}). Un valore pari a `0` utilizzerà la prima frase. Questo valore non ha effetto quando i riepiloghi sono nascosti. |
| `outputs.home` | `["HTML", "RSS", "JSON"]` | I formati di output generati per il sito. Blowfish richiede HTML, RSS e JSON affinché tutti i componenti del tema funzionino correttamente. |
| `permalinks` | _Not set_ | Fare riferimento alla [documentazione di Hugo](https://gohugo.io/configuration/permalinks/) per la configurazione del permalink. |
| `taxonomies` | _Not set_ | Fare riferimento alla sezione [Organizzazione dei contenuti]({{< ref "getting-started#organizzazione-dei-contenuti" >}}) per la configurazione della tassonomia. |
<!-- prettier-ignore-end -->

## Miniature

Blowfish è stato creato in modo che sia facile aggiungere supporto visivo ai tuoi articoli. Se hai familiarità con la struttura degli articoli di Hugo, devi solo inserire un file immagine (quasi tutti i formati sono supportati ma consigliamo `.png` o `.jpg`) che inizi con `feature*` all'interno della cartella dell'articolo. E questo è tutto, Blowfish sarà quindi in grado di utilizzare l'immagine sia come miniatura all'interno del tuo sito web sia per le schede <a target="_blank" href="https://oembed.com/">oEmbed</a> su piattaforme sociali.

[Qui]({{< ref "thumbnails" >}}) c'è anche una guida con maggiori informazioni e un [esempio]({{< ref "thumbnail_sample" >}}) se vuoi vedere come puoi farlo.

## Lingua e i18n

Blowfish è ottimizzato per siti Web multilingue completi e le risorse tematiche sono tradotte in diverse lingue immediatamente. La configurazione della lingua ti consente di generare più versioni dei tuoi contenuti per fornire un'esperienza personalizzata ai tuoi visitatori nella loro lingua madre.

### Citazioni della pagina 404

La pagina 404 mostra una citazione cinematografica casuale nella lingua attiva del sito. Puoi sostituire le citazioni incluse aggiungendo un file `data/quotes404.json` al tuo sito. Ogni elemento richiede `line` e `source`; usa `lang` per indicare una lingua. I codici possono essere completi, come `pt-PT`, o di base, come `pt`. Le citazioni senza `lang` sono considerate in inglese per retrocompatibilità.

```json
[
  {
    "lang": "en",
    "line": "You shall not pass!",
    "source": "The Fellowship of the Ring (2001)"
  },
  {
    "lang": "pt-PT",
    "line": "Não passarás!",
    "source": "The Fellowship of the Ring (2001)"
  }
]
```

Blowfish cerca prima una corrispondenza esatta della lingua, poi la lingua di base, poi l'inglese. Se non ne trova nessuna, sceglie tra tutte le citazioni configurate.

Il tema attualmente supporta le seguenti lingue per impostazione predefinita:

| Lingua                         | Codice  |
| ------------------------------ | ------- |
| Arabo                          | `ar`    |
| Basco                          | `eu`    |
| Bulgaro                        | `bg`    |
| Bengalese                      | `bn`    |
| Catalano                       | `ca`    |
| Ceco                           | `cs`    |
| Tedesco                        | `de`    |
| Inglese                        | `en`    |
| Esperanto                      | `eo`    |
| Spagnolo (Spagna)              | `es`    |
| Finlandese                     | `fi`    |
| Francese                       | `fr`    |
| Galiziano                      | `gl`    |
| Ebraico                        | `he`    |
| Croato                         | `hr`    |
| Ungherese                      | `hu`    |
| Indonesiano                    | `id`    |
| Italiano                       | `it`    |
| Giapponese                     | `ja`    |
| Coreano                        | `ko`    |
| Olandese                       | `nl`    |
| Persiano                       | `fa`    |
| Polacco                        | `pl`    |
| Portoghese (Brasile)           | `pt-br` |
| Portoghese (Portogallo)        | `pt-pt` |
| Rumeno                         | `ro`    |
| Russo                          | `ru`    |
| Thailandese                    | `th`    |
| Turco                          | `tr`    |
| Vietnamita                     | `vi`    |
| Ucraino                        | `uk`    |
| Cinese semplificato (Cina)     | `zh-cn` |
| Cinese tradizionale (Taiwan)   | `zh-tw` |

Le traduzioni predefinite possono essere sovrascritte creando un file personalizzato in `i18n/[code].yaml` che contiene le stringhe di traduzione. Puoi anche utilizzare questo metodo per aggiungere nuove lingue. Se desideri condividere una nuova traduzione con la community, [apri una richiesta pull](https://github.com/nunocoracao/blowfish/pulls).

### Configurazione

Per essere il più flessibili possibile, è necessario creare un file di configurazione lingua per ciascuna lingua sul sito web. Per impostazione predefinita Blowfish include una configurazione della lingua inglese in `config/_default/languages.en.toml`.

Il file predefinito può essere utilizzato come modello per creare lingue aggiuntive o rinominato se desideri creare il tuo sito web in una lingua diversa dall'inglese. Basta nominare il file utilizzando il formato `languages.[language-code].toml`.

{{< alert >}}
**Nota:** assicurati che il parametro `defaultContentLanguage` nella [configurazione del sito](#configurazioni-del-sito) corrisponda al codice della lingua nel nome del file di configurazione della lingua.  
{{< /alert >}}

#### Globale

<!-- prettier-ignore-start -->
| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `locale` | `"en"` | Il codice della lingua Hugo per questo file. Può essere una lingua di livello superiore (ad esempio `en`) o una variante secondaria (ad esempio `en-au`) e deve corrispondere al codice della lingua nel nome del file. Hugo si aspetta che questo valore sia sempre in minuscolo. Per una corretta conformità HTML, imposta il parametro `isoCode` che fa distinzione tra maiuscole e minuscole. |
| `label` | `"English"` | Il nome della lingua. |
| `weight` | `1` | Il peso determina l'ordine delle lingue durante la creazione di siti multilingue. |
| `title` | `"Blowfish"` | Il titolo del sito web. Questo verrà visualizzato nell'intestazione e nel piè di pagina del sito. |
<!-- prettier-ignore-end -->

#### Parametri

<!-- prettier-ignore-start -->
| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `params.displayName` | `"EN"` | Il nome utilizzato quando la lingua appare sul sito web. |
| `params.isoCode` | `"en"` | Il codice della lingua ISO per scopi di metadati HTML. Può essere una lingua di livello superiore (es. `en`) o una sottovariante (es. `en-AU`). |
| `params.rtl` | `false` | Se si tratta o meno di una lingua RTL. Imposta su `true` per ridisporre il contenuto da destra a sinistra. Blowfish supporta pienamente l'uso simultaneo delle lingue RTL e LTR e si adatterà dinamicamente ad entrambe. |
| `params.dateFormat` | `"2 January 2006"` | Come vengono formattate le date in questa lingua. Fare riferimento alla [documentazione di Hugo](https://gohugo.io/functions/time/format/#layout-string) per i formati accettabili. |
| `params.logo` | _Not set_ | Il percorso relativo al file del logo del sito all'interno della cartella `assets/`. Il file del logo deve essere fornito con una risoluzione 2x e supporta qualsiasi dimensione dell'immagine. |
| `params.secondaryLogo` | _Not set_ | Il percorso relativo al file del logo secondario del sito all'interno della cartella `assets/`. Il file del logo deve essere fornito con una risoluzione 2x e supporta qualsiasi dimensione dell'immagine. Dovrebbe avere uno schema di colori invertito o in contrasto rispetto a `logo`. Se impostato, questo logo viene mostrato quando gli utenti passano a un aspetto diverso da `defaultAppearance`. |
| `params.description` | _Not set_ | La descrizione del sito web. Viene utilizzata nei metadati del sito. |
| `params.copyright` | _Not set_ | Una stringa Markdown per il messaggio di copyright nel piè di pagina del sito. Può includere il segnaposto { year } per inserire dinamicamente l'anno corrente. Se non viene fornita, Blowfish genera automaticamente una stringa di copyright usando il `title` del sito. |

<!-- prettier-ignore-end -->

##### Autore

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `params.author.name` | _Not set_ | Il nome dell'autore. Viene mostrato nel piè di pagina degli articoli e nella homepage quando si usa il layout profilo. |
| `params.author.email` | _Not set_ | L'email dell'autore. Viene usata se è attiva la funzione di risposta via email. |
| `params.author.image` | _Not set_ | Percorso del file immagine dell'autore. L'immagine dovrebbe avere proporzioni 1:1. Può trovarsi nella cartella `assets/` del sito o essere un URL esterno. |
| `params.author.imageQuality` | `96` | L'immagine dell'autore viene trattata come immagine di "alta qualità" per ridurre al minimo gli artefatti nella homepage. Valori da 1 a 100. |
| `params.author.headline` | _Not set_ | Una stringa Markdown con il motto dell'autore. Viene mostrata nella homepage con layout profilo, sotto il nome dell'autore. |
| `params.author.bio` | _Not set_ | Una stringa Markdown con la biografia dell'autore. Viene mostrata nel piè di pagina degli articoli. |
| `params.author.links` | _Not set_ | I link da mostrare accanto ai dettagli dell'autore. Il file di configurazione contiene link di esempio che basta decommentare per attivarli. L'ordine in cui i link vengono mostrati è quello in cui compaiono nell'array. Puoi aggiungere link personalizzati fornendo le relative icone SVG in `assets/icons/`. |
<!-- prettier-ignore-end -->

### Reindirizzamento della lingua lato client

Blowfish può, se lo desideri, reindirizzare i visitatori alla pagina tradotta corrispondente interamente nel browser. La funzione è disattivata per impostazione predefinita, non richiede componenti lato server e usa `localStorage` invece dei cookie per ricordare le scelte fatte con il menu a discesa delle lingue.

Quando è attiva, il reindirizzamento in base alla lingua del browser avviene per impostazione predefinita solo nelle homepage. Se nessuna delle lingue del browser del visitatore corrisponde a una traduzione disponibile, Blowfish può reindirizzare a `fallbackLanguage` quando quella traduzione esiste. Se `fallbackLanguage` non è impostato, Blowfish usa la lingua predefinita dei contenuti di Hugo. Una lingua scelta manualmente dal menu a discesa viene memorizzata e ha la precedenza nelle visite successive, quando la pagina corrente ha un URL tradotto corrispondente.

```toml
[languageRedirect]
  enabled = false
  storageKey = "blowfish_preferred_language"
  # fallbackLanguage = "en"
  browserRedirectHomeOnly = true
  storedLanguageRedirect = true
```

### Menu

Blowfish supporta anche configurazioni dei menu specifiche per lingua. I file di configurazione dei menu seguono lo stesso formato di denominazione dei file delle lingue. Basta indicare il codice della lingua nel nome del file per dire a Hugo a quale lingua si riferisce.

I file di configurazione dei menu hanno nomi nel formato `menus.[language-code].toml`. Assicurati sempre che il codice della lingua usato nella configurazione dei menu corrisponda a quello della configurazione delle lingue.

La sezione [Guida introduttiva]({{< ref "getting-started#menu" >}}) spiega meglio la struttura di questo file. Puoi anche consultare la [documentazione di Hugo sui menu](https://gohugo.io/content-management/menus/) per altri esempi di configurazione.

## Parametri del tema

Blowfish offre un gran numero di parametri di configurazione che controllano il funzionamento del tema. Le tabelle seguenti descrivono tutti i parametri disponibili nel file `config/_default/params.toml`.

Molti dei valori predefiniti per gli articoli possono essere sovrascritti nel singolo articolo specificandoli nel front matter. Consulta la sezione [Front Matter]({{< ref "front-matter" >}}) per maggiori dettagli.

<!-- prettier-ignore-start -->

### Globale

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `colorScheme` | `"blowfish"` | Lo schema di colori del tema da utilizzare. I valori validi sono `blowfish` (predefinito), `avocado`, `burufugu`, `fire`, `ocean`, `forest`, `princess`, `neon`, `bloody`, `terminal`, `marvel`, `noir`, `autumn`, `congo`, `slate`, `github` e `one-light`. Consulta la sezione [Schemi di colori]({{< ref "getting-started#schemi-di-colori" >}}) per maggiori dettagli. |
| `defaultAppearance` | `"light"` | L'aspetto predefinito del tema, `light` o `dark`. |
| `autoSwitchAppearance` | `true` | Se l'aspetto del tema cambia automaticamente in base alle preferenze del sistema operativo del visitatore. Imposta `false` per far usare al sito sempre `defaultAppearance`. |
| `enableA11y` | `false` | Se attivare il pulsante delle impostazioni di accessibilità. |
| `enableSearch` | `false` | Se la ricerca nel sito è attiva. Imposta `true` per attivarla. Tieni presente che la ricerca richiede che `outputs.home` sia impostato correttamente nella [configurazione del sito](#configurazioni-del-sito). Per usare invece l'indice di Hugo, che si carica a piccole parti ed è adatto ai siti grandi, imposta `enable = true` sotto `[search]` in `hugo.toml`. Richiede Hugo 0.173 o successivo, in Hugo è ancora sperimentale e cerca solo nella lingua corrente. Le pagine con `excludeFromSearch` non compaiono nei risultati, ma il loro testo resta nei file dell'indice. |
| `requireConsent` | `false` | Blocca analytics e Firebase finché il lettore non accetta. Vedi [Chiedere il consenso]({{< ref "partials#chiedere-il-consenso" >}}). |
| `enableCodeCopy` | `false` | Se mostrare i pulsanti per copiare negli appunti i blocchi `<code>`. Perché la copia del codice funzioni correttamente, il parametro `highlight.noClasses` deve essere impostato su `false`. Per saperne di più, vedi [altri file di configurazione](#altri-file-di-configurazione) più avanti. |
| `enableStructuredBreadcrumbs` | `false` | Se aggiungere i dati [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) per la SEO. NON attivarlo se il percorso dei contenuti non corrisponde all'URL, ad esempio con [impostazioni degli URL](https://gohugo.io/content-management/urls/) complesse. |
| `enableStyledScrollbar` | `true` | Se attivare la barra di scorrimento personalizzata tramite tailwind-scrollbar. Imposta `false` per usare lo stile predefinito del browser. |
| `replyByEmail` | `false` | Se mostrare il link per rispondere via email dopo l'articolo. Il parametro `params.author.email` in `config/_default/languages.en.toml` deve essere impostato. |
| `forgejoDefaultServer` | _Not set_ | Il valore predefinito del parametro `server` per lo shortcode `forgejo`. |
| `giteaDefaultServer` | _Not set_ | Il valore predefinito del parametro `server` per lo shortcode `gitea`. |
| `mainSections` | _Not set_ | Le sezioni da mostrare nell'elenco degli articoli recenti. Se non specificate, viene usata la sezione con il maggior numero di articoli. |
| `showViews` | _Not set_ | Se mostrare o meno le visualizzazioni di articoli ed elenchi. Ciò richiede che l'integrazione con Firebase sia attiva, vedi sotto. |
| `showLikes` | _Not set_ | Se mostrare o meno i mi piace di articoli ed elenchi. Ciò richiede che l'integrazione con Firebase sia attiva, vedi sotto. |
| `robots` | _Not set_ | Stringa che indica come i robot devono trattare il sito. Se impostata, viene inserita nell'head della pagina. Consulta la [documentazione di Google](https://developers.google.com/search/docs/advanced/robots/robots_meta_tag#directives) per i valori validi. |
| `seo.metaDescriptionOrder` | `["summary", "description", "site"]` | Controlla l'ordine di ripiego per la meta description HTML. I valori validi sono `summary`, `description` e `site`. Usa `["description", "summary", "site"]` se vuoi che la `description` del front matter abbia la precedenza su `summary`. |
| `seo.disableTitleSuffix` | `false` | Rimuove il suffisso con il titolo del sito (` · Site Title`) da `<title>` e `<meta name="title">` nelle pagine diverse dalla homepage, lasciando solo il titolo della pagina. |
| `disableImageZoom` | `false` | Disattiva lo zoom per tutte le immagini del sito. |
| `disableImageOptimization` | `false` | Disattiva il ridimensionamento e l'ottimizzazione di tutte le immagini del sito, tranne quelle che usano la sintassi Markdown (`![](image.jpg)`). |
| `disableImageOptimizationMD` | `false` | Disattiva il ridimensionamento e l'ottimizzazione solo per le immagini che usano la sintassi Markdown (`![](image.jpg)`). |
| `enableWebP` | `true` | Converte in WebP le immagini JPEG, PNG, TIFF e BMP ridimensionate. Imposta `false` per mantenere il formato originale. |
| `backgroundImageWidth` | `1200` | Larghezza (in pixel) a cui ridimensionare le immagini di sfondo. |
| `disableTextInHeader` | `false` | Disattiva il testo nell'header, utile per gli header basati su un logo. |
| `defaultBackgroundImage` | _Not set_ | Immagine di sfondo predefinita sia per il layout `background` della homepage sia per lo stile hero `background`. |
| `backgroundCanvas` | `false` | Quando è `true`, mostra `defaultBackgroundImage` come sfondo fisso a tutto schermo dietro ogni pagina. Le pagine il cui hero disegna già un proprio sfondo fisso (ad esempio lo stile hero `background` con un'immagine in evidenza) sopprimono automaticamente il canvas, e gli hero non ricorrono più a `defaultBackgroundImage` come ripiego, dato che il canvas la mostra già. |
| `defaultFeaturedImage` | _Not set_ | Immagine di sfondo predefinita per tutte le immagini `featured` degli articoli. Viene sostituita da un'immagine `featured` locale. |
| `defaultSocialImage` | _Not set_ | Immagine predefinita per la condivisione sui social media (Open Graph e Twitter). Viene sostituita da un'immagine `feature` locale. |
| `hotlinkFeatureImage` | `false` | Collega direttamente le immagini esterne usate come immagini in evidenza e nelle schede degli articoli. Queste immagini non vengono elaborate da Hugo. |
| `imagePosition` | _Not set_ | Imposta la posizione dell'immagine predefinita utilizzando l'attributo `object-position`. I valori validi sono specificati nella [documentazione MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/object-position#try_it). |
| `imageFit` | `cover` | Come l'immagine hero riempie il suo spazio. `cover` ritaglia l'immagine, `contain` la mostra intera. |
| `thumbnailAspectRatio` | `"1.5"` | Proporzioni delle miniature nelle schede, come numero. Ad esempio `"1.0"` per i quadrati o `"1.777"` per il formato 16:9. |
| `imagePositionFeature` | `imagePosition` | Come `imagePosition`, per le miniature in elenchi e schede. |
| `imageFitFeature` | `cover` | Come `imageFit`, per le miniature in elenchi e schede. |
| `highlightCurrentMenuArea` | _Not set_ | Evidenzia le voci del menu principale quando sono selezionate. |
| `smartTOC` | _Not set_ | Attiva l'indice intelligente: le voci visibili vengono evidenziate. |
| `smartTOCHideUnfocusedChildren` | _Not set_ | Quando l'indice intelligente è attivo, nasconde i livelli più profondi che non sono in primo piano. |
| `fingerprintAlgorithm` | `"sha512"` | Algoritmo di hash per il fingerprinting dei file CSS/JS, che evita problemi di cache del browser. I valori validi sono `sha512` (predefinito), `sha384`, `sha256`. |
| `inlineCSS` | `false` | Scrive il foglio di stile in un elemento `<style>` nell'`<head>` invece di collegarlo, eliminando una richiesta che blocca il rendering. Ogni pagina diventa più grande e il CSS non viene più messo in cache tra le pagine. Una Content Security Policy deve consentire gli stili inline, e i percorsi `url()` relativi in `custom.css` vengono risolti rispetto alla pagina. `appearance.js` resta bloccante di proposito: rinviarlo fa lampeggiare lo schema di colori sbagliato. |
| `languageRedirect.enabled` | `false` | Attiva i reindirizzamenti di lingua lato client per i siti multilingue. Disattivato per impostazione predefinita per retrocompatibilità. |
| `languageRedirect.storageKey` | `"blowfish_preferred_language"` | La chiave di `localStorage` usata per memorizzare le scelte manuali dal menu a discesa delle lingue. |
| `languageRedirect.fallbackLanguage` | La lingua predefinita dei contenuti di Hugo | Lingua verso cui reindirizzare quando nessuna lingua del browser corrisponde e quella lingua ha una traduzione della pagina corrente. |
| `languageRedirect.browserRedirectHomeOnly` | `true` | Limita i reindirizzamenti in base alla lingua del browser alla homepage della lingua predefinita, per non sorprendere i visitatori che aprono link a pagine interne, compresi i link alla homepage di un'altra lingua. |
| `languageRedirect.storedLanguageRedirect` | `true` | Consente a una scelta manuale della lingua memorizzata di reindirizzare le pagine tradotte quando esiste una traduzione corrispondente. |

### Header

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `header.layout` | `"basic"` | Definisce l'header dell'intero sito. I valori supportati sono `basic`, `fixed`, `fixed-fill`, `fixed-fill-blur`, `fixed-gradient` e `floating`. |
| `header.mobileMenuStyle` | `"fullscreen"` | Definisce la presentazione del menu mobile. Impostare `"dropdown"` per un menu compatto ancorato sotto l'header. |
| `list.featureImageHover` | `false` | Aggiunge una leggera transizione di zoom quando il visitatore passa il mouse su una scheda di articolo o di contenuti correlati. Le singole pagine possono sovrascriverla con `featureImageHover` nel front matter. |

### Footer

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `footer.showMenu` | `true` | Mostra o nasconde il menu del footer, configurabile nella sezione `[[footer]]` del file `config/_default/menus.en.toml`. |
| `footer.showCopyright` | `true` | Se mostrare o meno la stringa di copyright nel footer del sito. La stringa si può personalizzare con il parametro `copyright` nella [configurazione delle lingue](#lingua-e-i18n). |
| `footer.showThemeAttribution` | `true` | Se mostrare o meno l'attribuzione del tema ("powered by") nel footer del sito. Se scegli di disattivare questo messaggio, valuta di citare il tema altrove nel sito (ad esempio nella pagina delle informazioni). |
| `footer.showAppearanceSwitcher` | `false` | Se mostrare o meno il selettore dell'aspetto nel footer del sito. La preferenza del visitatore viene conservata nel local storage del browser. |
| `footer.showScrollToTop` | `true` | Se impostato su `true`, viene mostrata la freccia per tornare in cima alla pagina. |

### Homepage

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `homepage.layout` | `"profile"` | Il layout della homepage. I valori validi sono `page`, `profile`, `hero`, `card`, `background`, `landing`, `editorial` o `custom`. Con `custom` devi fornire il tuo layout creando un file `/layouts/partials/home/custom.html`. Consulta la sezione [Homepage Layout]({{< ref "homepage-layout" >}}) per maggiori dettagli. |
| `homepage.layoutSwitcher` | `false` | Mostra un selettore interattivo che consente di visualizzare in anteprima, direttamente nella pagina, i layout integrati della homepage. Pensato per demo e revisioni di design, poiché renderizza tutti i layout in anteprima. |
| `homepage.homepageImage` | _Not set_ | Immagine da usare nei layout `hero` e `card`. Può essere un'immagine locale nella cartella assets o l'URL di un'immagine esterna. Consulta la sezione [Homepage Layout]({{< ref "homepage-layout" >}}) per maggiori dettagli. |
| `homepage.showRecent` | `false` | Se mostrare o meno l'elenco degli articoli recenti nella homepage. |
| `homepage.showRecentItems` | 5 | Quanti articoli mostrare se `showRecent` è `true`. Se il valore è 0 o non è definito, vengono mostrati 5 articoli. |
| `homepage.showMoreLink` | `false` | Se mostrare o meno, alla fine degli articoli, un link "mostra altro" che porta l'utente a una destinazione prestabilita. |
| `homepage.showMoreLinkDest` | `/posts` | La destinazione del pulsante "mostra altro". |
| `homepage.cardView` | `false` | Mostra gli articoli recenti come una galleria di schede. |
| `homepage.cardViewScreenWidth` | `false` | Allarga la galleria di schede degli articoli recenti fino a occupare tutta la larghezza disponibile. |
| `homepage.magazineView` | `false` | Mostra un grande articolo principale seguito da una griglia di schede. Ha la precedenza su `cardView` e non raggruppa per anno. |
| `homepage.showRecentTitle` | `true` | Mostra il titolo sopra gli articoli recenti. Se disattivato, gli screen reader lo annunciano comunque. |
| `homepage.layoutBackgroundBlur` | `false` | Sfoca l'immagine di sfondo del layout della homepage durante lo scorrimento. |
| `homepage.disableHeroImageFilter` | `false` | Se disattivare il filtro applicato all'immagine di sfondo della homepage. |

### Articolo

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `article.showDate` | `true` | Se mostrare o meno le date degli articoli. |
| `article.showViews` | `false` | Se mostrare o meno le visualizzazioni degli articoli. Ciò richiede che l'integrazione con Firebase sia attiva, vedi sotto. |
| `article.showLikes` | `false` | Se mostrare o meno i mi piace degli articoli. Ciò richiede che l'integrazione con Firebase sia attiva, vedi sotto. |
| `article.showDateOnlyInArticle` | `false` | Mostra la data nell'articolo anche se non è visibile negli elenchi o nelle schede degli articoli. |
| `article.showDateUpdated` | `false` | Se mostrare o meno le date di aggiornamento degli articoli. |
| `article.showAuthor` | `true` | Se mostrare o meno il riquadro dell'autore nel piè di pagina dell'articolo. |
| `article.showAuthorBottom` | `false` | I riquadri degli autori vengono mostrati in fondo a ogni pagina invece che in cima. |
| `article.showHero` | `false` | Se mostrare la miniatura come immagine hero in ogni pagina di articolo. |
| `article.heroStyle` | _Not set_ | Stile con cui mostrare l'immagine hero. Le opzioni valide sono: `basic`, `big`, `background`, `thumbAndBackground`. Ha effetto solo se `article.showHero = true`. |
| `article.layoutBackgroundBlur` | `true` | Sfoca l'immagine di sfondo durante lo scorrimento negli articoli con heroStyle di tipo background. Usato solo quando `heroStyle` è `background` o `thumbAndBackground`. |
| `article.layoutBackgroundBlurStyle` | `fade` | Le opzioni valide sono `fade` (l'immagine hero svanisce durante lo scorrimento) o `classic` (un pannello sfocato resta fisso dietro l'intera pagina). Usato solo quando `heroStyle` è `background` e `layoutBackgroundBlur` è attivo. |
| `article.layoutBackgroundHeaderSpace` | `true` | Aggiunge spazio tra l'intestazione e il corpo della pagina. Usato solo quando `heroStyle` è `background`. |
| `article.contentWidth` | `prose` | Larghezza del testo dell'articolo. Le opzioni valide sono: `prose` (larghezza comoda per la lettura), `wide`, `full`. |
| `article.contentAlign` | `center` | Posizione del testo dell'articolo nelle pagine senza indice. Le opzioni valide sono: `center`, `start`. |
| `article.showBreadcrumbs` | `false` | Se mostrare o meno i breadcrumb nell'intestazione dell'articolo. |
| `article.showDraftLabel` | `true` | Se mostrare o meno l'indicatore di bozza accanto agli articoli quando il sito viene generato con `--buildDrafts`. |
| `article.showEdit` | `false` | Se mostrare o meno il link per modificare il contenuto dell'articolo. |
| `article.editURL` | _Not set_ | Quando `article.showEdit` è attivo, l'URL del link di modifica. |
| `article.editAppendPath` | `true` | Quando `article.showEdit` è attivo, indica se aggiungere o meno il percorso dell'articolo corrente all'URL impostato in `article.editURL`. |
| `article.seriesOpened` | `false` | Se il modulo della serie viene mostrato aperto per impostazione predefinita. |
| `article.showHeadingAnchors` | `true` | Se mostrare o meno i link di ancoraggio accanto ai titoli all'interno degli articoli. |
| `article.showPagination` | `true` | Se mostrare o meno i link all'articolo successivo/precedente nel piè di pagina dell'articolo. |
| `article.invertPagination` | `false` | Se invertire o meno la direzione dei link all'articolo successivo/precedente. |
| `article.showReadingTime` | `true` | Se mostrare o meno i tempi di lettura degli articoli. |
| `article.showReadingProgress` | `false` | Se impostato su `true`, in cima agli articoli viene mostrata una barra di avanzamento della lettura. |
| `article.showTableOfContents` | `false` | Se mostrare o meno l'indice negli articoli. |
| `article.showRelatedContent` | `false` | Mostra i contenuti correlati per ogni articolo. Potrebbe richiedere una configurazione aggiuntiva nel tuo `hugo.toml`. Se vuoi attivare questa funzione, guarda il file `hugo.toml` del tema e copia tutte le voci _related_ pertinenti. Consulta anche la [documentazione di Hugo](https://gohugo.io/content-management/related/) sui contenuti correlati. |
| `article.relatedContentLimit` | `3` | Numero massimo di articoli correlati da mostrare se `showRelatedContent` è attivo. |
| `article.showTaxonomies` | `false` | Se mostrare o meno tutte le tassonomie correlate a questo articolo. |
| `article.showCategories` | `true` | Se mostrare o meno le tassonomie `category`. Richiede che `showTaxonomies` sia `true`. |
| `article.showTags` | `true` | Se mostrare o meno le tassonomie `tag`. Richiede che `showTaxonomies` sia `true`. |
| `article.showCategoriesInSecondaryColor` | `false` | Mostra i badge della tassonomia `category` in un colore secondario, così l'utente distingue meglio le categorie dai tag. Richiede che `showTaxonomies` sia `true`. |
| `article.showAuthorsBadges` | `false` | Se mostrare le tassonomie `authors` nell'intestazione dell'articolo o dell'elenco. Richiede la configurazione di più autori e della tassonomia `authors`. Consulta [questa pagina]({{< ref "multi-author" >}}) per maggiori dettagli su come configurare questa funzione. |
| `article.showWordCount` | `false` | Se mostrare o meno il conteggio delle parole degli articoli. |
| `article.showComments` | `false` | Se includere o meno il [partial dei commenti]({{< ref "partials#commenti" >}}) dopo il piè di pagina dell'articolo. |
| `article.sharingLinks` | _Not set_ | Quali link di condivisione mostrare alla fine di ogni articolo. Se non specificato, o impostato su `false`, non viene mostrato alcun link. I valori disponibili sono: "bluesky", "email", "facebook", "line", "linkedin", "mastodon", "pinterest", "reddit", "telegram", "twitter" e "whatsapp". |
| `article.showZenMode` | `false` | Flag per attivare la modalità di lettura Zen negli articoli. |
| `article.externalLinkForceNewTab` | `true` | Flag per aprire i link esterni nel markdown in una nuova scheda. Quando si aprono in una nuova scheda, riportano una nota "(si apre in una nuova scheda)" leggibile solo dagli screen reader. Questa impostazione riguarda i link nel markdown; i link del tema stesso che si aprono in una nuova scheda, come le card dei repository e il footer, riportano quella nota in ogni caso. |

### Elenco

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `list.showHero` | `false` | Se mostrare la miniatura come immagine hero in ogni pagina di elenco. |
| `list.heroStyle` | _Not set_ | Stile con cui mostrare l'immagine hero. Le opzioni valide sono: `basic`, `big`, `background`, `thumbAndBackground`. Ha effetto solo se `list.showHero = true`. |
| `list.layoutBackgroundBlur` | `true` | Sfoca l'immagine di sfondo durante lo scorrimento negli elenchi con heroStyle di tipo background. Usato solo quando `heroStyle` è `background` o `thumbAndBackground`. |
| `list.layoutBackgroundBlurStyle` | `fade` | Le opzioni valide sono `fade` (l'immagine hero svanisce durante lo scorrimento) o `classic` (un pannello sfocato resta fisso dietro l'intera pagina). Usato solo quando `heroStyle` è `background` e `layoutBackgroundBlur` è attivo. |
| `list.layoutBackgroundHeaderSpace` | `true` | Aggiunge spazio tra l'intestazione e il corpo della pagina. Usato solo quando `heroStyle` è `background`. |
| `list.showBreadcrumbs` | `false` | Se mostrare o meno i breadcrumb nell'intestazione delle pagine di elenco. |
| `list.showTableOfContents` | `false` | Se mostrare o meno l'indice nelle pagine di elenco. |
| `list.showSummary` | `false` | Se mostrare o meno i riepiloghi degli articoli nelle pagine di elenco. Se il riepilogo non è fornito nel [front matter]({{< ref "front-matter" >}}), ne viene generato uno automaticamente usando il parametro `summaryLength` della [configurazione del sito](#configurazioni-del-sito). |
| `list.showDescription` | `false` | Mostra la `description` dell'articolo al posto del riepilogo. Gli articoli senza descrizione mostrano il riepilogo se `showSummary` è attivo. |
| `list.showViews` | `false` | Se mostrare o meno le visualizzazioni degli elenchi. Ciò richiede che l'integrazione con Firebase sia attiva, vedi sotto. |
| `list.showLikes` | `false` | Se mostrare o meno i mi piace degli elenchi. Ciò richiede che l'integrazione con Firebase sia attiva, vedi sotto. |
| `list.showCards` | `false` | Se mostrare ogni articolo come scheda o come semplice testo in linea. |
| `list.orderByWeight` | `false` | Se ordinare o meno gli articoli per [peso](https://gohugo.io/methods/page/weight/). |
| `list.groupByYear` | `true` | Se raggruppare o meno gli articoli per anno nelle pagine di elenco. |
| `list.cardView` | `false` | Mostra gli elenchi come una galleria di schede. |
| `list.cardViewScreenWidth` | `false` | Allarga le gallerie di schede negli elenchi fino a occupare tutta la larghezza disponibile. |
| `list.magazineView` | `false` | Mostra un grande articolo principale seguito da una griglia di schede. Ha la precedenza su `cardView` e non raggruppa per anno. |
| `list.includeSubsections` | `false` | Elenca gli articoli di tutte le sezioni annidate, dal più recente, al posto delle sezioni stesse. |
| `list.constrainItemsWidth` | `false` | Limita la larghezza degli elementi a `prose` per migliorare la leggibilità. Utile quando non sono disponibili immagini in evidenza. |
| `list.showTableOfContents` | `false` | Se mostrare o meno l'indice nelle pagine di elenco. |

### Sitemap

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `sitemap.excludedKinds` | `["taxonomy", "term"]` | Tipi di contenuto da escludere dal file `/sitemap.xml` generato. Consulta la [documentazione di Hugo](https://gohugo.io/methods/page/kind/) per i valori accettati. |

### Tassonomia

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `taxonomy.showTermCount` | `true` | Se mostrare o meno, nell'elenco della tassonomia, il numero di articoli di ciascun termine. |
| `taxonomy.showHero` | `false` | Se mostrare la miniatura come immagine hero in ogni pagina di tassonomia. |
| `taxonomy.heroStyle` | _Not set_ | Stile con cui mostrare l'immagine hero. Le opzioni valide sono: `basic`, `big`, `background`, `thumbAndBackground`. Ha effetto solo se `taxonomy.showHero = true`. |
| `taxonomy.layoutBackgroundBlur` | `true` | Sfoca l'immagine di sfondo durante lo scorrimento nelle tassonomie con heroStyle di tipo background. Usato solo quando `heroStyle` è `background` o `thumbAndBackground`. |
| `taxonomy.layoutBackgroundBlurStyle` | `fade` | Le opzioni valide sono `fade` (l'immagine hero svanisce durante lo scorrimento) o `classic` (un pannello sfocato resta fisso dietro l'intera pagina). Usato solo quando `heroStyle` è `background` e `layoutBackgroundBlur` è attivo. |
| `taxonomy.layoutBackgroundHeaderSpace` | `true` | Aggiunge spazio tra l'intestazione e il corpo della pagina. Usato solo quando `heroStyle` è `background`. |
| `taxonomy.showBreadcrumbs` | `false` | Se mostrare o meno i breadcrumb nell'intestazione della tassonomia. |
| `taxonomy.showViews` | `false` | Se mostrare o meno le visualizzazioni degli articoli. Ciò richiede che l'integrazione con Firebase sia attiva, vedi sotto. |
| `taxonomy.showLikes` | `false` | Se mostrare o meno i mi piace degli articoli. Ciò richiede che l'integrazione con Firebase sia attiva, vedi sotto. |
| `taxonomy.showTableOfContents` | `false` | Se mostrare o meno l'indice nelle pagine di tassonomia. |
| `taxonomy.cardView` | `false` | Mostra gli elenchi come una galleria di schede. |
| `taxonomy.showArticles` | `false` | Mostra ogni termine con i suoi tre articoli più recenti. |
| `taxonomy.orderByCount` | `false` | Ordina i termini per numero di articoli anziché per nome. |

### Termine

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `term.showHero` | `false` | Se mostrare la miniatura come immagine hero in ogni pagina di termine. |
| `term.heroStyle` | _Not set_ | Stile con cui mostrare l'immagine hero. Le opzioni valide sono: `basic`, `big`, `background`, `thumbAndBackground`. Ha effetto solo se `term.showHero = true`. |
| `term.layoutBackgroundBlur` | `true` | Sfoca l'immagine di sfondo durante lo scorrimento nei termini con heroStyle di tipo background. Usato solo quando `heroStyle` è `background` o `thumbAndBackground`. |
| `term.layoutBackgroundBlurStyle` | `fade` | Le opzioni valide sono `fade` (l'immagine hero svanisce durante lo scorrimento) o `classic` (un pannello sfocato resta fisso dietro l'intera pagina). Usato solo quando `heroStyle` è `background` e `layoutBackgroundBlur` è attivo. |
| `term.layoutBackgroundHeaderSpace` | `true` | Aggiunge spazio tra l'intestazione e il corpo della pagina. Usato solo quando `heroStyle` è `background`. |
| `term.showBreadcrumbs` | `false` | Se mostrare o meno i breadcrumb nell'intestazione del termine. |
| `term.showViews` | `false` | Se mostrare o meno le visualizzazioni degli articoli. Ciò richiede che l'integrazione con Firebase sia attiva, vedi sotto. |
| `term.showLikes` | `false` | Se mostrare o meno i mi piace degli articoli. Ciò richiede che l'integrazione con Firebase sia attiva, vedi sotto. |
| `term.showTableOfContents` | `false` | Se mostrare o meno l'indice nelle pagine di termine. |
| `term.groupByYear` | `false` | Se raggruppare o meno gli articoli per anno nelle pagine di termine. |
| `term.cardView` | `false` | Mostra gli elenchi come una galleria di schede. |
| `term.cardViewScreenWidth` | `false` | Allarga le gallerie di schede negli elenchi fino a occupare tutta la larghezza disponibile. |
| `term.magazineView` | `false` | Mostra un grande articolo principale seguito da una griglia di schede. Ha la precedenza su `cardView` e non raggruppa per anno. |

### Firebase

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `firebase.apiKey` | _Not set_ | apiKey di Firebase, necessario per l'integrazione con Firebase. Consulta [questa pagina]({{< ref "firebase-views" >}}) per una guida su come integrare Firebase in Blowfish. |
| `firebase.authDomain` | _Not set_ | authDomain di Firebase, necessario per l'integrazione con Firebase. Consulta [questa pagina]({{< ref "firebase-views" >}}) per una guida su come integrare Firebase in Blowfish. |
| `firebase.projectId` | _Not set_ | projectId di Firebase, necessario per l'integrazione con Firebase. Consulta [questa pagina]({{< ref "firebase-views" >}}) per una guida su come integrare Firebase in Blowfish. |
| `firebase.storageBucket` | _Not set_ | storageBucket di Firebase, necessario per l'integrazione con Firebase. Consulta [questa pagina]({{< ref "firebase-views" >}}) per una guida su come integrare Firebase in Blowfish. |
| `firebase.messagingSenderId` | _Not set_ | messagingSenderId di Firebase, necessario per l'integrazione con Firebase. Consulta [questa pagina]({{< ref "firebase-views" >}}) per una guida su come integrare Firebase in Blowfish. |
| `firebase.appId` | _Not set_ | appId di Firebase, necessario per l'integrazione con Firebase. Consulta [questa pagina]({{< ref "firebase-views" >}}) per una guida su come integrare Firebase in Blowfish. |
| `firebase.measurementId` | _Not set_ | measurementId di Firebase, necessario per l'integrazione con Firebase. Consulta [questa pagina]({{< ref "firebase-views" >}}) per una guida su come integrare Firebase in Blowfish. |

### Fathom Analytics

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `fathomAnalytics.site` | _Not set_ | Il codice del sito generato da Fathom Analytics. Consulta la [documentazione Analytics]({{< ref "partials#analytics" >}}) per maggiori dettagli. |
| `fathomAnalytics.domain` | _Not set_ | Se usi un dominio personalizzato con Fathom Analytics, indicalo qui per servire `script.js` da quel dominio. |

### Umami Analytics

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `umamiAnalytics.websiteid` | _Not set_ | Il codice del sito generato da Umami Analytics. Consulta la [documentazione Analytics]({{< ref "partials#analytics" >}}) per maggiori dettagli. |
| `umamiAnalytics.domain` | _Not set_ | Se usi un dominio personalizzato con Umami Analytics, indicalo qui per servire `script.js` da quel dominio. |
| `umamiAnalytics.dataDomains` | _Not set_ | Se vuoi che il tracker funzioni solo su domini specifici, indicali qui. È un elenco di nomi di dominio separati da virgole, ad esempio "yoursite.com,yoursite2.com". |
| `umamiAnalytics.scriptName` | script.js | Il nome dello `script.js` usato per aggirare gli ad blocker, configurato dalla variabile d'ambiente `TRACKER_SCRIPT_NAME`. |
| `umamiAnalytics.enableTrackEvent` | true | Se impostato su `true`, il tracciamento degli eventi viene aggiunto automaticamente. Se non lo vuoi, imposta `false`. |
| `umamiAnalytics.integrity` | _Not set_ | Hash SRI opzionale per lo script di tracciamento di Umami. Se configurato, lo script usa `crossorigin="anonymous"`. L'host dello script deve supportare CORS e l'hash va aggiornato ogni volta che lo script cambia. |
| `umamiAnalytics.beforeSend` | _Not set_ | Nome di una funzione JavaScript globale che Umami chiama prima di inviare i dati, per modificarli o scartarli. Consulta la [documentazione Analytics]({{< ref "partials#analytics" >}}) per un esempio. |

### Seline Analytics

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `selineAnalytics.token` | _Not set_ | Il token generato da Seline Analytics per il sito. Consulta la [documentazione Analytics]({{< ref "partials#analytics" >}}) per maggiori dettagli. |
| `selineAnalytics.enableTrackEvent` | true | Se impostato su `true`, il tracciamento degli eventi viene aggiunto automaticamente. Se non lo vuoi, imposta `false`. |

### Buy Me a Coffee

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `buymeacoffee.identifier` | _Not set_ | L'identificativo dell'account buymeacoffee di destinazione. |
| `buymeacoffee.globalWidget` | _Not set_ | Attiva il widget globale di buymeacoffee. |
| `buymeacoffee.globalWidgetMessage` | _Not set_ | Messaggio mostrato la prima volta che un nuovo utente arriva sul sito. |
| `buymeacoffee.globalWidgetColor` | `#FFDD00` | Colore del widget in formato esadecimale. |
| `buymeacoffee.globalWidgetPosition` | _Not set_ | Posizione del widget, cioè "left" o "right". |

### Ko-fi

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `kofi.identifier` | _Not set_ | L'identificativo dell'account Ko-fi di destinazione. |
| `kofi.globalWidget` | _Not set_ | Attiva il widget globale di Ko-fi. |
| `kofi.globalWidgetText` | `"Sostienimi"` | Il testo mostrato sul pulsante mobile del widget. |
| `kofi.globalWidgetBackgroundColor` | `#00B9FE` | Colore di sfondo del widget in formato esadecimale. |
| `kofi.globalWidgetTextColor` | `#FFFFFF` | Colore del testo del widget in formato esadecimale. |

### Verifiche

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `verification.google` | _Not set_ | La stringa di verifica del sito fornita da Google da includere nei metadati del sito. |
| `verification.bing` | _Not set_ | La stringa di verifica del sito fornita da Bing da includere nei metadati del sito. |
| `verification.pinterest` | _Not set_ | La stringa di verifica del sito fornita da Pinterest da includere nei metadati del sito. |
| `verification.yandex` | _Not set_ | La stringa di verifica del sito fornita da Yandex da includere nei metadati del sito. |
| `verification.fediverse` | _Not set_ | L'handle del fediverso da includere nei metadati del sito. Includi il dominio del server nel nome utente, ad esempio `@you@instanceaddress.tld`. |
<!-- prettier-ignore-end -->

### RSSNext

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `rssnext.feedId` | _Not set_ | La stringa `feedId` dell'RSS fornita da [RSSNext/Follow](https://follow.is/) da includere in `rss.xml`, utile per rivendicare il feed RSS come tuo. |
| `rssnext.userId` | _Not set_ | La stringa `userId` dell'RSS fornita da [RSSNext/Follow](https://follow.is/) da includere in `rss.xml`, utile per rivendicare il feed RSS come tuo. |

### Pubblicità

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `advertisement.adsense` | _Not set_ | Il tuo ID editore Google AdSense (ad esempio `ca-pub-1234567890abcdef`). Imposta questo parametro per attivare gli annunci AdSense sul sito. |

### Release

| Nome | Predefinito | Descrizione |
| --- | --- | --- |
| `release.lookup` | `true` | Indica se `version="latest"` nello [shortcode `button`]({{< ref "shortcodes-layout#button" >}}) viene risolto in fase di build tramite l'API GitHub o Forgejo/Gitea di `repo` (ultima release, poi tag più recente). Imposta `false` per le build offline. |
| `release.version` | _Not set_ | Versione mostrata da `version="latest"` quando la ricerca non restituisce nulla o è disattivata. |

## Altri file di configurazione

Il tema include anche un file di configurazione `markup.toml`. Questo file contiene alcuni parametri importanti che assicurano che Hugo sia configurato correttamente per generare siti creati con Blowfish.

Assicurati sempre che questo file sia presente nella cartella di configurazione e che i valori richiesti siano impostati. In caso contrario, alcune funzioni potrebbero non funzionare correttamente e causare comportamenti imprevisti.
