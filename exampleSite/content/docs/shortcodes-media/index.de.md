---
title: "Shortcodes: Bilder und Video"
weight: 63
draft: false
description: "Karussells, Galerien, Abbildungen und Videoplayer."
featureimage: "images/v3/shortcodes-media.jpg"
slug: "shortcodes-media"
tags: ["shortcodes", "mermaid", "icon", "lead", "dokumentation"]
---

## Carousel

`carousel` wird verwendet, um mehrere Bilder auf eine interaktive und visuell ansprechende Weise zu präsentieren. Dies ermöglicht es dem Benutzer, durch mehrere Bilder zu gleiten, während nur der vertikale Platz eines einzelnen Bildes beansprucht wird. Alle Bilder werden mit der vollen Breite der übergeordneten Komponente und dem von Ihnen festgelegten Seitenverhältnis angezeigt, mit einem Standard von `16:9`.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --- | --- |
| `images` | **Erforderlich.** Ein Regex-String zum Abgleichen von Bildnamen oder URLs. |
| `captions` | **Optional.** Eine Liste von `Schlüssel:Bildunterschrift`-Paaren. Schlüssel sind Dateinamen (lokale Bilder) oder vollständige URLs (externe Bilder). Markdown ist möglich. |
| `aspectRatio` | **Optional.** Das Seitenverhältnis für das Karussell. Standardmäßig auf `16-9` eingestellt. |
| `interval` | **Optional.** Zeit zwischen den Bildern in Millisekunden. Standard ist `2000` (2 s). Mit `0` wird das automatische Abspielen deaktiviert. Es stoppt auch, wenn Leser selbst ein Bild wählen oder reduzierte Bewegung bevorzugen. |
<!-- prettier-ignore-end -->

Bildunterschriften werden über den Schlüssel zugeordnet. Verwenden Sie bei lokalen Bildern den Dateinamen (z. B. `01.jpg`), bei externen Bildern die vollständige URL.

**Beispiel 1:** 16:9 Seitenverhältnis und ausführliche Bilderliste

```md
{{</* carousel images="{https://cdn.pixabay.com/photo/2016/12/11/12/02/mountains-1899264_960_720.jpg,gallery/03.jpg,gallery/01.jpg,gallery/02.jpg,gallery/04.jpg}" */>}}
```

{{< carousel images="{https://cdn.pixabay.com/photo/2016/12/11/12/02/mountains-1899264_960_720.jpg,gallery/03.jpg,gallery/01.jpg,gallery/02.jpg,gallery/04.jpg}" >}}

**Beispiel 2:** 21:9 Seitenverhältnis und Regex-Bilderliste

```md
{{</* carousel images="gallery/*" aspectRatio="21-9" interval="2500" */>}}
```

{{< carousel images="gallery/*" aspectRatio="21-9" interval="2500" >}}

**Beispiel 3:** Bildunterschriften hinzufügen

```md
{{</* carousel images="gallery/*" captions="{01.jpg:Erstes Bild mit *Formatierung*,02.jpg:Zweites Bild mit einem [Link](https://example.com)}" */>}}
```

{{< carousel images="gallery/*" captions="{01.jpg:Erstes Bild mit *Formatierung*,02.jpg:Zweites Bild mit einem [Link](https://example.com)}" >}}

## Figure

Blowfish enthält einen `figure`-Shortcode zum Hinzufügen von Bildern zu Inhalten. Der Shortcode ersetzt die grundlegende Hugo-Funktionalität, um zusätzliche Leistungsvorteile zu bieten.

Wenn ein bereitgestelltes Bild eine Seitenressource ist, wird es mit Hugo Pipes optimiert und skaliert, um Bilder bereitzustellen, die für verschiedene Geräteauflösungen geeignet sind. Wenn ein statisches Asset oder eine URL zu einem externen Bild angegeben wird, wird es unverändert ohne Bildverarbeitung durch Hugo eingefügt.

Der `figure`-Shortcode akzeptiert die folgenden Parameter:

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --- | --- |
| `src` | **Erforderlich.** Der lokale Pfad/Dateiname oder die URL des Bildes. Bei Angabe eines Pfads und Dateinamens versucht das Theme, das Bild in folgender Reihenfolge zu finden: Zuerst als [Seitenressource](https://gohugo.io/content-management/page-resources/), die mit der Seite gebündelt ist; dann als Asset im Verzeichnis `assets/`; und schließlich als statisches Bild im Verzeichnis `static/`. |
| `alt` | [Alternative Textbeschreibung](https://moz.com/learn/seo/alt-text) für das Bild. |
| `caption` | Markdown für die Bildunterschrift, die unter dem Bild angezeigt wird. |
| `class` | Zusätzliche CSS-Klassen, die auf das Bild angewendet werden sollen. |
| `figureClass` | Zusätzliche CSS-Klassen für das umgebende `<figure>`-Element. Nützlich für Galerien. |
| `href` | URL, mit der das Bild verlinkt werden soll. |
| `target` | Das Zielattribut für die `href`-URL. |
| `nozoom` | `nozoom=true` deaktiviert die Bild-"Zoom"-Funktionalität. Dies ist besonders nützlich in Kombination mit einem `href`-Link. |
| `default` | Spezieller Parameter, um zum Standard-Hugo-`figure`-Verhalten zurückzukehren. Geben Sie einfach `default=true` an und verwenden Sie dann die normale [Hugo-Shortcode-Syntax](https://gohugo.io/content-management/shortcodes/#figure). |
<!-- prettier-ignore-end -->

Blowfish unterstützt auch die automatische Konvertierung von Bildern, die mit Standard-Markdown-Syntax eingefügt werden. Verwenden Sie einfach das folgende Format und das Theme erledigt den Rest:

```md
![Alt-Text](image.jpg "Bildunterschrift")
```

**Beispiel:**

```md
{{</* figure
    src="abstract.jpg"
    alt="Abstraktes lila Kunstwerk"
    caption="Foto von [Jr Korpa](https://unsplash.com/@jrkorpa) auf [Unsplash](https://unsplash.com/)"
    */>}}

<!-- ODER -->

![Abstraktes lila Kunstwerk](abstract.jpg "Foto von [Jr Korpa](https://unsplash.com/@jrkorpa) auf [Unsplash](https://unsplash.com/)")
```

{{< figure src="abstract.jpg" alt="Abstraktes lila Kunstwerk" caption="Foto von [Jr Korpa](https://unsplash.com/@jrkorpa) auf [Unsplash](https://unsplash.com/)" >}}

## Gallery

`gallery` ermöglicht es Ihnen, mehrere Bilder auf einmal in einer responsiven Weise mit vielfältigeren und interessanteren Layouts zu präsentieren.

Um Bilder zur Galerie hinzuzufügen, verwenden Sie `img`-Tags für jedes Bild und fügen Sie `class="grid-wXX"` hinzu, damit die Galerie die Spaltenbreite für jedes Bild identifizieren kann. Die standardmäßig verfügbaren Breiten beginnen bei 10% und gehen bis zu 100% in 5%-Schritten. Um beispielsweise die Breite auf 65% zu setzen, setzen Sie die Klasse auf `grid-w65`. Zusätzlich sind auch Breiten für 33% und 66% verfügbar, um Galerien mit 3 Spalten zu erstellen. Sie können auch Tailwinds responsive Indikatoren nutzen, um ein responsives Raster zu haben.

Wenn Sie Bildunterschriften benötigen, können Sie den Shortcode `figure` innerhalb der Galerie verwenden. Legen Sie dabei die Rasterbreite mit `figureClass` am `figure` fest und geben Sie den Text mit `caption` an.

Um einen ganzen Ordner mit Bildern zu zeigen, verwenden Sie `images` statt `img`-Tags. Bildunterschriften kommen aus dem `title` des Bildes in den [Page Resources](https://gohugo.io/content-management/page-resources/#metadata), Alternativtexte aus `params.alt`.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --- | --- |
| `images` | Ein Muster für Bilder im Page Bundle, zum Beispiel `gallery/*`. |
| `columns` | Anzahl der Spalten, von `1` bis `5`. Standard ist `3`. Kleine Bildschirme zeigen höchstens zwei. |
<!-- prettier-ignore-end -->

```md
{{</* gallery images="gallery/*" columns="4" /*/>}}
```

{{< gallery images="gallery/*" columns="4" />}}

**Beispiel 1: Normale Galerie**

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

**Beispiel 2: Responsive Galerie**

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

**Beispiel 3: Galerie mit Bildunterschriften (mit `figure`)**

```md
{{</* gallery */>}}
  {{</* figure src="gallery/01.jpg" alt="Galeriebild 1" caption="Erste Bildunterschrift" figureClass="grid-w33" */>}}
  {{</* figure src="gallery/02.jpg" alt="Galeriebild 2" caption="Zweite Bildunterschrift" figureClass="grid-w33" */>}}
  {{</* figure src="gallery/03.jpg" alt="Galeriebild 3" caption="Dritte Bildunterschrift" figureClass="grid-w33" */>}}
{{</* /gallery */>}}
```

{{< gallery >}}
  {{< figure src="gallery/01.jpg" alt="Galeriebild 1" caption="Erste Bildunterschrift" figureClass="grid-w33" >}}
  {{< figure src="gallery/02.jpg" alt="Galeriebild 2" caption="Zweite Bildunterschrift" figureClass="grid-w33" >}}
  {{< figure src="gallery/03.jpg" alt="Galeriebild 3" caption="Dritte Bildunterschrift" figureClass="grid-w33" >}}
{{< /gallery >}}

## Video

Blowfish enthält einen `video`-Shortcode, um lokale oder externe Videos in Inhalte einzubetten. Der Shortcode rendert einen `<figure>`-Wrapper mit einem responsiven Videoplayer und einer optionalen Bildunterschrift.

Der `video`-Shortcode akzeptiert die folgenden Parameter:

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --- | --- |
| `src` | **Erforderlich.** Video-URL oder lokaler Pfad. Lokale Suchreihenfolge: Seitenressource → `assets/` → `static/`. |
| `poster` | Optionales Posterbild (URL oder lokaler Pfad). Wenn nicht gesetzt, versucht der Shortcode ein gleichnamiges Bild im Page Bundle zu finden. |
| `caption` | Optionale Markdown-Bildunterschrift unter dem Video. |
| `autoplay` | `true`/`false`. Aktiviert Autoplay, wenn `true`. Standard: `false`. |
| `loop` | `true`/`false`. Wiederholt bei `true`. Standard: `false`. |
| `muted` | `true`/`false`. Stumm, wenn `true`. Standard: `false`. |
| `controls` | `true`/`false`. Zeigt die standardmäßigen Browser-Steuerelemente, wenn `true`. Standard: `true`. |
| `playsinline` | `true`/`false`. Inline-Wiedergabe auf Mobilgeräten bei `true`. Standard: `true`. |
| `preload` | `metadata` (lädt Infos), `none` (spart Bandbreite) oder `auto` (lädt mehr vor). Standard: `metadata`. |
| `start` | Optionale Startzeit in Sekunden. |
| `end` | Optionale Endzeit in Sekunden. |
| `ratio` | Reserviertes Seitenverhältnis für den Player. Unterstützt `16/9`, `4/3`, `1/1` oder benutzerdefiniertes `W/H`. Standard: `16/9`. |
| `fit` | Wie das Video in das Verhältnis passt: `contain` (kein Zuschnitt), `cover` (füllend zuschneiden), `fill` (strecken). Standard: `contain`. |
<!-- prettier-ignore-end -->

Wenn der Browser das Video nicht abspielen kann, zeigt der Player einen kurzen englischen Hinweis mit einem Download-Link.

**Beispiel:**

```md
{{</* video
    src="https://upload.wikimedia.org/wikipedia/commons/5/5a/CC0_-_Public_Domain_Dedication_video_bumper.webm"
    poster="https://upload.wikimedia.org/wikipedia/commons/e/e0/CC0.jpg"
    caption="**Public-Domain-Demo** — CC0-Video und Poster."
    loop=true
    muted=true
*/>}}
```

{{< video
  src="https://upload.wikimedia.org/wikipedia/commons/5/5a/CC0_-_Public_Domain_Dedication_video_bumper.webm"
  poster="https://upload.wikimedia.org/wikipedia/commons/e/e0/CC0.jpg"
  caption="**Public-Domain-Demo** — CC0-Video und Poster."
  loop=true
  muted=true
>}}

## Youtube Lite

Eine Verknüpfung zum Einbetten von YouTube-Videos mit der [lite-youtube-embed](https://github.com/paulirish/lite-youtube-embed)-Bibliothek. Diese Bibliothek ist eine leichtgewichtige Alternative zu den Standard-YouTube-Einbettungen und wurde für Geschwindigkeit und Effizienz entwickelt.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung                                  |
| --------- | -------------------------------------------- |
| `id`      | [String] YouTube-Video-ID zum Einbetten.          |
| `label`   | [String] Beschriftung für das Video                 |
| `params`  | [String] Zusätzliche Parameter für die Videowiedergabe |
<!-- prettier-ignore-end -->

**Beispiel 1:**

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools Demo" */>}}
```

{{< youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools Demo" >}}

**Beispiel 2:**

Sie können alle [Player-Parameter](https://developers.google.com/youtube/player_parameters#Parameters) von YouTube für die Variable `params` verwenden, wie unten gezeigt:

> Dieses Video startet nach 130 Sekunden (2m10)

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools Demo" params="start=130" */>}}
```

> Dieses Video hat keine UI-Steuerelemente, startet bei 130 Sekunden und stoppt 10 Sekunden später.

Um mehrere Optionen wie unten gezeigt zu verketten, müssen Sie das Zeichen `&` zwischen ihnen hinzufügen.

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools Demo" params="start=130&end=140&controls=0" */>}}
```

{{< youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools Demo" params="start=130&end=140&controls=0" >}}

Weitere Informationen finden Sie im [youtubeLite GitHub-Repo](https://github.com/paulirish/lite-youtube-embed/blob/master/readme.md#custom-player-parameters) und auf der YouTube-Seite für [Player-Parameter](https://developers.google.com/youtube/player_parameters#Parameters).
