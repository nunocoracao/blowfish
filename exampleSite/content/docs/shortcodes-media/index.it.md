---
title: "Shortcodes: Immagini e video"
weight: 63
draft: false
description: "Caroselli, gallerie, figure e lettori video."
featureimage: "images/v3/shortcodes-media.jpg"
slug: "shortcodes-media"
tags: ["shortcodes", "mermaid", "icon", "lead", "docs"]
---

## Carousel

`carousel` serve a presentare più immagini in modo interattivo e visivamente accattivante. L'utente può scorrere più immagini occupando solo lo spazio verticale di una. Tutte le immagini vengono mostrate a tutta larghezza rispetto al componente padre e con il rapporto d'aspetto che imposti, che per impostazione predefinita è `16:9`.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `images` | **Obbligatorio.** Un'espressione regolare che corrisponde ai nomi o agli URL delle immagini. |
| `captions` | **Opzionale.** Un elenco di coppie `chiave:didascalia`. Le chiavi sono nomi di file (immagini locali) o URL completi (immagini remote). Supporta Markdown. |
| `aspectRatio` | **Opzionale.** Il rapporto d'aspetto del carosello. Il valore predefinito è `16-9`. |
| `interval` | **Opzionale.** Tempo tra le diapositive, in millisecondi. Il valore predefinito è `2000` (2 s). Usa `0` per disattivare la riproduzione automatica. Si ferma anche quando il lettore sceglie una diapositiva o preferisce meno movimento. |
<!-- prettier-ignore-end -->

Le didascalie vengono associate tramite la chiave. Per le immagini locali usa il nome del file (ad es. `01.jpg`). Per le immagini remote usa l'URL completo.

**Esempio 1:** Rapporto d'aspetto 16:9 ed elenco esplicito di immagini

```md
{{</* carousel images="{https://cdn.pixabay.com/photo/2016/12/11/12/02/mountains-1899264_960_720.jpg,gallery/03.jpg,gallery/01.jpg,gallery/02.jpg,gallery/04.jpg}" */>}}
```

{{< carousel images="{https://cdn.pixabay.com/photo/2016/12/11/12/02/mountains-1899264_960_720.jpg,gallery/03.jpg,gallery/01.jpg,gallery/02.jpg,gallery/04.jpg}" >}}

**Esempio 2:** Rapporto d'aspetto 21:9 ed elenco di immagini tramite espressione regolare

```md
{{</* carousel images="gallery/*" aspectRatio="21-9" interval="2500" */>}}
```

{{< carousel images="gallery/*" aspectRatio="21-9" interval="2500" >}}

**Esempio 3:** Aggiungere didascalie

```md
{{</* carousel images="gallery/*" captions="{01.jpg:Prima immagine con *formattazione*,02.jpg:Seconda immagine con un [link](https://example.com)}" */>}}
```

{{< carousel images="gallery/*" captions="{01.jpg:Prima immagine con *formattazione*,02.jpg:Seconda immagine con un [link](https://example.com)}" >}}

## Figure

Blowfish include uno shortcode `figure` per aggiungere immagini ai contenuti. Lo shortcode sostituisce la funzionalità di base di Hugo per offrire ulteriori vantaggi in termini di prestazioni.

Quando l'immagine indicata è una risorsa di pagina, viene ottimizzata con Hugo Pipes e ridimensionata per fornire immagini adatte alle diverse risoluzioni dei dispositivi. Se invece si indica un file statico o l'URL di un'immagine esterna, l'immagine viene inclusa così com'è, senza alcuna elaborazione da parte di Hugo.

Lo shortcode `figure` accetta i seguenti parametri:

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `src` | **Obbligatorio.** Il percorso/nome file locale o l'URL dell'immagine. Se indichi un percorso e un nome file, il tema cerca l'immagine in quest'ordine: prima come [risorsa di pagina](https://gohugo.io/content-management/page-resources/) inclusa nel bundle della pagina, poi come file nella directory `assets/`, infine come immagine statica nella directory `static/`. |
| `alt` | [Testo alternativo](https://moz.com/learn/seo/alt-text) che descrive l'immagine. |
| `caption` | Markdown per la didascalia, mostrata sotto l'immagine. |
| `class` | Classi CSS aggiuntive da applicare all'immagine. |
| `figureClass` | Classi CSS aggiuntive per l'elemento `<figure>` che contiene l'immagine. Utile nelle gallerie. |
| `href` | URL a cui deve rimandare l'immagine. |
| `target` | L'attributo target per l'URL `href`. |
| `nozoom` | `nozoom=true` disattiva la funzionalità di "zoom" dell'immagine. È utile soprattutto in combinazione con un link `href`. |
| `default` | Parametro speciale per tornare al comportamento predefinito di `figure` in Hugo. Basta indicare `default=true` e usare la normale [sintassi dello shortcode di Hugo](https://gohugo.io/content-management/shortcodes/#figure). |
<!-- prettier-ignore-end -->

Blowfish supporta anche la conversione automatica delle immagini incluse con la sintassi Markdown standard. Usa il formato seguente e il tema penserà al resto:

```md
![Testo alternativo](image.jpg "Didascalia dell'immagine")
```

**Esempio:**

```md
{{</* figure
    src="abstract.jpg"
    alt="Opera astratta viola"
    caption="Foto di [Jr Korpa](https://unsplash.com/@jrkorpa) su [Unsplash](https://unsplash.com/)"
    */>}}

<!-- OPPURE -->

![Opera astratta viola](abstract.jpg "Foto di [Jr Korpa](https://unsplash.com/@jrkorpa) su [Unsplash](https://unsplash.com/)")
```

{{< figure src="abstract.jpg" alt="Opera astratta viola" caption="Foto di [Jr Korpa](https://unsplash.com/@jrkorpa) su [Unsplash](https://unsplash.com/)" >}}

## Gallery

`gallery` permette di presentare più immagini insieme, in modo responsive e con layout più vari e interessanti.

Per aggiungere immagini alla galleria, usa un tag `img` per ogni immagine e aggiungi `class="grid-wXX"`, così la galleria può riconoscere la larghezza della colonna di ciascuna. Le larghezze disponibili partono dal 10% e arrivano al 100% con incrementi del 5%. Ad esempio, per impostare la larghezza al 65%, usa la classe `grid-w65`. Sono disponibili anche le larghezze 33% e 66% per creare gallerie a 3 colonne. Puoi inoltre sfruttare gli indicatori responsive di Tailwind per avere una griglia responsive.

Se ti servono le didascalie, puoi usare lo shortcode `figure` dentro la galleria. In questo caso imposta la larghezza della griglia su `figure` con `figureClass` e usa `caption` per il testo.

Per mostrare un'intera cartella di immagini, usa `images` al posto dei tag `img`. Le didascalie vengono dal `title` dell'immagine nelle [risorse della pagina](https://gohugo.io/content-management/page-resources/#metadata) e il testo alternativo da `params.alt`.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `images` | Un pattern che corrisponde a immagini nel page bundle, ad esempio `gallery/*`. |
| `columns` | Numero di colonne, da `1` a `5`. Il valore predefinito è `3`. Gli schermi piccoli ne mostrano al massimo due. |
<!-- prettier-ignore-end -->

```md
{{</* gallery images="gallery/*" columns="4" /*/>}}
```

{{< gallery images="gallery/*" columns="4" />}}

**Esempio 1: galleria normale**

```md
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w33" />
  <img src="gallery/02.jpg" class="grid-w33" />
  <img src="gallery/03.jpg" class="grid-w33" />
  <img src="gallery/04.jpg" class="grid-w33" />
  <img src="gallery/05.jpg" class="grid-w33" />
  <img src="gallery/06.jpg" class="grid-w33" />
  <img src="gallery/07.jpg" class="grid-w33" />
{{</* /gallery */>}}
```

{{< gallery >}}
  <img alt="" src="gallery/01.jpg" class="grid-w33" />
  <img alt="" src="gallery/02.jpg" class="grid-w33" />
  <img alt="" src="gallery/03.jpg" class="grid-w33" />
  <img alt="" src="gallery/04.jpg" class="grid-w33" />
  <img alt="" src="gallery/05.jpg" class="grid-w33" />
  <img alt="" src="gallery/06.jpg" class="grid-w33" />
  <img alt="" src="gallery/07.jpg" class="grid-w33" />
{{< /gallery >}}

<br/><br/><br/>

**Esempio 2: galleria responsive**

```md
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/02.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/03.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/04.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/05.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/06.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/07.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
{{</* /gallery */>}}
```

{{< gallery >}}
  <img alt="" src="gallery/01.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/02.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/03.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/04.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/05.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/06.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/07.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
{{< /gallery >}}

<br/><br/><br/>

**Esempio 3: galleria con didascalie (usando `figure`)**

```md
{{</* gallery */>}}
  {{</* figure src="gallery/01.jpg" alt="Immagine della galleria 1" caption="Prima didascalia" figureClass="grid-w33" */>}}
  {{</* figure src="gallery/02.jpg" alt="Immagine della galleria 2" caption="Seconda didascalia" figureClass="grid-w33" */>}}
  {{</* figure src="gallery/03.jpg" alt="Immagine della galleria 3" caption="Terza didascalia" figureClass="grid-w33" */>}}
{{</* /gallery */>}}
```

{{< gallery >}}
  {{< figure src="gallery/01.jpg" alt="Immagine della galleria 1" caption="Prima didascalia" figureClass="grid-w33" >}}
  {{< figure src="gallery/02.jpg" alt="Immagine della galleria 2" caption="Seconda didascalia" figureClass="grid-w33" >}}
  {{< figure src="gallery/03.jpg" alt="Immagine della galleria 3" caption="Terza didascalia" figureClass="grid-w33" >}}
{{< /gallery >}}

## Video

Blowfish include uno shortcode `video` per incorporare video locali o esterni nei contenuti. Lo shortcode renderizza un contenitore `<figure>` con un lettore video responsive e una didascalia opzionale.

Lo shortcode `video` accetta i seguenti parametri:

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `src` | **Obbligatorio.** URL del video o percorso locale. Ordine di ricerca locale: risorsa di pagina → `assets/` → `static/`. |
| `poster` | Immagine poster opzionale (URL o percorso locale). Se omessa, lo shortcode tenta un'immagine con lo stesso nome nel bundle della pagina. |
| `caption` | Didascalia Markdown opzionale mostrata sotto il video. |
| `autoplay` | `true`/`false`. Attiva la riproduzione automatica quando `true`. Predefinito: `false`. |
| `loop` | `true`/`false`. Ripete in loop quando `true`. Predefinito: `false`. |
| `muted` | `true`/`false`. Silenzia quando `true`. Predefinito: `false`. |
| `controls` | `true`/`false`. Mostra i controlli di riproduzione predefiniti del browser quando `true`. Predefinito: `true`. |
| `playsinline` | `true`/`false`. Riproduzione in linea su mobile quando `true`. Predefinito: `true`. |
| `preload` | `metadata` (carica le info), `none` (risparmia banda) o `auto` (precarica di più). Predefinito: `metadata`. |
| `start` | Tempo di inizio opzionale in secondi. |
| `end` | Tempo di fine opzionale in secondi. |
| `ratio` | Rapporto d'aspetto riservato per il lettore. Supporta `16/9`, `4/3`, `1/1` o `W/H` personalizzato. Predefinito: `16/9`. |
| `fit` | Come il video si adatta al rapporto: `contain` (senza ritaglio), `cover` (ritaglia per riempire), `fill` (stira). Predefinito: `contain`. |
<!-- prettier-ignore-end -->

Se il browser non riesce a riprodurre il video, il lettore mostrerà un breve messaggio in inglese con un link per il download.

**Esempio:**

```md
{{</* video
    src="https://upload.wikimedia.org/wikipedia/commons/5/5a/CC0_-_Public_Domain_Dedication_video_bumper.webm"
    poster="https://upload.wikimedia.org/wikipedia/commons/e/e0/CC0.jpg"
    caption="**Demo di pubblico dominio** — video e poster CC0."
    loop=true
    muted=true
*/>}}
```

{{< video
  src="https://upload.wikimedia.org/wikipedia/commons/5/5a/CC0_-_Public_Domain_Dedication_video_bumper.webm"
  poster="https://upload.wikimedia.org/wikipedia/commons/e/e0/CC0.jpg"
  caption="**Demo di pubblico dominio** — video e poster CC0."
  loop=true
  muted=true
>}}

## Youtube Lite

Una scorciatoia per incorporare video di YouTube con la libreria [lite-youtube-embed](https://github.com/paulirish/lite-youtube-embed). Questa libreria è un'alternativa leggera agli embed standard di YouTube, pensata per essere più veloce ed efficiente.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `id` | [String] ID del video di YouTube da incorporare. |
| `label` | [String] Etichetta del video |
| `params` | [String] Parametri aggiuntivi per la riproduzione del video |
<!-- prettier-ignore-end -->

**Esempio 1:**

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Demo di Blowfish-tools" */>}}
```

{{< youtubeLite id="SgXhGb-7QbU" label="Demo di Blowfish-tools" >}}

**Esempio 2:**

Puoi usare tutti i [parametri del player](https://developers.google.com/youtube/player_parameters#Parameters) di YouTube per la variabile `params`, come mostrato di seguito:

> Questo video partirà dopo 130 secondi (2m10)

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Demo di Blowfish-tools" params="start=130" */>}}
```

> Questo video non avrà i controlli dell'interfaccia, partirà a 130 secondi e si fermerà 10 secondi dopo.

Per concatenare più opzioni come mostrato di seguito, devi inserire il carattere `&` tra l'una e l'altra.

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Demo di Blowfish-tools" params="start=130&end=140&controls=0" */>}}
```

{{< youtubeLite id="SgXhGb-7QbU" label="Demo di Blowfish-tools" params="start=130&end=140&controls=0" >}}

Per maggiori informazioni consulta il [repository GitHub di youtubeLite](https://github.com/paulirish/lite-youtube-embed/blob/master/readme.md#custom-player-parameters) e la pagina dei [parametri del player](https://developers.google.com/youtube/player_parameters#Parameters) di YouTube.
