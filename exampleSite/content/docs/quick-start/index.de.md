---
title: "Schnellstart"
weight: 15
draft: false
description: "In fünf Minuten von null zur laufenden Website."
featureimage: "images/v3/installation.png"
slug: "quick-start"
tags: ["installation", "docs"]
---

Sie benötigen [Git](https://git-scm.com/) und [Hugo](https://gohugo.io/installation/) ab Version 0.169.0. Lieber geführt? Führen Sie stattdessen `npx blowfish-tools new mysite` aus und beantworten Sie die Fragen.

## Website anlegen

```shell
hugo new site mysite
cd mysite
git init
git submodule add -b main https://github.com/nunocoracao/blowfish.git themes/blowfish
```

## Konfigurieren

Ersetzen Sie den gesamten Inhalt von `hugo.toml` durch:

```toml
baseURL = "https://example.com/"
locale = "de"
title = "Meine Website"
theme = "blowfish"

[outputs]
  home = ["HTML", "RSS", "JSON"] # JSON: der Suchindex

[params]
  colorScheme = "ocean"

[params.author]
  name = "Ihr Name"
  headline = "Ein Satz über Sie"

[params.homepage]
  layout = "profile"
  showRecent = true

[[menus.main]]
  name = "Beiträge"
  pageRef = "posts"
```

## Einen Beitrag schreiben

```shell
hugo new content posts/hello/index.md
```

Schreiben Sie ein paar Zeilen in `content/posts/hello/index.md` und starten Sie den Server. `-D` zeigt auch Entwürfe an.

```shell
hugo server -D
```

Öffnen Sie die Adresse, die Hugo ausgibt. Für ein Beitragsbild legen Sie neben `index.md` ein Bild ab, dessen Name mit `feature` beginnt, zum Beispiel `feature.jpg`.

## Wie es weitergeht

Alle Einstellungen funktionieren in dieser einen Datei, denn das Theme liefert die Standardwerte. Größere Websites [teilen die Konfiguration oft auf mehrere Dateien auf]({{< ref "docs/installation" >}}).

- Wählen Sie ein [Homepage-Layout]({{< ref "docs/homepage-layout" >}}).
- Schlagen Sie Einstellungen in der [Konfiguration]({{< ref "docs/configuration" >}}) nach.
- Ergänzen Sie Inhalte mit [Shortcodes]({{< ref "docs/shortcodes" >}}).
- Bringen Sie die Website online: [Hosting]({{< ref "docs/hosting-deployment" >}}).
