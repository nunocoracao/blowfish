---
title: "Partials"
featureimage: "images/v3/partials.png"
weight: 90
draft: false
description: "Tutti i partial disponibili in Blowfish."
slug: "partials"
tags: ["partials", "analytics", "privacy", "comments", "favicons", "icon", "docs"]
series: ["Documentazione"]
series_order: 9
---

## Analytics

Blowfish offre il supporto integrato per Fathom Analytics, Google Analytics e Umami Analytics. Fathom è un'alternativa a pagamento a Google Analytics che rispetta la privacy degli utenti.

### Fathom Analytics

Per abilitare il supporto a Fathom Analytics, inserisci il codice del tuo sito Fathom nel file `config/_default/params.toml`. Se usi anche la funzionalità di dominio personalizzato di Fathom e vuoi servire lo script dal tuo dominio, puoi indicare in aggiunta il valore di configurazione `domain`. Se non indichi un valore per `domain`, lo script viene caricato direttamente dal DNS di Fathom.

```toml
# config/_default/params.toml

[fathomAnalytics]
  site = "ABC12345"
  domain = "llama.yoursite.com"
```

### Google Analytics

Il supporto a Google Analytics è fornito dal partial interno di Hugo. Inserisci la chiave `googleAnalytics` nel file `config/_default/hugo.toml` e lo script verrà aggiunto automaticamente.

Sono supportate sia la versione 3 (analytics.js) sia la versione 4 (gtag.js), in base al valore di configurazione indicato:

```toml
# config/_default/hugo.toml

# version 3
googleAnalytics = "UA-PROPERTY_ID"
# version 4
googleAnalytics = "G-MEASUREMENT_ID"
```

### Umami Analytics

Per abilitare il supporto a Umami Analytics, inserisci il tuo [codice di tracciamento Umami](https://umami.is/docs/collect-data) nel file `config/_default/params.toml`.
Se usi anche la funzionalità di dominio personalizzato di Umami e vuoi servire lo script dal tuo dominio, puoi indicare in aggiunta il valore di configurazione `domain`. Se non indichi un valore per `domain`, lo script viene caricato direttamente dal DNS di Umami (analytics.umami.is).
Se vuoi che il tracker funzioni solo su domini specifici, puoi indicare il valore di configurazione `dataDomains`. Se non lo indichi, lo script funziona su qualsiasi sito in cui `domain` e `websiteid` corrispondono. Se la variabile d'ambiente `TRACKER_SCRIPT_NAME` è configurata, puoi specificare un nome di script personalizzato con `scriptName`. Se non è configurata, commenta la riga oppure usa il valore predefinito `script.js`.

Se vuoi rispettare l'impostazione Do Not Track del browser degli utenti, devi impostare `doNotTrack` su `true`. Per impostazione predefinita Blowfish non rispetta l'impostazione Do Not Track.

Per abilitare Subresource Integrity (SRI) per lo script di tracciamento di Umami, imposta il parametro opzionale `integrity` su un hash SHA-256, SHA-384 o SHA-512 valido. Quando questo parametro è configurato, Blowfish aggiunge automaticamente `crossorigin="anonymous"`.

{{< alert >}}
**Nota:** se abiliti Umami Analytics, Blowfish supporta automaticamente [Umami Track Event](https://umami.is/docs/track-events). Se non vuoi il supporto a Track Event, il parametro `enableTrackEvent` deve essere impostato su `false`.

**SRI:** l'host dello script deve supportare CORS. Se lo script originale cambia, l'hash di integrità va aggiornato; altrimenti i browser bloccheranno lo script e il tracciamento si interromperà.
{{< /alert >}}

```toml
# config/_default/params.toml

[umamiAnalytics]
  websiteid = "ABC12345"
  domain = "llama.yoursite.com"
  dataDomains = "yoursite.com,yoursite2.com"
  scriptName = "TRACKER_SCRIPT_NAME"
  enableTrackEvent = true
  doNotTrack = false
  # integrity = "sha384-YOUR_HASH"
  # beforeSend = "umamiBeforeSend"
```

Per modificare o scartare i dati prima che vengano inviati a Umami, imposta il parametro opzionale `beforeSend` sul nome di una funzione JavaScript globale e definisci quella funzione in `layouts/partials/extend-head.html`. Umami la chiama con il tipo e i dati di ogni richiesta e invia i dati che restituisce; se non restituisce nulla, non viene inviato nulla. Richiede Umami 2.18 o successivo; un tracker più vecchio, o un nome che non corrisponde a nessuna funzione, invia i dati invariati. Consulta la [documentazione di Umami](https://umami.is/docs/tracker-configuration) per i dettagli.

Ad esempio, per escludere le query string dagli URL registrati:

```html
<!-- layouts/partials/extend-head.html -->
<script>
  function umamiBeforeSend(type, payload) {
    const withoutQuery = (url) => (url ? url.split("?")[0] : url);
    return { ...payload, url: withoutQuery(payload.url), referrer: withoutQuery(payload.referrer) };
  }
</script>
```

### Seline Analytics

Per abilitare il supporto a Seline Analytics, inserisci il tuo [token Seline](https://seline.so/docs/install-seline) nel file `config/_default/params.toml`.

{{< alert >}}
**Nota:** se abiliti Seline Analytics, Blowfish supporta automaticamente [Seline Track Event](https://seline.so/docs/custom-events). Se non vuoi il supporto a Track Event, il parametro `enableTrackEvent` deve essere impostato su `false`.
{{< /alert >}}

```toml
# config/_default/params.toml

[selineAnalytics]
  token = "XXXXXX"
  enableTrackEvent = true
```

### Provider di analytics personalizzati

Se vuoi usare un altro provider di analytics sul tuo sito, puoi anche sovrascrivere il partial di analytics e fornire il tuo script. Crea il file `layouts/partials/extend-head.html` nel progetto e verrà incluso automaticamente nell'`<head>` del sito.

### Chiedere il consenso

Imposta `requireConsent` per bloccare i provider di analytics qui sopra e Firebase finché il lettore non accetta. Blowfish non include un banner: chiama `window.blowfishConsent` da quello che usi.

```toml
# config/_default/params.toml
requireConsent = true
```

```js
window.blowfishConsent.grant();
window.blowfishConsent.revoke();
```

La scelta viene salvata nel browser e vale per le visite successive. `status()` restituisce `"granted"`, `"denied"` o `null`, e ogni scelta invia un evento `blowfish:consent`. Dopo `revoke()`, gli script già avviati si fermano alla pagina successiva.

Gli script hanno il tipo `text/plain` e `data-category="analytics"`, quindi i banner che cercano questi attributi possono anche avviarli direttamente. I tuoi script in `extend-head.html` vengono bloccati se hanno gli stessi attributi.

## Commenti

Per aggiungere commenti agli articoli, Blowfish supporta un partial dei commenti che viene incluso in fondo a ogni pagina di articolo. Basta fornire un file `layouts/partials/comments.html` con il codice necessario per mostrare i commenti che hai scelto.

Puoi usare il template Disqus integrato in Hugo oppure fornire il tuo codice personalizzato. Consulta la [documentazione di Hugo](https://gohugo.io/content-management/comments/) per ulteriori informazioni.

Una volta fornito il partial, puoi controllare con maggiore precisione dove vengono mostrati i commenti con il parametro `showComments`. Questo valore può essere impostato a livello di tema nel [file di configurazione]({{< ref "configuration#parametri-del-tema" >}}) `params.toml`, oppure per singolo articolo includendolo nel [front matter]({{< ref "front-matter" >}}). Il valore predefinito è `false`, quindi va impostato su `true` in uno di questi due punti perché i commenti vengano mostrati.

## Favicon

Blowfish fornisce un set predefinito di favicon vuote per iniziare, ma puoi sostituirle con i tuoi file. Il modo più semplice per ottenere nuove favicon è generarle con un servizio di terze parti come [favicon.io](https://favicon.io).

I file delle icone vanno inseriti direttamente nella cartella `static/` del sito e nominati come nell'elenco seguente. Se usi [favicon.io](https://favicon.io), questi sono i nomi dei file generati automaticamente, ma se preferisci puoi fornire i tuoi file.

```shell
static/
├─ android-chrome-192x192.png
├─ android-chrome-512x512.png
├─ apple-touch-icon.png
├─ favicon-16x16.png
├─ favicon-32x32.png
├─ favicon.ico
└─ site.webmanifest
```

In alternativa, puoi anche sovrascrivere completamente il comportamento predefinito delle favicon e fornire i tuoi tag HTML e file. Basta creare un file `layouts/partials/favicons.html` nel progetto, che verrà inserito nell'`<head>` del sito al posto dei file predefiniti.

## Icon

In modo simile allo [shortcode icon]({{< ref "shortcodes-text#icon" >}}), puoi includere icone nei tuoi template e partial usando il partial `icon.html` di Blowfish. Il partial accetta un parametro, cioè il nome dell'icona da includere.

**Esempio:**

```go
  {{ partial "icon.html" "github" }}
```

Le icone vengono inserite tramite le pipeline di Hugo, il che le rende molto flessibili. Blowfish include diverse icone integrate per social, link e altri scopi. Consulta la pagina degli [esempi di icone]({{< ref "samples/icons" >}}) per l'elenco completo delle icone supportate.

Puoi aggiungere icone personalizzate inserendo i tuoi file nella directory `assets/icons/` del progetto. L'icona può poi essere richiamata nel partial usando il nome del file SVG senza l'estensione `.svg`.

Le icone possono essere usate anche nel contenuto degli articoli richiamando lo [shortcode icon]({{< ref "shortcodes-text#icon" >}}).

## Estensioni

Blowfish mette a disposizione anche diversi partial di estensione che permettono di ampliare le funzionalità di base.

### Link agli articoli

Se vuoi inserire codice aggiuntivo dopo i link agli articoli, crea un file `layouts/partials/extend-article-link.html`. È particolarmente utile in combinazione con lo shortcode [`badge`]({{< ref "shortcodes-text#badge" >}}), che può evidenziare i metadati di determinati articoli.

### Head e footer

Il tema permette di inserire codice aggiuntivo direttamente nelle sezioni `<head>` e `<footer>` del template. Può essere utile per aggiungere script o altra logica che non fa parte del tema.

Crea `layouts/partials/extend-head.html` oppure `layouts/partials/extend-footer.html` e verranno inclusi automaticamente nella build del sito. Entrambi i partial vengono inseriti come ultimi elementi di `<head>` e `<footer>`, quindi possono essere usati per sovrascrivere le impostazioni predefinite del tema.

### Estensione dell'head senza cache

Il file `extend-head.html` viene [memorizzato nella cache](https://gohugo.io/functions/partials/includecached/), ma Blowfish supporta anche un'estensione dell'head senza cache per includere script o metadati in modo **condizionale**, in base alle proprietà della pagina. Per usare questa funzionalità, crea un file `layouts/partials/extend-head-uncached.html` nel progetto. Questo file verrà incluso nel tag HTML `<head>`.

È utile quando devi includere elementi dinamici, come script o metadati, in base a proprietà quali shortcode, flag nel front matter o altri dati specifici della pagina che non devono essere memorizzati nella cache tra una build e l'altra.

Ad esempio, per caricare dinamicamente un file JavaScript da una CDN in base alla presenza di uno shortcode, puoi usare il metodo [HasShortcode](https://gohugo.io/methods/page/hasshortcode/#article) in `extend-head-uncached.html`.
