---
title: "Écrire pour le blog Blowfish"
aliases: ["/guides/template/"]
description: "Comment proposer un article pour le blog Blowfish, avec un dossier de départ à copier."
date: 2026-12-04
showDate: false
build:
  list: never
---

Le blog Blowfish est ouvert aux articles de la communauté : tutoriels, études de cas, astuces et récits de ce que vous avez créé avec le thème. Cette page sert à la fois de guide et de modèle. Copiez son dossier, remplacez le contenu et ouvrez une pull request.

## Ce qui fait un bon article

- Il enseigne quelque chose de concret sur Blowfish ou Hugo.
- C'est votre propre travail et vous souhaitez le publier ici.
- Il est rédigé en anglais. Les traductions dans les autres langues du site sont les bienvenues, mais facultatives.

## Préparer votre article

1. Forkez et clonez le dépôt :

   ```bash
   git clone https://github.com/<your-username>/blowfish.git
   ```

2. Copiez le dossier `exampleSite/content/blog/template` et nommez la copie `YYYYMM-titre-court`, en minuscules, avec des tirets et sans espaces.
3. Conservez `index.md` et supprimez les fichiers des autres langues, sauf si vous comptez les traduire.

## Remplir le front matter

Remplacez le front matter de `index.md` par le vôtre :

```yaml
---
title: "Le titre de votre article"
description: "Une phrase sur ce que le lecteur va apprendre"
date: 2026-12-04
tags: ["tutorial", "hugo"]
---
```

Cette page est masquée dans la liste du blog par son réglage `build`. Ne copiez pas ce bloc, sinon votre article n'apparaîtra pas.

Vous avez déjà publié l'article sur votre propre site ? Ajoutez `externalUrl` avec son adresse et le blog y renverra directement.

## Ajouter des images

Remplacez `featured.jpg` par votre image de couverture. Elle sert de vignette dans la liste du blog et d'en-tête de l'article.

Placez les autres images dans le dossier `img` et référencez-les ainsi :

```markdown
![Exemple](img/example.jpg "Légende de l'image")
```

![Exemple](img/example.jpg "Légende de l'image")

## Prévisualiser

Lancez le site d'exemple et vérifiez votre article sur `http://localhost:1313/blog/` :

```bash
npm install
npm run example
```

## Ouvrir une pull request

Ouvrez une pull request par article. Merci de contribuer à Blowfish.
