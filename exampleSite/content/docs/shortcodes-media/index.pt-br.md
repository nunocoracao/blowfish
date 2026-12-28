---
title: "Shortcodes: Imagens e vídeo"
weight: 63
draft: false
description: "Carrosséis, galerias, figuras e players de vídeo."
featureimage: "images/v3/shortcodes-media.jpg"
slug: "shortcodes-media"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentação"]
---

## Carousel

`carousel` é usado para exibir múltiplas imagens de forma interativa e visualmente atraente. Isso permite que um usuário deslize através de múltiplas imagens enquanto ocupa apenas o espaço vertical de uma. Todas as imagens são exibidas usando a largura total do componente pai e a proporção de aspecto que você definir, com um padrão de `16:9`.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `images` | **Obrigatório.** Uma string regex para corresponder nomes ou URLs de imagens. |
| `captions` | **Opcional.** Uma lista de pares `chave:legenda`. As chaves são nomes de arquivo (imagens locais) ou URLs completas (imagens remotas). Aceita Markdown. |
| `aspectRatio` | **Opcional.** A proporção de aspecto para o carrossel. Por padrão `16-9`. |
| `interval` | **Opcional.** Tempo entre os slides, em milissegundos. O padrão é `2000` (2 s). Use `0` para desativar a reprodução automática. Ela também para quando o leitor escolhe um slide ou prefere menos movimento. |
<!-- prettier-ignore-end -->

As legendas são associadas pela chave. Para imagens locais, use o nome do arquivo (por exemplo, `01.jpg`). Para imagens remotas, use a URL completa.

**Exemplo 1:** Proporção de aspecto 16:9 e lista de imagens detalhada

```md
{{</* carousel images="{https://cdn.pixabay.com/photo/2016/12/11/12/02/mountains-1899264_960_720.jpg,gallery/03.jpg,gallery/01.jpg,gallery/02.jpg,gallery/04.jpg}" */>}}
```

{{< carousel images="{https://cdn.pixabay.com/photo/2016/12/11/12/02/mountains-1899264_960_720.jpg,gallery/03.jpg,gallery/01.jpg,gallery/02.jpg,gallery/04.jpg}" >}}

**Exemplo 2:** Proporção de aspecto 21:9 e lista de imagens com regex

```md
{{</* carousel images="gallery/*" aspectRatio="21-9" interval="2500" */>}}
```

{{< carousel images="gallery/*" aspectRatio="21-9" interval="2500" >}}

**Exemplo 3:** Adicionar legendas

```md
{{</* carousel images="gallery/*" captions="{01.jpg:Primeira imagem com *formatação*,02.jpg:Segunda imagem com um [link](https://example.com)}" */>}}
```

{{< carousel images="gallery/*" captions="{01.jpg:Primeira imagem com *formatação*,02.jpg:Segunda imagem com um [link](https://example.com)}" >}}

## Figure

O Blowfish inclui um shortcode `figure` para adicionar imagens ao conteúdo. O shortcode substitui a funcionalidade base do Hugo para fornecer benefícios de desempenho adicionais.

Quando uma imagem fornecida é um recurso de página, ela será otimizada usando Hugo Pipes e escalada para fornecer imagens apropriadas para diferentes resoluções de dispositivos. Se um asset estático ou URL para uma imagem externa for fornecido, será incluído como está sem nenhum processamento de imagem pelo Hugo.

O shortcode `figure` aceita os seguintes parâmetros:

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `src` | **Obrigatório.** O caminho/nome de arquivo local ou URL da imagem. Ao fornecer um caminho e nome de arquivo, o tema tentará localizar a imagem usando a seguinte ordem de busca: Primeiro, como um [recurso de página](https://gohugo.io/content-management/page-resources/) empacotado com a página; depois um asset no diretório `assets/`; e finalmente, uma imagem estática no diretório `static/`. |
| `alt` | [Descrição de texto alternativo](https://moz.com/learn/seo/alt-text) para a imagem. |
| `caption` | Markdown para a legenda da imagem, que será exibida abaixo da imagem. |
| `class` | Classes CSS adicionais para aplicar à imagem. |
| `figureClass` | Classes CSS adicionais para o elemento `<figure>` que envolve a imagem. Útil em galerias. |
| `href` | URL para a qual a imagem deve linkar. |
| `target` | O atributo target para a URL `href`. |
| `nozoom` | `nozoom=true` desativa a funcionalidade de "zoom" da imagem. Isso é especialmente útil em combinação com um link `href`. |
| `default` | Parâmetro especial para reverter ao comportamento padrão do `figure` do Hugo. Simplesmente forneça `default=true` e então use a [sintaxe normal de shortcode do Hugo](https://gohugo.io/content-management/shortcodes/#figure). |
<!-- prettier-ignore-end -->

O Blowfish também suporta conversão automática de imagens incluídas usando sintaxe Markdown padrão. Simplesmente use o seguinte formato e o tema cuidará do resto:

```md
![Texto alternativo](image.jpg "Legenda da imagem")
```

**Exemplo:**

```md
{{</* figure
    src="abstract.jpg"
    alt="Arte abstrata roxa"
    caption="Foto por [Jr Korpa](https://unsplash.com/@jrkorpa) no [Unsplash](https://unsplash.com/)"
    */>}}

<!-- OU -->

![Arte abstrata roxa](abstract.jpg "Foto por [Jr Korpa](https://unsplash.com/@jrkorpa) no [Unsplash](https://unsplash.com/)")
```

{{< figure src="abstract.jpg" alt="Arte abstrata roxa" caption="Foto por [Jr Korpa](https://unsplash.com/@jrkorpa) no [Unsplash](https://unsplash.com/)" >}}

## Gallery

`gallery` permite que você exiba múltiplas imagens de uma vez, de forma responsiva com layouts mais variados e interessantes.

Para adicionar imagens à galeria, use tags `img` para cada imagem e adicione `class="grid-wXX"` para que a galeria possa identificar a largura da coluna para cada imagem. As larguras disponíveis por padrão começam em 10% e vão até 100% em incrementos de 5%. Por exemplo, para definir a largura em 65%, defina a classe como `grid-w65`. Além disso, larguras para 33% e 66% também estão disponíveis para construir galerias de 3 colunas. Você também pode aproveitar os indicadores responsivos do Tailwind para ter uma grade responsiva.

Se precisar de legendas, você pode usar o shortcode `figure` dentro da galeria. Nesse caso, defina a largura na grade com `figureClass` no `figure` e use `caption` para o texto.

Para mostrar uma pasta inteira de imagens, use `images` em vez de tags `img`. As legendas vêm do `title` da imagem nos [recursos da página](https://gohugo.io/content-management/page-resources/#metadata) e o texto alternativo de `params.alt`.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `images` | Um padrão que corresponde a imagens no page bundle, por exemplo `gallery/*`. |
| `columns` | Número de colunas, de `1` a `5`. O padrão é `3`. Telas pequenas mostram no máximo duas. |
<!-- prettier-ignore-end -->

```md
{{</* gallery images="gallery/*" columns="4" /*/>}}
```

{{< gallery images="gallery/*" columns="4" />}}

**Exemplo 1: Galeria normal**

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

**Exemplo 2: Galeria responsiva**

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

**Exemplo 3: Galeria com legendas (usando `figure`)**

```md
{{</* gallery */>}}
  {{</* figure src="gallery/01.jpg" alt="Imagem 1 da galeria" caption="Primeira legenda" figureClass="grid-w33" */>}}
  {{</* figure src="gallery/02.jpg" alt="Imagem 2 da galeria" caption="Segunda legenda" figureClass="grid-w33" */>}}
  {{</* figure src="gallery/03.jpg" alt="Imagem 3 da galeria" caption="Terceira legenda" figureClass="grid-w33" */>}}
{{</* /gallery */>}}
```

{{< gallery >}}
  {{< figure src="gallery/01.jpg" alt="Imagem 1 da galeria" caption="Primeira legenda" figureClass="grid-w33" >}}
  {{< figure src="gallery/02.jpg" alt="Imagem 2 da galeria" caption="Segunda legenda" figureClass="grid-w33" >}}
  {{< figure src="gallery/03.jpg" alt="Imagem 3 da galeria" caption="Terceira legenda" figureClass="grid-w33" >}}
{{< /gallery >}}

## Video

Blowfish inclui um shortcode `video` para incorporar vídeos locais ou externos no conteúdo. O shortcode renderiza um contêiner `<figure>` com um player de vídeo responsivo e uma legenda opcional.

O shortcode `video` aceita os seguintes parâmetros:

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `src` | **Obrigatório.** URL do vídeo ou caminho local. Ordem de busca local: recurso da página → `assets/` → `static/`. |
| `poster` | Imagem de pôster opcional (URL ou caminho local). Se omitida, o shortcode tenta uma imagem com o mesmo nome no bundle da página. |
| `caption` | Legenda opcional em Markdown exibida abaixo do vídeo. |
| `autoplay` | `true`/`false`. Ativa a reprodução automática quando `true`. Padrão: `false`. |
| `loop` | `true`/`false`. Reproduz em loop quando `true`. Padrão: `false`. |
| `muted` | `true`/`false`. Silencia quando `true`. Padrão: `false`. |
| `controls` | `true`/`false`. Mostra os controles de reprodução padrão do navegador quando `true`. Padrão: `true`. |
| `playsinline` | `true`/`false`. Reprodução inline em dispositivos móveis quando `true`. Padrão: `true`. |
| `preload` | `metadata` (carrega informações), `none` (economiza banda) ou `auto` (pré-carrega mais). Padrão: `metadata`. |
| `start` | Tempo de início opcional em segundos. |
| `end` | Tempo de fim opcional em segundos. |
| `ratio` | Proporção reservada para o player. Suporta `16/9`, `4/3`, `1/1` ou `W/H` personalizado. Padrão: `16/9`. |
| `fit` | Como o vídeo se ajusta à proporção: `contain` (sem corte), `cover` (corta para preencher), `fill` (estica). Padrão: `contain`. |
<!-- prettier-ignore-end -->

Se o navegador não puder reproduzir o vídeo, o player exibirá uma mensagem mínima em inglês com um link para download.

**Exemplo:**

```md
{{</* video
    src="https://upload.wikimedia.org/wikipedia/commons/5/5a/CC0_-_Public_Domain_Dedication_video_bumper.webm"
    poster="https://upload.wikimedia.org/wikipedia/commons/e/e0/CC0.jpg"
    caption="**Demo de domínio público** — vídeo e pôster CC0."
    loop=true
    muted=true
*/>}}
```

{{< video
  src="https://upload.wikimedia.org/wikipedia/commons/5/5a/CC0_-_Public_Domain_Dedication_video_bumper.webm"
  poster="https://upload.wikimedia.org/wikipedia/commons/e/e0/CC0.jpg"
  caption="**Demo de domínio público** — vídeo e pôster CC0."
  loop=true
  muted=true
>}}

## Youtube Lite

Um atalho para incorporar vídeos do YouTube usando a biblioteca [lite-youtube-embed](https://github.com/paulirish/lite-youtube-embed). Esta biblioteca é uma alternativa leve aos embeds padrão do YouTube, e é projetada para ser mais rápida e eficiente.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição                                  |
| --------- | -------------------------------------------- |
| `id`      | [String] ID do vídeo do YouTube para incorporar.          |
| `label`   | [String] Rótulo para o vídeo                 |
| `params`  | [String] Parâmetros extras para reprodução do vídeo |
<!-- prettier-ignore-end -->

**Exemplo 1:**

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Demo do Blowfish-tools" */>}}
```

{{< youtubeLite id="SgXhGb-7QbU" label="Demo do Blowfish-tools" >}}

**Exemplo 2:**

Você pode usar todos os [parâmetros do player](https://developers.google.com/youtube/player_parameters#Parameters) do YouTube para a variável `params`, como demonstrado abaixo:

> Este vídeo começará após 130 segundos (2m10)

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Demo do Blowfish-tools" params="start=130" */>}}
```

> Este vídeo não terá controles de interface, começará a 130 segundos e parará 10 segundos depois.

Para concatenar múltiplas opções como mostrado abaixo, você precisa adicionar o caractere `&` entre elas.

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Demo do Blowfish-tools" params="start=130&end=140&controls=0" */>}}
```

{{< youtubeLite id="SgXhGb-7QbU" label="Demo do Blowfish-tools" params="start=130&end=140&controls=0" >}}

Mais informações podem ser encontradas no [repo do GitHub do youtubeLite](https://github.com/paulirish/lite-youtube-embed/blob/master/readme.md#custom-player-parameters) e na página de [parâmetros do player](https://developers.google.com/youtube/player_parameters#Parameters) do YouTube.
