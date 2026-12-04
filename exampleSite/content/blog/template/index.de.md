---
title: "Für den Blowfish-Blog schreiben"
aliases: ["/guides/template/"]
description: "So tragen Sie einen Beitrag zum Blowfish-Blog bei, mit einem Startordner zum Kopieren."
date: 2026-12-04
showDate: false
build:
  list: never
---

Der Blowfish-Blog steht Beiträgen aus der Community offen: Tutorials, Fallstudien, Tipps und Geschichten darüber, was Sie mit dem Theme gebaut haben. Diese Seite ist Anleitung und Vorlage zugleich. Kopieren Sie den Ordner, ersetzen Sie den Inhalt und eröffnen Sie einen Pull Request.

## Was einen guten Beitrag ausmacht

- Er vermittelt etwas Praktisches über Blowfish oder Hugo.
- Er ist Ihre eigene Arbeit, und Sie möchten ihn hier veröffentlichen.
- Er ist auf Englisch verfasst. Übersetzungen in die anderen Sprachen dieser Website sind willkommen, aber optional.

## Beitrag einrichten

1. Forken und klonen Sie das Repository:

   ```bash
   git clone https://github.com/<your-username>/blowfish.git
   ```

2. Kopieren Sie den Ordner `exampleSite/content/blog/template` und benennen Sie die Kopie nach dem Muster `YYYYMM-kurzer-titel`, in Kleinbuchstaben, mit Bindestrichen und ohne Leerzeichen.
3. Behalten Sie `index.md` und löschen Sie die anderen Sprachdateien, sofern Sie sie nicht übersetzen möchten.

## Front Matter ausfüllen

Ersetzen Sie das Front Matter in `index.md` durch Ihr eigenes:

```yaml
---
title: "Titel Ihres Beitrags"
description: "Ein Satz darüber, was die Leser lernen"
date: 2026-12-04
tags: ["tutorial", "hugo"]
---
```

Diese Seite wird durch ihre `build`-Einstellung in der Blogliste ausgeblendet. Kopieren Sie diesen Block nicht, sonst erscheint Ihr Beitrag nicht.

Haben Sie den Beitrag bereits auf Ihrer eigenen Website veröffentlicht? Fügen Sie `externalUrl` mit der Adresse hinzu, und der Blog verlinkt direkt dorthin.

## Bilder hinzufügen

Ersetzen Sie `featured.jpg` durch Ihr Titelbild. Es wird als Vorschaubild in der Blogliste und oben im Beitrag verwendet.

Legen Sie alle weiteren Bilder im Ordner `img` ab und binden Sie sie so ein:

```markdown
![Beispiel](img/example.jpg "Bildunterschrift")
```

![Beispiel](img/example.jpg "Bildunterschrift")

## Vorschau

Starten Sie die Beispielseite und prüfen Sie Ihren Beitrag unter `http://localhost:1313/blog/`:

```bash
npm install
npm run example
```

## Pull Request eröffnen

Eröffnen Sie einen Pull Request pro Beitrag. Vielen Dank für Ihren Beitrag zu Blowfish.
