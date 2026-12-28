---
title: "Shortcodes: Images et vidéo"
weight: 63
draft: false
description: "Carrousels, galeries, figures et lecteurs vidéo."
featureimage: "images/v3/shortcodes-media.jpg"
slug: "shortcodes-media"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentation"]
---

## Carousel

`carousel` est utilisé pour présenter plusieurs images de manière interactive et visuellement attrayante. Cela permet à un utilisateur de faire défiler plusieurs images tout en n'occupant que l'espace vertical d'une seule. Toutes les images sont affichées en utilisant la largeur complète du composant parent et le ratio d'aspect que vous définissez avec une valeur par défaut de `16:9`.

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --- | --- |
| `images` | **Requis.** Une chaîne regex pour correspondre aux noms ou URLs des images. |
| `captions` | **Facultatif.** Une liste de paires `clé:légende`. Les clés sont des noms de fichier (images locales) ou des URL complètes (images distantes). Markdown est accepté. |
| `aspectRatio` | **Optionnel.** Le ratio d'aspect pour le carrousel. Par défaut `16-9`. |
| `interval` | **Optionnel.** Temps entre les diapositives, en millisecondes. Par défaut `2000` (2 s). Utilisez `0` pour désactiver la lecture automatique. Elle s'arrête aussi quand le lecteur choisit une diapositive ou préfère réduire les animations. |
<!-- prettier-ignore-end -->

Les légendes sont associées par clé. Pour les images locales, utilisez le nom du fichier (par ex. `01.jpg`). Pour les images distantes, utilisez l'URL complète.

**Exemple 1 :** Ratio d'aspect 16:9 et liste d'images détaillée

```md
{{</* carousel images="{https://cdn.pixabay.com/photo/2016/12/11/12/02/mountains-1899264_960_720.jpg,gallery/03.jpg,gallery/01.jpg,gallery/02.jpg,gallery/04.jpg}" */>}}
```

{{< carousel images="{https://cdn.pixabay.com/photo/2016/12/11/12/02/mountains-1899264_960_720.jpg,gallery/03.jpg,gallery/01.jpg,gallery/02.jpg,gallery/04.jpg}" >}}

**Exemple 2 :** Ratio d'aspect 21:9 et liste d'images avec regex

```md
{{</* carousel images="gallery/*" aspectRatio="21-9" interval="2500" */>}}
```

{{< carousel images="gallery/*" aspectRatio="21-9" interval="2500" >}}

**Exemple 3 :** Ajouter des légendes

```md
{{</* carousel images="gallery/*" captions="{01.jpg:Première image avec *mise en forme*,02.jpg:Deuxième image avec un [lien](https://example.com)}" */>}}
```

{{< carousel images="gallery/*" captions="{01.jpg:Première image avec *mise en forme*,02.jpg:Deuxième image avec un [lien](https://example.com)}" >}}

## Figure

Blowfish inclut un shortcode `figure` pour ajouter des images au contenu. Le shortcode remplace la fonctionnalité Hugo de base afin de fournir des avantages de performance supplémentaires.

Lorsqu'une image fournie est une ressource de page, elle sera optimisée en utilisant Hugo Pipes et mise à l'échelle pour fournir des images appropriées aux différentes résolutions d'appareils. Si un asset statique ou une URL vers une image externe est fourni, il sera inclus tel quel sans aucun traitement d'image par Hugo.

Le shortcode `figure` accepte les paramètres suivants :

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --- | --- |
| `src` | **Requis.** Le chemin/nom de fichier local ou l'URL de l'image. Lors de la fourniture d'un chemin et d'un nom de fichier, le thème tentera de localiser l'image en utilisant l'ordre de recherche suivant : Premièrement, comme une [ressource de page](https://gohugo.io/content-management/page-resources/) groupée avec la page ; puis un asset dans le répertoire `assets/` ; et enfin, une image statique dans le répertoire `static/`. |
| `alt` | [Description textuelle alternative](https://moz.com/learn/seo/alt-text) pour l'image. |
| `caption` | Markdown pour la légende de l'image, qui sera affichée sous l'image. |
| `class` | Classes CSS supplémentaires à appliquer à l'image. |
| `figureClass` | Classes CSS supplémentaires pour l'élément `<figure>` qui entoure l'image. Utile dans les galeries. |
| `href` | URL vers laquelle l'image doit être liée. |
| `target` | L'attribut cible pour l'URL `href`. |
| `nozoom` | `nozoom=true` désactive la fonctionnalité de "zoom" de l'image. C'est particulièrement utile en combinaison avec un lien `href`. |
| `default` | Paramètre spécial pour revenir au comportement `figure` Hugo par défaut. Fournissez simplement `default=true` puis utilisez la [syntaxe de shortcode Hugo](https://gohugo.io/content-management/shortcodes/#figure) normale. |
<!-- prettier-ignore-end -->

Blowfish prend également en charge la conversion automatique des images incluses en utilisant la syntaxe Markdown standard. Utilisez simplement le format suivant et le thème s'occupera du reste :

```md
![Texte alternatif](image.jpg "Légende de l'image")
```

**Exemple :**

```md
{{</* figure
    src="abstract.jpg"
    alt="Œuvre d'art abstraite violette"
    caption="Photo par [Jr Korpa](https://unsplash.com/@jrkorpa) sur [Unsplash](https://unsplash.com/)"
    */>}}

<!-- OU -->

![Œuvre d'art abstraite violette](abstract.jpg "Photo par [Jr Korpa](https://unsplash.com/@jrkorpa) sur [Unsplash](https://unsplash.com/)")
```

{{< figure src="abstract.jpg" alt="Œuvre d'art abstraite violette" caption="Photo par [Jr Korpa](https://unsplash.com/@jrkorpa) sur [Unsplash](https://unsplash.com/)" >}}

## Gallery

`gallery` vous permet de présenter plusieurs images à la fois, de manière responsive avec des mises en page plus variées et intéressantes.

Pour ajouter des images à la galerie, utilisez des balises `img` pour chaque image et ajoutez `class="grid-wXX"` pour que la galerie puisse identifier la largeur de colonne pour chaque image. Les largeurs disponibles par défaut commencent à 10% et vont jusqu'à 100% par incréments de 5%. Par exemple, pour définir la largeur à 65%, définissez la classe sur `grid-w65`. De plus, des largeurs pour 33% et 66% sont également disponibles pour construire des galeries à 3 colonnes. Vous pouvez également utiliser les indicateurs responsive de Tailwind pour avoir une grille responsive.

Si vous avez besoin de légendes, vous pouvez utiliser le shortcode `figure` dans la galerie. Dans ce cas, définissez la largeur de grille sur le `figure` avec `figureClass`, et utilisez `caption` pour le texte.

Pour afficher un dossier entier d'images, utilisez `images` au lieu de balises `img`. Les légendes viennent du `title` de l'image dans les [ressources de page](https://gohugo.io/content-management/page-resources/#metadata) et le texte alternatif de `params.alt`.

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --- | --- |
| `images` | Un motif qui correspond à des images du page bundle, par exemple `gallery/*`. |
| `columns` | Nombre de colonnes, de `1` à `5`. Par défaut `3`. Les petits écrans en affichent deux au maximum. |
<!-- prettier-ignore-end -->

```md
{{</* gallery images="gallery/*" columns="4" /*/>}}
```

{{< gallery images="gallery/*" columns="4" />}}

**Exemple 1 : Galerie normale**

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

**Exemple 2 : Galerie responsive**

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

**Exemple 3 : galerie avec légendes (avec `figure`)**

```md
{{</* gallery */>}}
  {{</* figure src="gallery/01.jpg" alt="Image 1 de la galerie" caption="Première légende" figureClass="grid-w33" */>}}
  {{</* figure src="gallery/02.jpg" alt="Image 2 de la galerie" caption="Deuxième légende" figureClass="grid-w33" */>}}
  {{</* figure src="gallery/03.jpg" alt="Image 3 de la galerie" caption="Troisième légende" figureClass="grid-w33" */>}}
{{</* /gallery */>}}
```

{{< gallery >}}
  {{< figure src="gallery/01.jpg" alt="Image 1 de la galerie" caption="Première légende" figureClass="grid-w33" >}}
  {{< figure src="gallery/02.jpg" alt="Image 2 de la galerie" caption="Deuxième légende" figureClass="grid-w33" >}}
  {{< figure src="gallery/03.jpg" alt="Image 3 de la galerie" caption="Troisième légende" figureClass="grid-w33" >}}
{{< /gallery >}}

## Video

Blowfish inclut un shortcode `video` pour intégrer des vidéos locales ou externes dans le contenu. Le shortcode génère un conteneur `<figure>` avec un lecteur vidéo adaptatif et une légende facultative.

Le shortcode `video` accepte les paramètres suivants :

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --- | --- |
| `src` | **Requis.** URL de la vidéo ou chemin local. Ordre de recherche local : ressource de page → `assets/` → `static/`. |
| `poster` | Image d'affiche optionnelle (URL ou chemin local). Si omise, le shortcode tente une image du même nom dans le bundle de page. |
| `caption` | Légende Markdown optionnelle affichée sous la vidéo. |
| `autoplay` | `true`/`false`. Active la lecture automatique quand `true`. Par défaut : `false`. |
| `loop` | `true`/`false`. Boucle quand `true`. Par défaut : `false`. |
| `muted` | `true`/`false`. Met en sourdine quand `true`. Par défaut : `false`. |
| `controls` | `true`/`false`. Affiche les contrôles de lecture par défaut du navigateur quand `true`. Par défaut : `true`. |
| `playsinline` | `true`/`false`. Lecture en ligne sur mobile quand `true`. Par défaut : `true`. |
| `preload` | `metadata` (charge les infos), `none` (économise la bande passante) ou `auto` (précharge davantage). Par défaut : `metadata`. |
| `start` | Temps de début optionnel en secondes. |
| `end` | Temps de fin optionnel en secondes. |
| `ratio` | Ratio d'aspect réservé pour le lecteur. Prend en charge `16/9`, `4/3`, `1/1` ou `W/H` personnalisé. Par défaut : `16/9`. |
| `fit` | Ajustement de la vidéo dans le ratio : `contain` (pas de recadrage), `cover` (recadre pour remplir), `fill` (étire). Par défaut : `contain`. |
<!-- prettier-ignore-end -->

Si le navigateur ne peut pas lire la vidéo, le lecteur affiche un message minimal en anglais avec un lien de téléchargement.

**Exemple :**

```md
{{</* video
    src="https://upload.wikimedia.org/wikipedia/commons/5/5a/CC0_-_Public_Domain_Dedication_video_bumper.webm"
    poster="https://upload.wikimedia.org/wikipedia/commons/e/e0/CC0.jpg"
    caption="**Démo du domaine public** — vidéo et affiche CC0."
    loop=true
    muted=true
*/>}}
```

{{< video
  src="https://upload.wikimedia.org/wikipedia/commons/5/5a/CC0_-_Public_Domain_Dedication_video_bumper.webm"
  poster="https://upload.wikimedia.org/wikipedia/commons/e/e0/CC0.jpg"
  caption="**Démo du domaine public** — vidéo et affiche CC0."
  loop=true
  muted=true
>}}

## Youtube Lite

Un raccourci pour intégrer des vidéos YouTube en utilisant la bibliothèque [lite-youtube-embed](https://github.com/paulirish/lite-youtube-embed). Cette bibliothèque est une alternative légère aux intégrations YouTube standard, et elle est conçue pour être plus rapide et plus efficace.

<!-- prettier-ignore-start -->
| Paramètre | Description                                  |
| --------- | -------------------------------------------- |
| `id`      | [String] ID de la vidéo YouTube à intégrer.          |
| `label`   | [String] Libellé pour la vidéo                 |
| `params`  | [String] Paramètres supplémentaires pour la lecture vidéo |
<!-- prettier-ignore-end -->

**Exemple 1 :**

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Démo Blowfish-tools" */>}}
```

{{< youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools demo" >}}

**Exemple 2 :**

Vous pouvez utiliser tous les [paramètres du lecteur](https://developers.google.com/youtube/player_parameters#Parameters) YouTube pour la variable `params`, comme démontré ci-dessous :

> Cette vidéo démarrera après 130 secondes (2m10)

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Démo Blowfish-tools" params="start=130" */>}}
```

> Cette vidéo n'aura pas de contrôles d'interface utilisateur, démarrera à 130 secondes et s'arrêtera 10 secondes plus tard.

Pour concaténer plusieurs options comme indiqué ci-dessous, vous devez ajouter le caractère `&` entre elles.

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Démo Blowfish-tools" params="start=130&end=140&controls=0" */>}}
```

{{< youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools demo" params="start=130&end=140&controls=0" >}}

Plus d'informations peuvent être trouvées sur le [repo GitHub youtubeLite](https://github.com/paulirish/lite-youtube-embed/blob/master/readme.md#custom-player-parameters) et la page [paramètres du lecteur](https://developers.google.com/youtube/player_parameters#Parameters) de YouTube.
