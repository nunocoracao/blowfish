---
title: "Démarrage rapide"
weight: 15
draft: false
description: "De zéro à un site qui tourne en cinq minutes."
featureimage: "images/v3/quick-start.jpg"
slug: "quick-start"
tags: ["installation", "docs"]
---

Il vous faut [Git](https://git-scm.com/) et [Hugo](https://gohugo.io/installation/) 0.169.0 ou plus récent. Vous préférez être guidé ? Lancez plutôt `npx blowfish-tools new mysite` et répondez aux questions.

## Créer le site

```shell
hugo new site mysite
cd mysite
git init
git submodule add -b main https://github.com/nunocoracao/blowfish.git themes/blowfish
```

## Le configurer

Remplacez tout le contenu de `hugo.toml` par ceci :

```toml
baseURL = "https://example.com/"
locale = "fr"
title = "Mon site"
theme = "blowfish"

[outputs]
  home = ["HTML", "RSS", "JSON"] # JSON: l'index de recherche

[params]
  colorScheme = "ocean"

[params.author]
  name = "Votre nom"
  headline = "Une phrase sur vous"

[params.homepage]
  layout = "profile"
  showRecent = true

[[menus.main]]
  name = "Articles"
  pageRef = "posts"
```

## Écrire un article

```shell
hugo new content posts/hello/index.md
```

Ajoutez quelques lignes à `content/posts/hello/index.md` et démarrez le serveur. `-D` inclut les brouillons.

```shell
hugo server -D
```

Ouvrez l'adresse affichée par Hugo. Pour illustrer l'article, enregistrez une image à côté de son `index.md` avec un nom qui commence par `feature`, par exemple `feature.jpg`.

## Et ensuite

Tous les réglages fonctionnent dans ce seul fichier, car le thème fournit les valeurs par défaut. Les grands sites [répartissent souvent la configuration sur plusieurs fichiers]({{< ref "docs/installation#configurer-les-fichiers-de-configuration-du-thème" >}}).

- Choisissez une [mise en page d'accueil]({{< ref "docs/homepage-layout" >}}).
- Cherchez un réglage dans [Configuration]({{< ref "docs/configuration" >}}).
- Enrichissez vos pages avec des [shortcodes]({{< ref "docs/shortcodes" >}}).
- Mettez le site en ligne : [Hébergement]({{< ref "docs/hosting-deployment" >}}).
