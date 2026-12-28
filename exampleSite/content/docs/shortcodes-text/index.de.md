---
title: "Shortcodes: Text und Hinweise"
weight: 62
draft: false
description: "Hinweise, Badges, Icons, Randnotizen und weitere Textstile."
featureimage: "images/v3/shortcodes-text.jpg"
slug: "shortcodes-text"
tags: ["shortcodes", "mermaid", "icon", "lead", "dokumentation"]
---

## Admonition

Admonitions ermöglichen es Ihnen, auffällige Hinweisboxen in Ihren Inhalt einzufügen.

Admonitions dienen einem ähnlichen Zweck wie der Alert-Shortcode, werden jedoch über Hugo-Render-Hooks implementiert. Der Hauptunterschied liegt in der Syntax: Admonitions verwenden Markdown-Syntax, was sie portabler über verschiedene Plattformen macht, während Shortcodes Hugo-spezifisch sind. Die Syntax ähnelt GitHub-Alerts:

```md
> [!TIP]
> Eine Admonition vom Typ Tip.

> [!TIP]+ Benutzerdefinierter Titel + eigenes Icon
> Eine einklappbare Admonition mit benutzerdefiniertem Titel.
{icon="twitter"}
```

> [!TIP]
> Eine Admonition vom Typ Tip.

> [!TIP]+ Benutzerdefinierter Titel + eigenes Icon
> Eine einklappbare Admonition mit benutzerdefiniertem Titel.
{icon="twitter"}

Das Alert-Zeichen (`+` oder `-`) ist optional, um zu steuern, ob die Admonition eingeklappt ist oder nicht. Beachten Sie, dass das Alert-Zeichen nur mit Obsidian kompatibel ist.

> [!INFO]- Unterstützte Typen
> Gültige Admonition-Typen umfassen [GitHub-Alert-Typen](https://github.blog/changelog/2023-12-14-new-markdown-extension-alerts-provide-distinctive-styling-for-significant-content/) und [Obsidian-Callout-Typen](https://help.obsidian.md/callouts). Die Typen sind nicht case-sensitiv.
>
> **GitHub-Typen:** `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`
> **Obsidian-Typen:** `note`, `abstract`, `info`, `todo`, `tip`, `success`, `question`, `warning`, `failure`, `danger`, `bug`, `example`, `quote`

> [!INFO]- Admonition anpassen
> Siehe die [Anleitung zur Anpassung von Admonition](https://github.com/nunocoracao/blowfish/blob/main/layouts/_default/_markup/render-blockquote.html).

## Alert

`alert` gibt seinen Inhalt als stilisierte Nachrichtenbox innerhalb Ihres Artikels aus. Es ist nützlich, um auf wichtige Informationen aufmerksam zu machen, die der Leser nicht übersehen sollte.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --- | --- |
| `icon` | **Optional.** Das Symbol, das auf der linken Seite angezeigt wird.<br>**Standard:** `triangle-exclamation` (Weitere Details zur Verwendung von Symbolen finden Sie im [Icon-Shortcode](#icon).) |
| `iconColor` | **Optional.** Die Farbe für das Symbol im einfachen CSS-Stil.<br>Kann entweder Hex-Werte (`#FFFFFF`) oder Farbnamen (`white`) sein<br>Standardmäßig basierend auf dem aktuellen Farbschema gewählt. |
| `cardColor` | **Optional.** Die Farbe für den Kartenhintergrund im einfachen CSS-Stil.<br>Kann entweder Hex-Werte (`#FFFFFF`) oder Farbnamen (`white`) sein<br>Standardmäßig basierend auf dem aktuellen Farbschema gewählt. |
| `textColor` | **Optional.** Die Farbe für den Text im einfachen CSS-Stil.<br>Kann entweder Hex-Werte (`#FFFFFF`) oder Farbnamen (`white`) sein<br>Standardmäßig basierend auf dem aktuellen Farbschema gewählt. |
<!-- prettier-ignore-end -->

Die Eingabe erfolgt in Markdown, sodass Sie sie nach Belieben formatieren können.

**Beispiel 1:** Keine Parameter

```md
{{</* alert */>}}
**Warnung!** Diese Aktion ist destruktiv!
{{</* /alert */>}}
```

{{< alert >}}
**Warnung!** Diese Aktion ist destruktiv!
{{< /alert >}}

**Beispiel 2:** Unbenannter Parameter

```md
{{</* alert "twitter" */>}}
Vergiss nicht, mir auf [Twitter](https://twitter.com/nunocoracao) zu folgen.
{{</* /alert */>}}
```

{{< alert "twitter" >}}
Vergiss nicht, mir auf [Twitter](https://twitter.com/nunocoracao) zu folgen.
{{< /alert >}}

**Beispiel 3:** Benannte Parameter

```md
{{</* alert icon="fire" cardColor="#e63946" iconColor="#1d3557" textColor="#f1faee" */>}}
Dies ist ein Fehler!
{{</* /alert */>}}
```

{{< alert icon="fire" cardColor="#e63946" iconColor="#1d3557" textColor="#f1faee" >}}
Dies ist ein Fehler!
{{< /alert >}}

## Badge

`badge` gibt eine stilisierte Badge-Komponente aus, die für die Anzeige von Metadaten nützlich ist.

**Beispiel:**

```md
{{</* badge */>}}
Neuer Artikel!
{{</* /badge */>}}
```

{{< badge >}}
Neuer Artikel!
{{< /badge >}}

## Email

Erstellt einen verschleierten Mailto-Link:

```md
{{</* email email="mailto:hello@test.com" text="text" subject="Reply to awesome article" */>}}
```

{{< email email="mailto:hello@test.com" text="text" subject="Reply to awesome article" >}}

## Icon

`icon` gibt ein SVG-Symbol aus und nimmt den Symbolnamen als einzigen Parameter. Das Symbol wird skaliert, um der aktuellen Textgröße zu entsprechen.

**Beispiel:**

```md
{{</* icon "github" */>}}
```

**Ausgabe:** {{< icon "github" >}}

Symbole werden mit Hugo-Pipelines gefüllt, was sie sehr flexibel macht. Blowfish enthält eine Reihe von integrierten Symbolen für soziale Netzwerke, Links und andere Zwecke. Auf der Seite [Symbol-Beispiele]({{< ref "samples/icons" >}}) finden Sie eine vollständige Liste der unterstützten Symbole.

Benutzerdefinierte Symbole können hinzugefügt werden, indem Sie Ihre eigenen Symbol-Assets im Verzeichnis `assets/icons/` Ihres Projekts bereitstellen. Das Symbol kann dann im Shortcode mit dem SVG-Dateinamen ohne die Erweiterung `.svg` referenziert werden.

Symbole können auch in Partials verwendet werden, indem Sie das [Icon-Partial]({{< ref "partials#icon" >}}) aufrufen.

## Keyword

Die `keyword`-Komponente kann verwendet werden, um bestimmte wichtige Wörter oder Phrasen visuell hervorzuheben, z.B. berufliche Fähigkeiten usw. Der `keywordList`-Shortcode kann verwendet werden, um mehrere `keyword`-Elemente zu gruppieren. Jedes Element kann die folgenden Eigenschaften haben.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung                             |
| --------- | --------------------------------------- |
| `icon`    | Optionales Symbol, das im Keyword verwendet werden soll |
<!-- prettier-ignore-end -->

Die Eingabe erfolgt in Markdown, sodass Sie sie nach Belieben formatieren können.

**Beispiel 1:**

```md
{{</* keyword */>}} *Super* Fähigkeit {{</* /keyword */>}}
```

{{< keyword >}} _Super_ Fähigkeit {{< /keyword >}}

**Beispiel 2:**

```md
{{</* keywordList */>}}
{{</* keyword icon="github" */>}} Lorem ipsum dolor. {{</* /keyword */>}}
{{</* keyword icon="code" */>}} **Wichtige** Fähigkeit {{</* /keyword */>}}
{{</* /keywordList */>}}

{{</* keyword */>}} *Eigenständige* Fähigkeit {{</* /keyword */>}}
```

{{< keywordList >}}
{{< keyword icon="github" >}} Lorem ipsum dolor {{< /keyword >}}
{{< keyword icon="code" >}} **Wichtige** Fähigkeit {{< /keyword >}}
{{< /keywordList >}}
{{< keyword >}} _Eigenständige_ Fähigkeit {{< /keyword >}}

## Lead

`lead` wird verwendet, um den Anfang eines Artikels hervorzuheben. Es kann verwendet werden, um eine Einleitung zu gestalten oder um auf eine wichtige Information aufmerksam zu machen. Wickeln Sie einfach jeden Markdown-Inhalt in den `lead`-Shortcode ein.

**Beispiel:**

```md
{{</* lead */>}}
Wenn das Leben dir Zitronen gibt, mach Limonade daraus.
{{</* /lead */>}}
```

{{< lead >}}
Wenn das Leben dir Zitronen gibt, mach Limonade daraus.
{{< /lead >}}

## LTR/RTL

`ltr` und `rtl` ermöglichen es Ihnen, Ihre Inhalte zu mischen. Viele Benutzer von RTL-Sprachen möchten Teile des Inhalts in LTR einfügen. Mit diesem Shortcode können Sie das tun, und durch die Verwendung von `%` als äußerstes Trennzeichen im Shortcode [Hugo-Shortcodes](https://gohugo.io/content-management/shortcodes/#shortcodes-with-markdown) wird jeder Markdown darin normal gerendert.

**Beispiel:**

```md
- Dies ist eine Markdown-Liste.
- Standardmäßig LTR-Richtung
{{%/* rtl */%}}
- هذه القائمة باللغة العربية
- من اليمين الى اليسار
{{%/* /rtl */%}}
```

- Dies ist eine Markdown-Liste.
- Standardmäßig LTR-Richtung
{{% rtl %}}
- هذه القائمة باللغة العربية
- من اليمين الى اليسار
{{% /rtl %}}

## Sidenote

`sidenote` versteckt eine Anmerkung hinter einer kleinen Schaltfläche im Text. Sie öffnet und schließt sich ohne JavaScript, funktioniert mit der Tastatur und wird in Klammern gedruckt.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --- | --- |
| `label` | Text der Schaltfläche, standardmäßig `+` |
<!-- prettier-ignore-end -->

**Beispiel:**

```md
Das Rezept ist älter, als es aussieht{{</* sidenote */>}}Es erschien zuerst in einem Kochbuch von *1747*.{{</* /sidenote */>}} und funktioniert noch immer.
```

Das Rezept ist älter, als es aussieht{{< sidenote >}}Es erschien zuerst in einem Kochbuch von *1747*.{{< /sidenote >}} und funktioniert noch immer.

## Swatches

`swatches` gibt eine Reihe von bis zu drei verschiedenen Farben aus, um Farbelelemente wie eine Farbpalette zu präsentieren. Dieser Shortcode nimmt die `HEX`-Codes jeder Farbe und erstellt die visuellen Elemente für jede.

**Beispiel**

```md
{{</* swatches "#64748b" "#3b82f6" "#06b6d4" */>}}
```

**Ausgabe**
{{< swatches "#64748b" "#3b82f6" "#06b6d4" >}}

## TypeIt

[TypeIt](https://www.typeitjs.com) ist das vielseitigste JavaScript-Tool zur Erstellung von Schreibmaschineneffekten auf dem Planeten. Mit einer einfachen Konfiguration können Sie einzelne oder mehrere Strings eingeben, die Zeilen umbrechen, sich gegenseitig löschen und ersetzen, und es kann sogar Strings mit komplexem HTML verarbeiten.

Blowfish implementiert eine Teilmenge der TypeIt-Funktionen mit einem `Shortcode`. Schreiben Sie Ihren Text innerhalb des `typeit`-Shortcodes und verwenden Sie die folgenden Parameter, um das gewünschte Verhalten zu konfigurieren.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --- | --- |
| `tag` | [String] `html`-Tag, das zum Rendern der Strings verwendet wird. |
| `classList` | [String] Liste von `css`-Klassen, die auf das `html`-Element angewendet werden sollen. |
| `initialString` | [String] Anfangsstring, der geschrieben erscheint und ersetzt wird. |
| `speed` | [number] Tippgeschwindigkeit, gemessen in Millisekunden zwischen jedem Schritt. |
| `lifeLike` | [boolean] Macht das Tipptempo unregelmäßig, als ob eine echte Person es tut. |
| `startDelay` | [number] Die Zeit, bevor das Plugin nach der Initialisierung mit dem Tippen beginnt. |
| `breakLines` | [boolean] Ob mehrere Strings übereinander gedruckt werden (true) oder ob sie gelöscht und voneinander ersetzt werden (false). |
| `waitUntilVisible` | [boolean] Bestimmt, ob die Instanz beim Laden beginnt oder erst, wenn das Zielelement im Viewport sichtbar wird. Standard ist `true` |
| `loop` | [boolean] Ob Ihre Strings nach Abschluss kontinuierlich wiederholt werden |

<!-- prettier-ignore-end -->

**Beispiel 1:**

```md
{{</* typeit */>}}
Lorem ipsum dolor sit amet
{{</* /typeit */>}}
```

{{< typeit >}}
Lorem ipsum dolor sit amet
{{< /typeit >}}

**Beispiel 2:**

```md
{{</* typeit
  tag=h1
  lifeLike=true
*/>}}
Lorem ipsum dolor sit amet,
consectetur adipiscing elit.
{{</* /typeit */>}}
```

{{< typeit
  tag=h1
  lifeLike=true
>}}
Lorem ipsum dolor sit amet,
consectetur adipiscing elit.
{{< /typeit >}}

**Beispiel 3:**

```md
{{</* typeit
  tag=h3
  speed=50
  breakLines=false
  loop=true
*/>}}
"Ehrlich gesagt, meine Liebe, das ist mir egal." Vom Winde verweht (1939)
"Ich werde ihm ein Angebot machen, das er nicht ablehnen kann." Der Pate (1972)
"Toto, ich habe das Gefühl, wir sind nicht mehr in Kansas." Der Zauberer von Oz (1939)
{{</* /typeit */>}}
```

{{< typeit
  tag=h3
  speed=50
  breakLines=false
  loop=true
>}}
"Frankly, my dear, I don't give a damn." Gone with the Wind (1939)
"I'm gonna make him an offer he can't refuse." The Godfather (1972)
"Toto, I've a feeling we're not in Kansas anymore." The Wizard of Oz (1939)
{{< /typeit >}}
