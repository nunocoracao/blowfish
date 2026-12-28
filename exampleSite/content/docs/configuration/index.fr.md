---
title: "Configuration"
weight: 40
draft: false
description: "Toutes les variables de configuration disponibles dans Blowfish."
featureimage: "images/v3/configuration-system.png"
slug: "configuration"
tags: ["configuration", "documentation"]
series: ["Documentation"]
series_order: 4
---

Blowfish est un thème hautement personnalisable et utilise certaines des dernières fonctionnalités de Hugo pour simplifier sa configuration.

Le thème est livré avec une configuration par défaut qui vous permet de démarrer avec un blog ou un site web statique de base.

{{< alert "wand-magic-sparkles" >}}
Vous travaillez avec un agent de codage IA ? Blowfish inclut un **skill pour agents** qui apprend aux agents comme Claude Code à installer, configurer et utiliser le thème — consultez la [page d'installation]({{< ref "docs/installation" >}}) pour le mettre en place.
{{< /alert >}}

> Les fichiers de configuration fournis avec le thème sont au format TOML car c'est la syntaxe Hugo par défaut. N'hésitez pas à convertir votre configuration en YAML ou JSON si vous le souhaitez.

La configuration par défaut du thème est documentée dans chaque fichier afin que vous puissiez librement ajuster les paramètres selon vos besoins.

{{< alert >}}
Comme indiqué dans les [instructions d'installation]({{< ref "/docs/installation#configurer-les-fichiers-de-configuration-du-thème" >}}), vous devez ajuster la configuration de votre thème en modifiant les fichiers dans le dossier `config/_default/` de votre projet Hugo et supprimer le fichier `hugo.toml` à la racine de votre projet.
{{< /alert >}}

## Configuration du site

Les variables de configuration Hugo standard sont respectées dans tout le thème, cependant il y a certaines choses spécifiques qui doivent être configurées pour une meilleure expérience.

La configuration du site est gérée via le fichier `config/_default/hugo.toml`. Le tableau ci-dessous présente tous les paramètres que Blowfish utilise.

Notez que les noms de variables fournis dans ce tableau utilisent la notation pointée pour simplifier la structure de données TOML (c'est-à-dire que `outputs.home` fait référence à `[outputs] home`).

<!-- prettier-ignore-start -->
| Nom | Défaut | Description |
| --- | --- | --- |
| `theme` | `"blowfish"` | Lors de l'utilisation des modules Hugo, cette valeur de configuration doit être supprimée. Pour tous les autres types d'installation, cela doit être défini sur `blowfish` pour que le thème fonctionne. |
| `baseURL` | _Non défini_ | L'URL vers la racine du site web. |
| `defaultContentLanguage` | `"en"` | Cette valeur détermine la langue par défaut des composants du thème et du contenu. Consultez la section [langue et i18n](#langue-et-i18n) ci-dessous pour les codes de langue pris en charge. |
| `enableRobotsTXT` | `true` | Lorsqu'il est activé, un fichier `robots.txt` sera créé à la racine du site permettant aux moteurs de recherche d'explorer l'ensemble du site. Si vous préférez fournir votre propre `robots.txt` préfabriqué, définissez sur `false` et placez votre fichier dans le répertoire `static`. Pour un contrôle complet, vous pouvez fournir une [mise en page personnalisée]({{< ref "content-examples#layouts-personnalisés" >}}) pour générer ce fichier. |
| `pagination.pagerSize` | `10` | Le nombre d'articles listés sur chaque page de la liste d'articles. |
| `summaryLength` | `0` | Le nombre de mots utilisés pour générer le résumé de l'article lorsqu'aucun n'est fourni dans le [front matter]({{< ref "front-matter" >}}). Une valeur de `0` utilisera la première phrase. Cette valeur n'a aucun effet lorsque les résumés sont masqués. |
| `outputs.home` | `["HTML", "RSS", "JSON"]` | Les formats de sortie générés pour le site. Blowfish nécessite HTML, RSS et JSON pour que tous les composants du thème fonctionnent correctement. |
| `permalinks` | _Non défini_ | Consultez la [documentation Hugo](https://gohugo.io/configuration/permalinks/) pour la configuration des permaliens. |
| `taxonomies` | _Non défini_ | Consultez la section [Organisation du contenu]({{< ref "getting-started#organisation-du-contenu" >}}) pour la configuration des taxonomies. |
<!-- prettier-ignore-end -->

## Vignettes

Blowfish a été conçu pour qu'il soit facile d'ajouter un support visuel à vos articles. Si vous êtes familier avec la structure des articles Hugo, il vous suffit de placer un fichier image (presque tous les formats sont pris en charge mais nous recommandons `.png` ou `.jpg`) qui commence par `feature*` dans votre dossier d'article. Et c'est tout, Blowfish pourra alors utiliser l'image à la fois comme vignette sur votre site et pour les cartes <a target="_blank" href="https://oembed.com/">oEmbed</a> sur les plateformes sociales.

[Voici]({{< ref "thumbnails" >}}) également un guide avec plus d'informations et un [exemple]({{< ref "thumbnail_sample" >}}) si vous voulez voir comment faire.

## Langue et i18n

Blowfish est optimisé pour les sites web entièrement multilingues et les ressources du thème sont traduites dans plusieurs langues par défaut. La configuration de la langue vous permet de générer plusieurs versions de votre contenu pour offrir une expérience personnalisée à vos visiteurs dans leur langue maternelle.

Le thème prend actuellement en charge les langues suivantes par défaut :

| Langue | Code |
| --- | --- |
| Arabe | `ar` |
| Basque | `eu` |
| Bulgare | `bg` |
| Bengali | `bn` |
| Catalan | `ca` |
| Tchèque | `cs` |
| Danois | `da` |
| Allemand | `de` |
| Anglais | `en` |
| Espéranto | `eo` |
| Espagnol (Espagne) | `es` |
| Suédois | `sv` |
| Finnois | `fi` |
| Français | `fr` |
| Galicien | `gl` |
| Hébreu | `he` |
| Croate | `hr` |
| Hongrois | `hu` |
| Indonésien | `id` |
| Italien | `it` |
| Japonais | `ja` |
| Coréen | `ko` |
| Norvégien bokmål | `nb` |
| Néerlandais | `nl` |
| Persan | `fa` |
| Polonais | `pl` |
| Portugais (Brésil) | `pt-br` |
| Portugais (Portugal) | `pt-pt` |
| Roumain | `ro` |
| Russe | `ru` |
| Thaï | `th` |
| Turc | `tr` |
| Ukrainien | `uk` |
| Vietnamien | `vi` |
| Chinois simplifié (Chine) | `zh-cn` |
| Chinois traditionnel (Taïwan) | `zh-tw` |

Les traductions par défaut peuvent être remplacées en créant un fichier personnalisé dans `i18n/[code].yaml` contenant les chaînes de traduction. Vous pouvez également utiliser cette méthode pour ajouter de nouvelles langues. Si vous souhaitez partager une nouvelle traduction avec la communauté, veuillez [ouvrir une pull request](https://github.com/nunocoracao/blowfish/pulls).

### Citations de la page 404

La page 404 affiche au hasard une citation de film dans la langue active du site. Vous pouvez remplacer les citations fournies en ajoutant un fichier `data/quotes404.json` à votre site. Chaque élément nécessite `line` et `source` ; utilisez `lang` pour cibler une langue. Les codes de langue peuvent être complets, comme `pt-PT`, ou de base, comme `pt`. Les citations sans `lang` sont considérées comme anglaises, pour la rétrocompatibilité.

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

Blowfish cherche une correspondance exacte de la langue, puis la langue de base, puis l'anglais. Si rien ne correspond, il choisit parmi toutes les citations configurées.

### Configuration

Afin d'être aussi flexible que possible, un fichier de configuration de langue doit être créé pour chaque langue du site. Par défaut, Blowfish inclut une configuration de langue anglaise dans `config/_default/languages.en.toml`.

Le fichier par défaut peut être utilisé comme modèle pour créer des langues supplémentaires, ou renommé si vous souhaitez rédiger votre site dans une langue autre que l'anglais. Nommez simplement le fichier en utilisant le format `languages.[language-code].toml`.

{{< alert >}}
**Note :** Assurez-vous que le paramètre `defaultContentLanguage` dans la [configuration du site](#configuration-du-site) correspond au code de langue dans le nom de fichier de configuration de langue.
{{< /alert >}}

#### Global

<!-- prettier-ignore-start -->
| Nom | Défaut | Description |
| --- | --- | --- |
| `locale` | `"en"` | Le code de langue Hugo de ce fichier. Il peut s'agir d'une langue principale (par ex. `en`) ou d'une variante (par ex. `en-au`), et il doit correspondre au code de langue du nom de fichier. Hugo attend toujours cette valeur en minuscules. Pour une conformité HTML correcte, définissez le paramètre `isoCode`, qui est sensible à la casse. |
| `label` | `"English"` | Le nom de la langue. |
| `weight` | `1` | Le poids détermine l'ordre des langues lors de la génération de sites multilingues. |
| `title` | `"Blowfish"` | Le titre du site web. Il est affiché dans l'en-tête et le pied de page du site. |
<!-- prettier-ignore-end -->

#### Paramètres

<!-- prettier-ignore-start -->
| Nom | Défaut | Description |
| --- | --- | --- |
| `params.displayName` | `"EN"` | Le nom utilisé lorsque la langue apparaît sur le site web. |
| `params.isoCode` | `"en"` | Le code de langue ISO pour les métadonnées HTML. Il peut s'agir d'une langue principale (par ex. `en`) ou d'une variante (par ex. `en-AU`). |
| `params.rtl` | `false` | Indique s'il s'agit d'une langue RTL. Définissez sur `true` pour disposer le contenu de droite à gauche. Blowfish permet d'utiliser des langues RTL et LTR en même temps et s'adapte dynamiquement aux deux. |
| `params.dateFormat` | `"2 January 2006"` | Le format des dates dans cette langue. Consultez la [documentation Hugo](https://gohugo.io/functions/time/format/#layout-string) pour les formats acceptés. |
| `params.logo` | _Non défini_ | Le chemin relatif vers le fichier du logo du site dans le dossier `assets/`. Le fichier doit être fourni en résolution 2x, et toutes les dimensions d'image sont acceptées. |
| `params.secondaryLogo` | _Non défini_ | Le chemin relatif vers le fichier du logo secondaire du site dans le dossier `assets/`. Le fichier doit être fourni en résolution 2x, et toutes les dimensions d'image sont acceptées. Ses couleurs doivent être inversées ou contrastées par rapport à `logo`. S'il est défini, ce logo est affiché lorsque les visiteurs quittent le mode `defaultAppearance`. |
| `params.description` | _Non défini_ | La description du site web. Elle est utilisée dans les métadonnées du site. |
| `params.copyright` | _Non défini_ | Une chaîne Markdown pour le message de copyright du pied de page. Elle peut contenir le marqueur { year } pour insérer dynamiquement l'année en cours. Sans valeur, Blowfish génère automatiquement un copyright à partir du `title` du site. |

<!-- prettier-ignore-end -->

##### Auteur

| Nom | Défaut | Description |
| --- | --- | --- |
| `params.author.name` | _Non défini_ | Le nom de l'auteur. Il est affiché dans le pied de page des articles, et sur la page d'accueil avec la mise en page profil. |
| `params.author.email` | _Non défini_ | L'adresse e-mail de l'auteur. Elle est utilisée si la réponse par e-mail est activée. |
| `params.author.image` | _Non défini_ | Chemin vers le fichier image de l'auteur. L'image doit avoir un ratio de 1:1. Elle peut être placée dans le dossier `assets/` du site ou être une URL externe. |
| `params.author.imageQuality` | `96` | L'image de l'auteur est traitée comme une image de « haute qualité » pour limiter les artefacts sur la page d'accueil. Valeur de 1 à 100. |
| `params.author.headline` | _Non défini_ | Une chaîne Markdown contenant l'accroche de l'auteur. Elle est affichée sous son nom sur la page d'accueil profil. |
| `params.author.bio` | _Non défini_ | Une chaîne Markdown contenant la bio de l'auteur. Elle est affichée dans le pied de page des articles. |
| `params.author.links` | _Non défini_ | Les liens à afficher avec les informations de l'auteur. Le fichier de configuration contient des exemples de liens qu'il suffit de décommenter. L'ordre d'affichage est celui du tableau. Vous pouvez ajouter des liens personnalisés en fournissant les icônes SVG correspondantes dans `assets/icons/`. |
<!-- prettier-ignore-end -->

### Redirection de langue côté client

Blowfish peut rediriger les visiteurs vers la traduction correspondante d'une page, entièrement dans le navigateur. La fonctionnalité est désactivée par défaut, ne nécessite aucun composant côté serveur et utilise `localStorage` au lieu de cookies pour mémoriser la langue choisie dans le menu déroulant existant.

Lorsqu'elle est activée, la redirection selon la langue du navigateur ne s'exécute par défaut que sur les pages d'accueil. Si aucune des langues du navigateur ne correspond à une traduction disponible, Blowfish peut rediriger vers `fallbackLanguage` si cette traduction existe. Si `fallbackLanguage` n'est pas défini, Blowfish utilise la langue de contenu par défaut de Hugo. Une langue choisie manuellement dans le menu déroulant est enregistrée et a la priorité lors des visites suivantes, si la page actuelle a une URL traduite correspondante.

```toml
[languageRedirect]
  enabled = false
  storageKey = "blowfish_preferred_language"
  # fallbackLanguage = "en"
  browserRedirectHomeOnly = true
  storedLanguageRedirect = true
```

### Menus

Blowfish prend également en charge des menus propres à chaque langue. Les fichiers de configuration des menus suivent le même format de nommage que ceux des langues. Indiquez simplement le code de langue dans le nom du fichier pour que Hugo sache à quelle langue il se rapporte.

Les fichiers de configuration des menus sont nommés au format `menus.[language-code].toml`. Assurez-vous toujours que le code de langue utilisé pour les menus correspond à celui de la configuration des langues.

La section [Premiers Pas]({{< ref "getting-started#menus" >}}) explique plus en détail la structure de ce fichier. Vous pouvez également consulter la [documentation Hugo sur les menus](https://gohugo.io/content-management/menus/) pour d'autres exemples de configuration.

## Paramètres du thème

Blowfish fournit un grand nombre de paramètres de configuration qui contrôlent le fonctionnement du thème. Les tableaux ci-dessous présentent tous les paramètres disponibles dans le fichier `config/_default/params.toml`.

De nombreuses valeurs par défaut des articles peuvent être remplacées article par article en les spécifiant dans le front matter. Consultez la section [Front Matter]({{< ref "front-matter" >}}) pour plus de détails.

<!-- prettier-ignore-start -->

### Global

| Nom | Défaut | Description |
| --- | --- | --- |
| `colorScheme` | `"blowfish"` | Le schéma de couleurs du thème. Les valeurs valides sont `blowfish` (par défaut), `avocado`, `burufugu`, `fire`, `ocean`, `forest`, `princess`, `neon`, `bloody`, `terminal`, `marvel`, `noir`, `autumn`, `congo`, `slate`, `github` et `one-light`. Consultez la section [Schémas de couleurs]({{< ref "getting-started#schémas-de-couleurs" >}}) pour plus de détails. |
| `defaultAppearance` | `"light"` | L'apparence par défaut du thème, `light` ou `dark`. |
| `autoSwitchAppearance` | `true` | Indique si l'apparence du thème change automatiquement selon la préférence du système d'exploitation du visiteur. Définissez sur `false` pour toujours utiliser `defaultAppearance`. |
| `enableA11y` | `false` | Active le bouton d'accessibilité. |
| `enableSearch` | `true` | Active la recherche sur le site. Définissez sur `true` pour l'activer. La recherche dépend du paramètre `outputs.home` de la [configuration du site](#configuration-du-site), qui doit être défini correctement. Pour utiliser plutôt l'index intégré à Hugo, qui se charge par petites parties et convient aux grands sites, définissez `enable = true` sous `[search]` dans `hugo.toml`. Cela nécessite Hugo 0.173 ou plus récent, reste expérimental dans Hugo et ne cherche que dans la langue actuelle. Les pages avec `excludeFromSearch` n'apparaissent pas dans les résultats, mais leur texte reste dans les fichiers d'index. |
| `requireConsent` | `false` | Retient les outils d'analytics et Firebase jusqu'à l'accord du lecteur. Voir [Demander le consentement]({{< ref "partials#demander-le-consentement" >}}). |
| `enableCodeCopy` | `false` | Active les boutons de copie dans le presse-papiers pour les blocs `<code>`. Le paramètre `highlight.noClasses` doit être défini sur `false` pour que la copie du code fonctionne correctement. Voir les [autres fichiers de configuration](#autres-fichiers-de-configuration) ci-dessous. |
| `enableStructuredBreadcrumbs` | `false` | Ajoute les données [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) pour le SEO. N'activez PAS cette option si le chemin de votre contenu ne correspond pas à l'URL, c'est-à-dire avec des [réglages d'URL](https://gohugo.io/content-management/urls/) complexes. |
| `enableStyledScrollbar` | `true` | Active la barre de défilement stylisée via tailwind-scrollbar. Définissez sur `false` pour utiliser celle du navigateur. |
| `replyByEmail` | `false` | Active le lien de réponse par e-mail après les articles. Le paramètre `params.author.email` doit être défini dans `config/_default/languages.en.toml`. |
| `forgejoDefaultServer` | `"https://codeberg.org"` | Le paramètre `server` par défaut du shortcode `forgejo`. |
| `giteaDefaultServer` | `"https://git.fsfe.org"` | Le paramètre `server` par défaut du shortcode `gitea`. |
| `mainSections` | _Non défini_ | Les sections à afficher dans la liste des articles récents. Sans valeur, la section qui contient le plus d'articles est utilisée. |
| `showViews` | _Non défini_ | Affiche les vues des articles et des listes. Cela nécessite l'intégration Firebase, voir ci-dessous. |
| `showLikes` | _Non défini_ | Affiche les likes des articles et des listes. Cela nécessite l'intégration Firebase, voir ci-dessous. |
| `robots` | _Non défini_ | Chaîne indiquant comment les robots doivent traiter votre site. Si elle est définie, elle est ajoutée dans l'en-tête HTML de la page. Consultez [la documentation Google](https://developers.google.com/search/docs/advanced/robots/robots_meta_tag#directives) pour les valeurs valides. |
| `seo.metaDescriptionOrder` | `["summary", "description", "site"]` | Définit l'ordre de priorité pour la méta description HTML. Les valeurs valides sont `summary`, `description` et `site`. Utilisez `["description", "summary", "site"]` si la `description` du front matter doit passer avant `summary`. |
| `seo.disableTitleSuffix` | `false` | Retire le suffixe avec le titre du site (` · Titre du site`) des balises `<title>` et `<meta name="title">` de toutes les pages sauf la page d'accueil, pour ne garder que le titre de la page. |
| `disableImageZoom` | `false` | Désactive le zoom sur toutes les images du site. |
| `disableImageOptimization` | `false` | Désactive le redimensionnement et l'optimisation de toutes les images du site, sauf celles qui utilisent la syntaxe Markdown (`![](image.jpg)`). |
| `disableImageOptimizationMD` | `false` | Désactive le redimensionnement et l'optimisation uniquement pour les images qui utilisent la syntaxe Markdown (`![](image.jpg)`). |
| `enableWebP` | `true` | Convertit en WebP les images JPEG, PNG, TIFF et BMP redimensionnées. Définissez sur `false` pour garder leur format d'origine. |
| `backgroundImageWidth` | `1200` | Largeur (en pixels) à laquelle les images d'arrière-plan sont redimensionnées. |
| `disableTextInHeader` | `false` | Désactive le texte dans l'en-tête, utile pour les en-têtes basés sur un logo. |
| `defaultBackgroundImage` | _Non défini_ | Image d'arrière-plan par défaut pour la mise en page d'accueil `background` et le style hero `background`. |
| `backgroundCanvas` | `false` | Avec `true`, affiche `defaultBackgroundImage` comme fond fixe plein écran derrière toutes les pages. Les pages dont le hero affiche son propre fond fixe (par exemple le style hero `background` avec une image mise en avant) masquent automatiquement ce fond, et les heros n'utilisent plus `defaultBackgroundImage` comme image de repli puisqu'elle est déjà affichée. |
| `defaultFeaturedImage` | _Non défini_ | Image d'arrière-plan par défaut pour toutes les images `featured` des articles. Une image `featured` locale la remplace. |
| `defaultSocialImage` | _Non défini_ | Image par défaut pour le partage sur les réseaux sociaux (Open Graph et Twitter). Une image `feature` locale la remplace. |
| `hotlinkFeatureImage` | `false` | Utilise directement l'URL d'origine des images externes pour les images mises en avant et les cartes d'articles. Hugo ne traite pas ces images. |
| `imagePosition` | _Non défini_ | Définit la position de l'image par défaut avec l'attribut `object-position`. Les valeurs valides sont celles de la [documentation MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/object-position#try_it). |
| `imageFit` | `cover` | Comment l'image hero remplit son cadre. `cover` recadre l'image pour le remplir, `contain` l'affiche en entier. |
| `thumbnailAspectRatio` | `"1.5"` | Ratio d'aspect des vignettes dans les cartes, sous forme de nombre. Par exemple `"1.0"` pour des carrés ou `"1.777"` pour du 16:9. |
| `imagePositionFeature` | `imagePosition` | Comme `imagePosition`, pour les vignettes des listes et des cartes. |
| `imageFitFeature` | `cover` | Comme `imageFit`, pour les vignettes des listes et des cartes. |
| `highlightCurrentMenuArea` | _Non défini_ | Met en évidence l'entrée sélectionnée dans le menu principal. |
| `smartTOC` | _Non défini_ | Active la table des matières intelligente : les éléments visibles à l'écran sont mis en évidence. |
| `smartTOCHideUnfocusedChildren` | _Non défini_ | Lorsque la table des matières intelligente est activée, masque les niveaux plus profonds qui ne sont pas actifs. |
| `fingerprintAlgorithm` | `"sha512"` | Algorithme de hachage pour l'empreinte des fichiers CSS/JS, afin d'éviter les problèmes de cache du navigateur. Les valeurs valides sont `sha512` (par défaut), `sha384` et `sha256`. |
| `inlineCSS` | `false` | Écrit la feuille de style dans un élément `<style>` du `<head>` au lieu d'un lien, ce qui supprime une requête bloquant le rendu. Chaque page devient plus lourde et le CSS n'est plus mis en cache d'une page à l'autre. Une Content Security Policy doit autoriser les styles en ligne, et les chemins `url()` relatifs de `custom.css` sont résolus par rapport à la page. `appearance.js` reste volontairement bloquant : le différer ferait apparaître brièvement le mauvais schéma de couleurs. |
| `languageRedirect.enabled` | `false` | Active la redirection de langue côté client pour les sites multilingues. Désactivé par défaut pour la rétrocompatibilité. |
| `languageRedirect.storageKey` | `"blowfish_preferred_language"` | La clé `localStorage` qui conserve la langue choisie manuellement dans le menu déroulant. |
| `languageRedirect.fallbackLanguage` | Langue de contenu par défaut de Hugo | Langue de redirection lorsqu'aucune langue du navigateur ne correspond et qu'une traduction de la page actuelle existe dans cette langue. |
| `languageRedirect.browserRedirectHomeOnly` | `true` | Limite la redirection selon la langue du navigateur à la page d'accueil de la langue par défaut, pour ne pas surprendre les visiteurs qui ouvrent un lien profond, y compris un lien vers la page d'accueil d'une autre langue. |
| `languageRedirect.storedLanguageRedirect` | `true` | Permet à une langue choisie manuellement et enregistrée de rediriger les pages traduites lorsqu'une traduction correspondante existe. |

### En-tête

| Nom | Défaut | Description |
| --- | --- | --- |
| `header.layout` | `"basic"` | Définit l'en-tête de tout le site. Les valeurs prises en charge sont `basic`, `fixed`, `fixed-fill`, `fixed-fill-blur`, `fixed-gradient` et `floating`. |
| `header.mobileMenuStyle` | `"fullscreen"` | Définit la présentation du menu mobile. Utilisez `"dropdown"` pour un menu compact ancré sous l'en-tête. |

### Pied de page

| Nom | Défaut | Description |
| --- | --- | --- |
| `footer.showMenu` | `true` | Affiche ou masque le menu du pied de page, qui se configure dans la section `[[footer]]` du fichier `config/_default/menus.en.toml`. |
| `footer.showCopyright` | `true` | Affiche le copyright dans le pied de page du site. Le texte lui-même se personnalise avec le paramètre `copyright` de la [configuration des langues](#langue-et-i18n). |
| `footer.showThemeAttribution` | `true` | Affiche la mention « propulsé par » du thème dans le pied de page du site. Si vous la désactivez, pensez à mentionner le thème ailleurs sur votre site (par exemple sur votre page à propos). |
| `footer.showAppearanceSwitcher` | `true` | Affiche le sélecteur d'apparence dans le pied de page du site. La préférence du visiteur est conservée dans le stockage local du navigateur. |
| `footer.showScrollToTop` | `true` | Avec `true`, la flèche de retour en haut de page est affichée. |

### Page d'accueil

| Nom | Défaut | Description |
| --- | --- | --- |
| `homepage.layout` | `"profile"` | La mise en page de la page d'accueil. Les valeurs valides sont `page`, `profile`, `hero`, `card`, `background`, `landing`, `editorial` ou `custom`. Avec `custom`, vous devez fournir votre propre mise en page en créant un fichier `/layouts/partials/home/custom.html`. Consultez la section [Mise en page de la page d'accueil]({{< ref "homepage-layout" >}}) pour plus de détails. |
| `homepage.layoutSwitcher` | `false` | Affiche un sélecteur interactif pour prévisualiser sur place les mises en page d'accueil intégrées. Prévu pour les démos et les revues de design, car il génère toutes les mises en page. |
| `homepage.homepageImage` | _Non défini_ | Image utilisée dans les mises en page `hero` et `card`. Il peut s'agir d'une image locale du répertoire assets ou d'une URL externe. Consultez la section [Mise en page de la page d'accueil]({{< ref "homepage-layout" >}}) pour plus de détails. |
| `homepage.showRecent` | `false` | Affiche la liste des articles récents sur la page d'accueil. |
| `homepage.showRecentItems` | 5 | Nombre d'articles à afficher si `showRecent` est activé. Si la valeur est 0 ou n'est pas définie, 5 articles sont affichés. |
| `homepage.showMoreLink` | `false` | Affiche à la fin de vos articles un lien « afficher plus » qui mène à un endroit prédéfini. |
| `homepage.showMoreLinkDest` | `/posts/` | La destination du bouton « afficher plus ». |
| `homepage.cardView` | `false` | Affiche les articles récents sous forme de galerie de cartes. |
| `homepage.cardViewScreenWidth` | `false` | Élargit la galerie de cartes des articles récents à toute la largeur disponible. |
| `homepage.magazineView` | `false` | Affiche un grand article principal suivi d'une grille de cartes. Prioritaire sur `cardView`, sans regroupement par année. |
| `homepage.showRecentTitle` | `true` | Affiche le titre au-dessus des articles récents. S'il est désactivé, les lecteurs d'écran l'annoncent quand même. |
| `homepage.layoutBackgroundBlur` | `false` | Floute l'image d'arrière-plan de la mise en page d'accueil avec le défilement. |
| `homepage.disableHeroImageFilter` | `false` | Désactive le filtre appliqué à l'image d'arrière-plan de la page d'accueil. |

### Article

| Nom | Défaut | Description |
| --- | --- | --- |
| `article.showDate` | `true` | Affiche la date des articles. |
| `article.showViews` | `false` | Affiche les vues des articles. Cela nécessite l'intégration Firebase, voir ci-dessous. |
| `article.showLikes` | `false` | Affiche les likes des articles. Cela nécessite l'intégration Firebase, voir ci-dessous. |
| `article.showDateOnlyInArticle` | `false` | Affiche la date dans l'article même si elle n'est pas affichée dans les listes et les cartes. |
| `article.showDateUpdated` | `false` | Affiche la date de mise à jour des articles. |
| `article.showAuthor` | `true` | Affiche la boîte auteur dans le pied de page de l'article. |
| `article.showAuthorBottom` | `false` | Les boîtes auteur sont affichées en bas de chaque page au lieu du haut. |
| `article.showHero` | `false` | Affiche l'image vignette comme image hero en haut de chaque page d'article. |
| `article.heroStyle` | _Non défini_ | Style d'affichage de l'image hero, les options valides sont : `basic`, `big`, `background`, `thumbAndBackground`. Effectif uniquement si `article.showHero = true`. |
| `article.layoutBackgroundBlur` | `true` | Floute avec le défilement l'image d'arrière-plan du heroStyle des pages d'article. Utilisé uniquement lorsque `heroStyle` vaut `background` ou `thumbAndBackground`. |
| `article.layoutBackgroundBlurStyle` | `fade` | Les options valides sont `fade` (l'image hero s'estompe avec le défilement) ou `classic` (un panneau flou reste fixe derrière toute la page). Utilisé uniquement lorsque `heroStyle` vaut `background` et que `layoutBackgroundBlur` est activé. |
| `article.layoutBackgroundHeaderSpace` | `true` | Ajoute de l'espace entre l'en-tête et le corps. Utilisé uniquement lorsque `heroStyle` vaut `background`. |
| `article.contentWidth` | `prose` | Largeur du texte de l'article. Les options valides sont : `prose` (largeur de lecture confortable), `wide`, `full`. |
| `article.contentAlign` | `center` | Position du texte de l'article sur les pages sans table des matières. Les options valides sont : `center`, `start`. |
| `article.showBreadcrumbs` | `false` | Affiche le fil d'Ariane dans l'en-tête de l'article. |
| `article.showDraftLabel` | `true` | Affiche l'indicateur de brouillon à côté des articles lorsque le site est généré avec `--buildDrafts`. |
| `article.showEdit` | `false` | Affiche le lien pour éditer le contenu de l'article. |
| `article.editURL` | _Non défini_ | Lorsque `article.showEdit` est actif, l'URL du lien d'édition. |
| `article.editAppendPath` | `true` | Lorsque `article.showEdit` est actif, indique si le chemin vers l'article actuel doit être ajouté à l'URL définie dans `article.editURL`. |
| `article.seriesOpened` | `false` | Affiche le module de série ouvert par défaut. |
| `article.showHeadingAnchors` | `true` | Affiche les liens d'ancrage à côté des titres dans les articles. |
| `article.showPagination` | `true` | Affiche les liens article suivant/précédent dans le pied de page de l'article. |
| `article.invertPagination` | `false` | Inverse la direction des liens article suivant/précédent. |
| `article.showReadingTime` | `true` | Affiche le temps de lecture des articles. |
| `article.showReadingProgress` | `false` | Avec `true`, une barre de progression de lecture est affichée en haut des articles. |
| `article.showTableOfContents` | `false` | Affiche la table des matières sur les articles. |
| `article.showRelatedContent` | `false` | Affiche du contenu associé pour chaque article. Cela peut nécessiter une configuration supplémentaire dans votre `hugo.toml`. Pour activer cette fonctionnalité, consultez le `hugo.toml` du thème et copiez toutes les entrées _related_ utiles. Consultez aussi la [documentation Hugo](https://gohugo.io/content-management/related/) sur le contenu associé. |
| `article.relatedContentLimit` | `3` | Nombre maximal d'articles associés à afficher si `showRelatedContent` est activé. |
| `article.showTaxonomies` | `false` | Affiche toutes les taxonomies liées à cet article. |
| `article.showCategories` | `true` | Affiche les taxonomies `category`. Nécessite que `showTaxonomies` soit `true`. |
| `article.showTags` | `true` | Affiche les taxonomies `tag`. Nécessite que `showTaxonomies` soit `true`. |
| `article.showCategoriesInSecondaryColor` | `false` | Affiche les badges de la taxonomie `category` dans une couleur secondaire, pour mieux distinguer les catégories des tags. Nécessite que `showTaxonomies` soit `true`. |
| `article.showAuthorsBadges` | `false` | Affiche les taxonomies `authors` dans l'en-tête de l'article ou de la liste. Cela nécessite la configuration de `multiple authors` et de la taxonomie `authors`. Consultez [cette page]({{< ref "multi-author" >}}) pour savoir comment configurer cette fonctionnalité. |
| `article.showWordCount` | `true` | Affiche le nombre de mots des articles. |
| `article.showComments` | `false` | Inclut le [partial commentaires]({{< ref "partials#commentaires" >}}) après le pied de page de l'article. |
| `article.sharingLinks` | _Non défini_ | Quels liens de partage afficher à la fin de chaque article. Sans valeur, ou avec `false`, aucun lien n'est affiché. Les valeurs disponibles sont : "bluesky", "email", "facebook", "line", "linkedin", "mastodon", "pinterest", "reddit", "telegram", "twitter" et "whatsapp". |
| `article.showZenMode` | `false` | Active le mode de lecture Zen pour les articles. |
| `article.externalLinkForceNewTab` | `true` | Ouvre les liens externes du markdown dans un nouvel onglet. Ils portent alors une mention « (s'ouvre dans un nouvel onglet) » réservée aux lecteurs d'écran. Ce paramètre concerne les liens du markdown ; les liens du thème qui ouvrent un nouvel onglet, comme les cartes de dépôt et le pied de page, portent toujours cette mention. |

### Liste

| Nom | Défaut | Description |
| --- | --- | --- |
| `list.showHero` | `false` | Affiche l'image vignette comme image hero en haut de chaque page de liste. |
| `list.heroStyle` | _Non défini_ | Style d'affichage de l'image hero, les options valides sont : `basic`, `big`, `background`, `thumbAndBackground`. Effectif uniquement si `list.showHero = true`. |
| `list.layoutBackgroundBlur` | `true` | Floute avec le défilement l'image d'arrière-plan du heroStyle des pages de liste. Utilisé uniquement lorsque `heroStyle` vaut `background` ou `thumbAndBackground`. |
| `list.layoutBackgroundBlurStyle` | `fade` | Les options valides sont `fade` (l'image hero s'estompe avec le défilement) ou `classic` (un panneau flou reste fixe derrière toute la page). Utilisé uniquement lorsque `heroStyle` vaut `background` et que `layoutBackgroundBlur` est activé. |
| `list.layoutBackgroundHeaderSpace` | `true` | Ajoute de l'espace entre l'en-tête et le corps. Utilisé uniquement lorsque `heroStyle` vaut `background`. |
| `list.showBreadcrumbs` | `false` | Affiche le fil d'Ariane dans l'en-tête des pages de liste. |
| `list.showTableOfContents` | `false` | Affiche la table des matières sur les pages de liste. |
| `list.showSummary` | `false` | Affiche le résumé des articles sur les pages de liste. Si aucun résumé n'est fourni dans le [front matter]({{< ref "front-matter" >}}), il est généré automatiquement avec le paramètre `summaryLength` de la [configuration du site](#configuration-du-site). |
| `list.showDescription` | `false` | Affiche la `description` de l'article au lieu du résumé. Les articles sans description affichent le résumé si `showSummary` est activé. |
| `list.showViews` | `false` | Affiche les vues des listes. Cela nécessite l'intégration Firebase, voir ci-dessous. |
| `list.showLikes` | `false` | Affiche les likes des listes. Cela nécessite l'intégration Firebase, voir ci-dessous. |
| `list.showCards` | `false` | Affiche chaque article sous forme de carte ou de simple texte en ligne. |
| `list.orderByWeight` | `false` | Trie les articles par [poids](https://gohugo.io/methods/page/weight/). |
| `list.groupByYear` | `true` | Groupe les articles par année sur les pages de liste. |
| `list.cardView` | `false` | Affiche les listes sous forme de galerie de cartes. |
| `list.cardViewScreenWidth` | `false` | Élargit les galeries de cartes des listes à toute la largeur disponible. |
| `list.magazineView` | `false` | Affiche un grand article principal suivi d'une grille de cartes. Prioritaire sur `cardView`, sans regroupement par année. |
| `list.includeSubsections` | `false` | Liste les articles de toutes les sections imbriquées, du plus récent au plus ancien, au lieu des sections elles-mêmes. |
| `list.constrainItemsWidth` | `false` | Limite la largeur des éléments à `prose` pour améliorer la lisibilité. Utile lorsqu'il n'y a pas d'images mises en avant. |
| `list.featureImageHover` | `false` | Ajoute un léger zoom lorsqu'un visiteur survole la carte d'un article ou d'un contenu associé. Chaque page peut changer ce réglage avec `featureImageHover` dans son front matter. |

### Sitemap

| Nom | Défaut | Description |
| --- | --- | --- |
| `sitemap.excludedKinds` | `["taxonomy", "term"]` | Types de contenu à exclure du fichier `/sitemap.xml` généré. Consultez la [documentation Hugo](https://gohugo.io/methods/page/kind/) pour les valeurs acceptées. |

### Taxonomie

| Nom | Défaut | Description |
| --- | --- | --- |
| `taxonomy.showTermCount` | `true` | Affiche le nombre d'articles de chaque terme sur la liste de la taxonomie. |
| `taxonomy.showHero` | `false` | Affiche l'image vignette comme image hero en haut de chaque page de taxonomie. |
| `taxonomy.heroStyle` | _Non défini_ | Style d'affichage de l'image hero, les options valides sont : `basic`, `big`, `background`, `thumbAndBackground`. Effectif uniquement si `taxonomy.showHero = true`. |
| `taxonomy.layoutBackgroundBlur` | `true` | Floute avec le défilement l'image d'arrière-plan du heroStyle des pages de taxonomie. Utilisé uniquement lorsque `heroStyle` vaut `background` ou `thumbAndBackground`. |
| `taxonomy.layoutBackgroundBlurStyle` | `fade` | Les options valides sont `fade` (l'image hero s'estompe avec le défilement) ou `classic` (un panneau flou reste fixe derrière toute la page). Utilisé uniquement lorsque `heroStyle` vaut `background` et que `layoutBackgroundBlur` est activé. |
| `taxonomy.layoutBackgroundHeaderSpace` | `true` | Ajoute de l'espace entre l'en-tête et le corps. Utilisé uniquement lorsque `heroStyle` vaut `background`. |
| `taxonomy.showBreadcrumbs` | `false` | Affiche le fil d'Ariane dans l'en-tête de la taxonomie. |
| `taxonomy.showViews` | `false` | Affiche les vues des articles. Cela nécessite l'intégration Firebase, voir ci-dessous. |
| `taxonomy.showLikes` | `false` | Affiche les likes des articles. Cela nécessite l'intégration Firebase, voir ci-dessous. |
| `taxonomy.showTableOfContents` | `false` | Affiche la table des matières sur les pages de taxonomie. |
| `taxonomy.cardView` | `false` | Affiche les listes sous forme de galerie de cartes. |
| `taxonomy.showArticles` | `false` | Affiche chaque terme avec ses trois derniers articles. |
| `taxonomy.orderByCount` | `false` | Trie les termes par nombre d'articles plutôt que par nom. |

### Terme

| Nom | Défaut | Description |
| --- | --- | --- |
| `term.showHero` | `false` | Affiche l'image vignette comme image hero en haut de chaque page de terme. |
| `term.heroStyle` | _Non défini_ | Style d'affichage de l'image hero, les options valides sont : `basic`, `big`, `background`, `thumbAndBackground`. Effectif uniquement si `term.showHero = true`. |
| `term.layoutBackgroundBlur` | `true` | Floute avec le défilement l'image d'arrière-plan du heroStyle des pages de terme. Utilisé uniquement lorsque `heroStyle` vaut `background` ou `thumbAndBackground`. |
| `term.layoutBackgroundBlurStyle` | `fade` | Les options valides sont `fade` (l'image hero s'estompe avec le défilement) ou `classic` (un panneau flou reste fixe derrière toute la page). Utilisé uniquement lorsque `heroStyle` vaut `background` et que `layoutBackgroundBlur` est activé. |
| `term.layoutBackgroundHeaderSpace` | `true` | Ajoute de l'espace entre l'en-tête et le corps. Utilisé uniquement lorsque `heroStyle` vaut `background`. |
| `term.showBreadcrumbs` | `false` | Affiche le fil d'Ariane dans l'en-tête du terme. |
| `term.showViews` | `false` | Affiche les vues des articles. Cela nécessite l'intégration Firebase, voir ci-dessous. |
| `term.showLikes` | `false` | Affiche les likes des articles. Cela nécessite l'intégration Firebase, voir ci-dessous. |
| `term.showTableOfContents` | `true` | Affiche la table des matières sur les pages de terme. |
| `term.groupByYear` | `false` | Groupe les articles par année sur les pages de terme. |
| `term.cardView` | `false` | Affiche les listes sous forme de galerie de cartes. |
| `term.cardViewScreenWidth` | `false` | Élargit les galeries de cartes des listes à toute la largeur disponible. |
| `term.magazineView` | `false` | Affiche un grand article principal suivi d'une grille de cartes. Prioritaire sur `cardView`, sans regroupement par année. |

### Firebase

| Nom | Défaut | Description |
| --- | --- | --- |
| `firebase.apiKey` | _Non défini_ | Le `apiKey` de Firebase, requis pour l'intégration de Firebase. Consultez [cette page]({{< ref "firebase-views" >}}) pour un guide sur l'intégration de Firebase dans Blowfish. |
| `firebase.authDomain` | _Non défini_ | Le `authDomain` de Firebase, requis pour l'intégration de Firebase. Consultez [cette page]({{< ref "firebase-views" >}}) pour un guide sur l'intégration de Firebase dans Blowfish. |
| `firebase.projectId` | _Non défini_ | Le `projectId` de Firebase, requis pour l'intégration de Firebase. Consultez [cette page]({{< ref "firebase-views" >}}) pour un guide sur l'intégration de Firebase dans Blowfish. |
| `firebase.storageBucket` | _Non défini_ | Le `storageBucket` de Firebase, requis pour l'intégration de Firebase. Consultez [cette page]({{< ref "firebase-views" >}}) pour un guide sur l'intégration de Firebase dans Blowfish. |
| `firebase.messagingSenderId` | _Non défini_ | Le `messagingSenderId` de Firebase, requis pour l'intégration de Firebase. Consultez [cette page]({{< ref "firebase-views" >}}) pour un guide sur l'intégration de Firebase dans Blowfish. |
| `firebase.appId` | _Non défini_ | Le `appId` de Firebase, requis pour l'intégration de Firebase. Consultez [cette page]({{< ref "firebase-views" >}}) pour un guide sur l'intégration de Firebase dans Blowfish. |
| `firebase.measurementId` | _Non défini_ | Le `measurementId` de Firebase, requis pour l'intégration de Firebase. Consultez [cette page]({{< ref "firebase-views" >}}) pour un guide sur l'intégration de Firebase dans Blowfish. |

### Fathom Analytics

| Nom | Défaut | Description |
| --- | --- | --- |
| `fathomAnalytics.site` | _Non défini_ | Le code de site généré par Fathom Analytics pour le site web. Consultez la [documentation Analytics]({{< ref "partials#analytics" >}}) pour plus de détails. |
| `fathomAnalytics.domain` | _Non défini_ | Si vous utilisez un domaine personnalisé avec Fathom Analytics, indiquez-le ici pour servir `script.js` depuis ce domaine. |

### Umami Analytics

| Nom | Défaut | Description |
| --- | --- | --- |
| `umamiAnalytics.websiteid` | _Non défini_ | Le code de site généré par Umami Analytics pour le site web. Consultez la [documentation Analytics]({{< ref "partials#analytics" >}}) pour plus de détails. |
| `umamiAnalytics.domain` | _Non défini_ | Si vous utilisez un domaine personnalisé avec Umami Analytics, indiquez-le ici pour servir `script.js` depuis ce domaine. |
| `umamiAnalytics.dataDomains` | _Non défini_ | Pour que le traceur ne s'exécute que sur certains domaines, indiquez-les ici. C'est une liste de noms de domaine séparés par des virgules, par exemple "yoursite.com,yoursite2.com". |
| `umamiAnalytics.scriptName` | script.js | Le nom du fichier `script.js`, utilisé pour contourner les bloqueurs de publicité. Il se configure avec la variable d'environnement `TRACKER_SCRIPT_NAME`. |
| `umamiAnalytics.enableTrackEvent` | true | Avec `true`, le suivi d'événements est ajouté automatiquement. Si vous n'en voulez pas, définissez sur `false`. |
| `umamiAnalytics.integrity` | _Non défini_ | Hachage SRI optionnel pour le script de suivi Umami. Lorsqu'il est défini, le script utilise `crossorigin="anonymous"`. L'hôte du script doit prendre en charge CORS, et le hachage doit être mis à jour à chaque changement du script. |
| `umamiAnalytics.beforeSend` | _Non défini_ | Nom d'une fonction JavaScript globale qu'Umami appelle avant d'envoyer des données, pour les modifier ou les ignorer. Consultez la [documentation Analytics]({{< ref "partials#analytics" >}}) pour un exemple. |

### Seline Analytics

| Nom | Défaut | Description |
| --- | --- | --- |
| `selineAnalytics.token` | _Non défini_ | Le token généré par Seline Analytics pour le site web. Consultez la [documentation Analytics]({{< ref "partials#analytics" >}}) pour plus de détails. |
| `selineAnalytics.enableTrackEvent` | true | Avec `true`, le suivi d'événements est ajouté automatiquement. Si vous n'en voulez pas, définissez sur `false`. |

### Buy Me a Coffee

| Nom | Défaut | Description |
| --- | --- | --- |
| `buymeacoffee.identifier` | _Non défini_ | L'identifiant du compte buymeacoffee cible. |
| `buymeacoffee.globalWidget` | _Non défini_ | Active le widget global buymeacoffee. |
| `buymeacoffee.globalWidgetMessage` | _Non défini_ | Message affiché la première fois qu'un nouvel utilisateur arrive sur le site. |
| `buymeacoffee.globalWidgetColor` | `#FFDD00` | Couleur du widget au format hexadécimal. |
| `buymeacoffee.globalWidgetPosition` | _Non défini_ | Position du widget, c'est-à-dire "left" ou "right". |

### Ko-fi

| Nom | Défaut | Description |
| --- | --- | --- |
| `kofi.identifier` | _Non défini_ | L'identifiant du compte kofi cible. |
| `kofi.globalWidget` | _Non défini_ | Active le widget global kofi. |
| `kofi.globalWidgetText` | `"Support me"` | Le texte affiché sur le bouton flottant du widget. |
| `kofi.globalWidgetBackgroundColor` | `#00B9FE` | Couleur d'arrière-plan du widget au format hexadécimal. |
| `kofi.globalWidgetTextColor` | `#FFFFFF` | Couleur du texte du widget au format hexadécimal. |

### Vérifications

| Nom | Défaut | Description |
| --- | --- | --- |
| `verification.google` | _Non défini_ | La chaîne de vérification du site fournie par Google, à inclure dans les métadonnées du site. |
| `verification.bing` | _Non défini_ | La chaîne de vérification du site fournie par Bing, à inclure dans les métadonnées du site. |
| `verification.pinterest` | _Non défini_ | La chaîne de vérification du site fournie par Pinterest, à inclure dans les métadonnées du site. |
| `verification.yandex` | _Non défini_ | La chaîne de vérification du site fournie par Yandex, à inclure dans les métadonnées du site. |
| `verification.fediverse` | _Non défini_ | L'identifiant fediverse à inclure dans les métadonnées du site. Indiquez le domaine du serveur dans le nom d'utilisateur, par ex. `@you@instanceaddress.tld`. |
<!-- prettier-ignore-end -->

### RSSNext

| Nom | Défaut | Description |
| --- | --- | --- |
| `rssnext.feedId` | _Non défini_ | La chaîne RSS `feedId` fournie par [RSSNext/Follow](https://follow.is/), à inclure dans le `rss.xml`. Elle permet de prouver que le flux RSS vous appartient. |
| `rssnext.userId` | _Non défini_ | La chaîne RSS `userId` fournie par [RSSNext/Follow](https://follow.is/), à inclure dans le `rss.xml`. Elle permet de prouver que le flux RSS vous appartient. |

### Publicité

| Nom | Défaut | Description |
| --- | --- | --- |
| `advertisement.adsense` | _Non défini_ | Votre identifiant d'éditeur Google AdSense (par ex. `ca-pub-1234567890abcdef`). Définissez ce paramètre pour activer les annonces AdSense sur votre site. |

### Release

| Nom | Défaut | Description |
| --- | --- | --- |
| `release.lookup` | `true` | Indique si `version="latest"` sur le [shortcode `button`]({{< ref "shortcodes-layout#button" >}}) est résolu à la compilation via l'API GitHub ou Forgejo/Gitea de `repo` (release la plus récente, puis tag le plus récent). Définissez sur `false` pour les compilations hors ligne. |
| `release.version` | _Non défini_ | Version affichée par `version="latest"` lorsque la recherche ne renvoie rien ou est désactivée. |

## Autres fichiers de configuration

Le thème inclut également un fichier de configuration `markup.toml`. Ce fichier contient des paramètres importants qui garantissent que Hugo est correctement configuré pour générer des sites construits avec Blowfish.

Assurez-vous toujours que ce fichier est présent dans le répertoire de configuration et que les valeurs requises sont définies. Ne pas le faire peut entraîner un fonctionnement incorrect de certaines fonctionnalités et un comportement inattendu.
