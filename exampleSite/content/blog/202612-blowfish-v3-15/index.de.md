---
title: "Blowfish 3.15: Formeln mit Dollarzeichen, klarere Menüs und wieder funktionierende Builds unter Windows"
description: "Blowfish 3.15 bringt optionale Inline-Formeln mit $...$, sagt Screenreadern, wozu das Sprachmenü dient und auf welcher Seite man ist, behebt Builds unter Windows und zeigt Artikelkarten auch auf Websites in einem Unterordner."
date: 2026-12-28
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.15 ist da. Es bringt eine optionale Schreibweise für Inline-Formeln mit einfachen Dollarzeichen, macht die Menüs für Screenreader und Tastatur klarer, behebt einen Build-Fehler unter Windows und enthält keine Breaking Changes.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.15.0" target="_blank" >}}
Versionshinweise auf GitHub
{{< /button >}}

## Inline-Formeln mit einfachen Dollarzeichen

Viele Markdown-Werkzeuge schreiben Inline-Formeln als `$x_i$`. Blowfish brauchte bisher `\(x_i\)`, importierte Notizen mussten also umgeschrieben werden. Eine neue Option akzeptiert beides auf Seiten, die den `katex`-Shortcode verwenden:

```toml
# config/_default/params.toml
[katex]
  enableSingleDollar = true
```

```toml
# config/_default/markup.toml
[goldmark.extensions.passthrough.delimiters]
  block = [['\[', '\]'], ['$$', '$$']]
  inline = [['\(', '\)'], ['$', '$']]
```

Sie ist standardmäßig ausgeschaltet, weil zwei Preise in einem Satz, etwa `$5 und $10`, für eine Formel gehalten werden können. Die Einzelheiten stehen in der [Shortcode-Dokumentation]({{< ref "docs/shortcodes" >}}).

Danke an [twj-ink](https://github.com/twj-ink) für diese Option.

## Menüs, die sagen, wo du bist

Das Sprachmenü wurde bisher nur als „DE“ angesagt. Screenreader hören jetzt „Sprache: DE“ und ob die Liste geöffnet ist, und `Escape` schließt sie, wenn der Fokus darin liegt. Die neue Beschriftung ist in alle 36 Sprachen des Themes übersetzt.

Links im Hauptmenü, in der Unternavigation und in der Fußzeile sagen Screenreadern außerdem, auf welcher Seite oder in welchem Bereich du bist. Optisch ändert sich nichts.

## Die Suche gibt den Fokus zurück

Wer die Suche mit `/` oder `Strg`/`Cmd` + `K` öffnete, ohne dass etwas den Fokus hatte, landete nach dem Schließen mit dem nächsten `Tab` am Ende der Seite. Der Fokus geht jetzt auf den Such-Button, und die Seite scrollt nicht.

Danke an [Timdebruijn](https://github.com/Timdebruijn) für all das.

## Builds funktionieren wieder unter Windows

Seit 3.14.0 schlug der Build unter Windows fehl, wenn Git das Theme mit Windows-Zeilenenden ausgecheckt hatte. Das ist behoben.

Danke an [vsrupeshkumar](https://github.com/vsrupeshkumar) für die Korrektur.

## Artikelkarten auf Websites in einem Unterordner

Liegt deine Website unter einem Pfad wie `example.org/blog/`, zeigte der `article`-Shortcode nichts an, wenn der Link diesen Pfad nicht enthielt. Du kannst ihn jetzt weglassen, und Links mit Pfad funktionieren weiterhin.

Prüfe vor dem Update einer solchen Website eines: Zwei Artikel, die sich gegenseitig einbetten, lassen den Build hängen. Auf Websites ohne Pfad war das schon so, jetzt kann es auch bei dir passieren.

Danke an [tiennm99](https://github.com/tiennm99) für die Korrektur.

## Kleinere Korrekturen

- Die Beschriftung des Hell/Dunkel-Schalters bleibt auf mehrsprachigen Websites in der Sprache der Seite.
- Die bengalische Fußzeile zeigt den Namen des Themes wieder an.
- Ein Ausfall von Ansible Galaxy lässt den Build von Websites mit mehreren `ansible`-Karten auf einer Seite nicht mehr fehlschlagen.

Der unterstützte Hugo-Bereich ist jetzt 0.170.0 bis 0.173.1.

## So aktualisierst du

Wenn du Blowfish als Hugo-Modul installiert hast:

```shell
hugo mod get -u
```

Wenn du es als Git-Submodul installiert hast:

```shell
git submodule update --remote --merge
```

Du kommst von Blowfish 2? Dann folge zuerst der [Upgrade-Anleitung]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Danke

Danke an [Timdebruijn](https://github.com/Timdebruijn), [twj-ink](https://github.com/twj-ink), [vsrupeshkumar](https://github.com/vsrupeshkumar), [tiennm99](https://github.com/tiennm99) und [ahugais](https://github.com/ahugais) für ihre Beiträge zu diesem Release, und an alle, die Probleme gemeldet und Änderungen geprüft haben.
