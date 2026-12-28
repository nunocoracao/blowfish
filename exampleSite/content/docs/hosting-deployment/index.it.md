---
title: "Hosting e deployment"
featureimage: "images/v3/publishing-system.png"
weight: 140
draft: false
description: "Scopri come pubblicare un sito Blowfish."
slug: "hosting-deployment"
tags: ["docs", "hosting", "deployment", "github", "netlify", "render"]
series: ["Documentazione"]
series_order: 14
---

Ci sono molti modi per pubblicare un sito web Hugo creato con Blowfish. Il tema è pensato per adattarsi a quasi ogni situazione.

Blowfish usa URL relativi in tutto il tema. Così è facile pubblicare i siti in sottocartelle e su host come GitHub Pages. Di solito non serve alcuna configurazione speciale, purché il parametro `baseURL` sia impostato nel file `hugo.toml`.

La documentazione ufficiale di Hugo su [hosting e deployment](https://gohugo.io/hosting-and-deployment/) è il posto migliore per imparare a pubblicare il tuo sito. Le sezioni seguenti contengono alcuni dettagli di configurazione del tema che ti aiutano con determinati provider.

**Scegli il tuo provider:**

- [GitHub Pages](#github-pages)
- [Netlify](#netlify)
- [Render](#render)
- [Cloudflare Pages](#cloudflare-pages)
- [Hosting condiviso, VPS o server web privato](#hosting-condiviso-vps-o-server-web-privato)

---

## GitHub Pages

GitHub offre l'hosting su [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages) tramite Actions. Per usarlo, attiva Pages nel tuo repository e crea un nuovo workflow di Actions che compili e pubblichi il sito.

Il file deve essere in formato YAML, trovarsi nella cartella `.github/workflows/` del tuo repository GitHub e avere l'estensione `.yml`.

{{< alert >}}
**Importante:** controlla che il nome del branch sotto `branches` e nel parametro `if` del passaggio di deploy corrisponda al branch sorgente usato nel tuo progetto.
{{< /alert >}}

```yaml
# .github/workflows/gh-pages.yml

name: GitHub Pages

on:
  push:
    branches:
      - main

jobs:
  build-deploy:
    runs-on: ubuntu-24.04
    concurrency:
      group: ${{ github.workflow }}-${{ github.ref }}
    steps:
      - name: Checkout
        uses: actions/checkout@v3
        with:
          submodules: true
          fetch-depth: 0

      - name: Setup Hugo
        uses: peaceiris/actions-hugo@v2
        with:
          hugo-version: "latest"

      - name: Build
        run: hugo --minify

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        if: ${{ github.ref == 'refs/heads/main' }}
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_branch: gh-pages
          publish_dir: ./public
```

Invia il file di configurazione a GitHub e l'azione dovrebbe partire automaticamente. La prima volta potrebbe fallire: in tal caso, vai alla sezione **Settings > Pages** del tuo repository GitHub e controlla che la sorgente sia corretta. Deve essere impostata sul branch `gh-pages`.

{{< screenshot src="github-pages-source.jpg" alt="Schermata della sorgente di GitHub Pages" >}}

Una volta configurate le impostazioni, esegui di nuovo l'azione: il sito dovrebbe essere compilato e pubblicato correttamente. Puoi consultare il log dell'azione per verificare che tutto sia andato a buon fine.

## Netlify

Per pubblicare su [Netlify](https://www.netlify.com), crea un nuovo sito con deployment continuo e collegalo al tuo codice sorgente. Puoi lasciare vuote le impostazioni di build nell'interfaccia di Netlify. Devi solo configurare il dominio che userai.

{{< screenshot src="netlify-build-settings.jpg" alt="Schermata delle impostazioni di build di Netlify" >}}

Poi crea un file `netlify.toml` nella cartella principale del repository del sito:

```toml
# netlify.toml

[build]
  command = "hugo mod get -u && hugo --gc --minify -b $URL"
  publish = "public"

[build.environment]
  NODE_ENV = "production"
  GO_VERSION = "1.16"
  TZ = "UTC"  # Imposta il fuso orario che preferisci

[context.production.environment]
  HUGO_VERSION = "0.104.1"
  HUGO_ENV = "production"

[context.deploy-preview.environment]
  HUGO_VERSION = "0.104.1"
```

Questa configurazione presuppone che tu pubblichi Blowfish come modulo Hugo. Se hai installato il tema in un altro modo, cambia il comando di build in `hugo --gc --minify -b $URL`.

Quando invii il file di configurazione al repository, Netlify dovrebbe pubblicare automaticamente il sito. Puoi controllare eventuali errori nei log di deploy dell'interfaccia di Netlify.

## Render

Pubblicare su [Render](https://render.com) è molto semplice e tutta la configurazione si fa dall'interfaccia di Render.

Crea un nuovo **Static Site** e collegalo al repository del tuo progetto. Poi imposta `hugo --gc --minify` come comando di build e `public` come cartella di pubblicazione.

{{< screenshot src="render-settings.jpg" alt="Schermata delle impostazioni di Render" >}}

Il sito verrà compilato e pubblicato automaticamente ogni volta che invii una modifica al repository.

## Cloudflare Pages

Cloudflare offre il servizio [Pages](https://pages.cloudflare.com/), che può ospitare blog Hugo. Compila il sito da un repository git e poi lo ospita sulla CDN di Cloudflare. Per iniziare, segui la loro [guida al deployment di Hugo](https://developers.cloudflare.com/pages/framework-guides/deploy-a-hugo-site).

La funzione Rocket Loader™ di Cloudflare cerca di velocizzare il rendering delle pagine web con JavaScript, ma impedisce al selettore dell'aspetto del tema di funzionare. Può anche causare un fastidioso lampo chiaro/scuro mentre navighi nel sito, perché gli script vengono caricati nell'ordine sbagliato.

Per risolvere il problema basta disattivarla:

- Vai alla [dashboard di Cloudflare](https://dash.cloudflare.com)
- Fai clic sul nome del tuo dominio nell'elenco
- Fai clic su _Optimization_ nella sezione _Speed_
- Scorri fino a _Rocket Loader™_ e disattivalo

I siti Hugo creati con Blowfish si caricano molto velocemente anche con questa funzione disattivata.

## Hosting condiviso, VPS o server web privato

Usare un hosting web tradizionale, o pubblicare sul tuo server web, è semplice: compila il sito Hugo e trasferisci i file sul tuo host.

Controlla che il parametro `baseURL` in `hugo.toml` sia impostato sull'URL completo della radice del tuo sito web (compresi eventuali sottodomini o sottocartelle).

Poi compila il sito con `hugo` e copia il contenuto della cartella di output nella cartella principale del tuo server web. Per impostazione predefinita, la cartella di output si chiama `public`.

_Se ti serve un provider di hosting, dai un'occhiata a [Vultr](https://www.vultr.com/?ref=8957394-8H) o [DigitalOcean](https://m.do.co/c/36841235e565). Se ti registri con questi link di affiliazione ricevi fino a 100 $ di credito gratuito per provare il servizio._
