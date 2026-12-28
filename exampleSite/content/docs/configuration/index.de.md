---
title: "Konfiguration"
weight: 40
draft: false
description: "Alle in Blowfish verfügbaren Konfigurationsvariablen."
featureimage: "images/v3/configuration-system.png"
slug: "configuration"
tags: ["konfiguration", "dokumentation"]
series: ["Dokumentation"]
series_order: 4
---

Blowfish ist ein hochgradig anpassbares Theme und nutzt einige der neuesten Hugo-Funktionen, um die Konfiguration zu vereinfachen.

Das Theme wird mit einer Standardkonfiguration geliefert, die Sie mit einem einfachen Blog oder einer statischen Website zum Laufen bringt.

{{< alert "wand-magic-sparkles" >}}
Arbeitest du mit einem KI-Coding-Agent? Blowfish enthält einen **Agent-Skill**, der Agents wie Claude Code beibringt, das Theme zu installieren, zu konfigurieren und damit zu arbeiten — die Einrichtung ist auf der [Installationsseite]({{< ref "docs/installation" >}}) beschrieben.
{{< /alert >}}

> Die mit dem Theme gelieferten Konfigurationsdateien werden im TOML-Format bereitgestellt, da dies die Standard-Hugo-Syntax ist. Sie können Ihre Konfiguration bei Bedarf in YAML oder JSON konvertieren.

Die Standard-Theme-Konfiguration ist in jeder Datei dokumentiert, sodass Sie die Einstellungen frei an Ihre Bedürfnisse anpassen können.

{{< alert >}}
Wie in den [Installationsanweisungen]({{< ref "/docs/installation#theme-konfigurationsdateien-einrichten" >}}) beschrieben, sollten Sie Ihre Theme-Konfiguration anpassen, indem Sie die Dateien im Ordner `config/_default/` Ihres Hugo-Projekts ändern und die Datei `hugo.toml` im Projektstammverzeichnis löschen.
{{< /alert >}}

## Website-Konfiguration

Standard-Hugo-Konfigurationsvariablen werden im gesamten Theme berücksichtigt, es gibt jedoch einige spezifische Dinge, die für die beste Erfahrung konfiguriert werden sollten.

Die Website-Konfiguration wird über die Datei `config/_default/hugo.toml` verwaltet. Die folgende Tabelle zeigt alle Einstellungen, die Blowfish nutzt.

Beachten Sie, dass die in dieser Tabelle angegebenen Variablennamen die Punktnotation verwenden, um die TOML-Datenstruktur zu vereinfachen (d.h. `outputs.home` bezieht sich auf `[outputs] home`).

<!-- prettier-ignore-start -->
| Name | Standard | Beschreibung |
| --- | --- | --- |
| `theme` | `"blowfish"` | Bei Verwendung von Hugo-Modulen sollte dieser Konfigurationswert entfernt werden. Für alle anderen Installationstypen muss dies auf `blowfish` gesetzt werden, damit das Theme funktioniert. |
| `baseURL` | _Nicht gesetzt_ | Die URL zum Stammverzeichnis der Website. |
| `defaultContentLanguage` | `"en"` | Dieser Wert bestimmt die Standardsprache der Theme-Komponenten und Inhalte. Siehe den Abschnitt [Sprache und i18n](#sprache-und-i18n) unten für unterstützte Sprachcodes. |
| `enableRobotsTXT` | `true` | Wenn aktiviert, wird eine `robots.txt`-Datei im Website-Stammverzeichnis erstellt, die Suchmaschinen das Crawlen der gesamten Website ermöglicht. Wenn Sie Ihre eigene vorgefertigte `robots.txt` bereitstellen möchten, setzen Sie dies auf `false` und platzieren Sie Ihre Datei im `static`-Verzeichnis. Für vollständige Kontrolle können Sie ein [benutzerdefiniertes Layout]({{< ref "content-examples#benutzerdefinierte-layouts" >}}) bereitstellen, um diese Datei zu generieren. |
| `pagination.pagerSize` | `10` | Die Anzahl der Artikel, die auf jeder Seite der Artikelliste angezeigt werden. |
| `summaryLength` | `0` | Die Anzahl der Wörter, die zur Generierung der Artikelzusammenfassung verwendet werden, wenn keine im [Front Matter]({{< ref "front-matter" >}}) angegeben ist. Ein Wert von `0` verwendet den ersten Satz. Dieser Wert hat keine Auswirkung, wenn Zusammenfassungen ausgeblendet sind. |
| `outputs.home` | `["HTML", "RSS", "JSON"]` | Die für die Website generierten Ausgabeformate. Blowfish benötigt HTML, RSS und JSON, damit alle Theme-Komponenten korrekt funktionieren. |
| `permalinks` | _Nicht gesetzt_ | Siehe die [Hugo-Dokumentation](https://gohugo.io/configuration/permalinks/) für die Permalink-Konfiguration. |
| `taxonomies` | _Nicht gesetzt_ | Siehe den Abschnitt [Inhalte organisieren]({{< ref "getting-started#inhalte-organisieren" >}}) für die Taxonomie-Konfiguration. |
<!-- prettier-ignore-end -->

## Thumbnails

Blowfish wurde so entwickelt, dass es einfach ist, visuelle Unterstützung zu Ihren Artikeln hinzuzufügen. Wenn Sie mit der Hugo-Artikelstruktur vertraut sind, müssen Sie nur eine Bilddatei (fast alle Formate werden unterstützt, aber wir empfehlen `.png` oder `.jpg`) in Ihrem Artikelordner platzieren, die mit `feature*` beginnt. Das ist alles, Blowfish kann dann das Bild sowohl als Thumbnail innerhalb Ihrer Website als auch für <a target="_blank" href="https://oembed.com/">oEmbed</a>-Karten auf sozialen Plattformen verwenden.

[Hier]({{< ref "thumbnails" >}}) finden Sie auch einen Leitfaden mit mehr Informationen und ein [Beispiel]({{< ref "thumbnail_sample" >}}), wenn Sie sehen möchten, wie Sie es machen können.

## Sprache und i18n

Blowfish ist für vollständig mehrsprachige Websites optimiert und Theme-Assets sind standardmäßig in mehrere Sprachen übersetzt. Die Sprachkonfiguration ermöglicht es Ihnen, mehrere Versionen Ihres Inhalts zu generieren, um Ihren Besuchern ein angepasstes Erlebnis in ihrer Muttersprache zu bieten.

Das Theme unterstützt derzeit standardmäßig die folgenden Sprachen:

| Sprache | Code |
| --- | --- |
| Arabisch | `ar` |
| Baskisch | `eu` |
| Bulgarisch | `bg` |
| Bengali | `bn` |
| Katalanisch | `ca` |
| Tschechisch | `cs` |
| Dänisch | `da` |
| Deutsch | `de` |
| Englisch | `en` |
| Esperanto | `eo` |
| Spanisch (Spanien) | `es` |
| Schwedisch | `sv` |
| Finnisch | `fi` |
| Französisch | `fr` |
| Galizisch | `gl` |
| Hebräisch | `he` |
| Kroatisch | `hr` |
| Ungarisch | `hu` |
| Indonesisch | `id` |
| Italienisch | `it` |
| Japanisch | `ja` |
| Koreanisch | `ko` |
| Norwegisch (Bokmål) | `nb` |
| Niederländisch | `nl` |
| Persisch | `fa` |
| Polnisch | `pl` |
| Portugiesisch (Brasilien) | `pt-br` |
| Portugiesisch (Portugal) | `pt-pt` |
| Rumänisch | `ro` |
| Russisch | `ru` |
| Thai | `th` |
| Türkisch | `tr` |
| Ukrainisch | `uk` |
| Vietnamesisch | `vi` |
| Vereinfachtes Chinesisch (China) | `zh-cn` |
| Traditionelles Chinesisch (Taiwan) | `zh-tw` |

Die Standardübersetzungen können überschrieben werden, indem Sie eine benutzerdefinierte Datei in `i18n/[code].yaml` erstellen, die die Übersetzungsstrings enthält. Sie können diese Methode auch verwenden, um neue Sprachen hinzuzufügen. Wenn Sie eine neue Übersetzung mit der Community teilen möchten, [öffnen Sie bitte einen Pull Request](https://github.com/nunocoracao/blowfish/pulls).

### Zitate auf der 404-Seite

Die 404-Seite zeigt ein zufälliges Filmzitat in der aktiven Sprache der Website. Sie können die mitgelieferten Zitate ersetzen, indem Sie Ihrer Website eine Datei `data/quotes404.json` hinzufügen. Jeder Eintrag benötigt `line` und `source`; mit `lang` legen Sie die Sprache fest. Sprachcodes können vollständige Codes wie `pt-PT` oder Basiscodes wie `pt` sein. Zitate ohne `lang` werden aus Gründen der Abwärtskompatibilität als Englisch behandelt.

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

Blowfish sucht zuerst nach einer exakten Übereinstimmung der Sprache, dann nach der Basissprache und schließlich nach Englisch. Ist nichts davon verfügbar, wird ein beliebiges konfiguriertes Zitat ausgewählt.

### Konfiguration

Um so flexibel wie möglich zu sein, muss für jede Sprache auf der Website eine Sprachkonfigurationsdatei erstellt werden. Standardmäßig enthält Blowfish eine englische Sprachkonfiguration unter `config/_default/languages.en.toml`.

Die Standarddatei kann als Vorlage verwendet werden, um zusätzliche Sprachen zu erstellen, oder umbenannt werden, wenn Sie Ihre Website in einer anderen Sprache als Englisch verfassen möchten. Benennen Sie die Datei einfach im Format `languages.[language-code].toml`.

{{< alert >}}
**Hinweis:** Stellen Sie sicher, dass der Parameter `defaultContentLanguage` in der [Website-Konfiguration](#website-konfiguration) mit dem Sprachcode in Ihrem Sprachkonfigurationsdateinamen übereinstimmt.
{{< /alert >}}

#### Global

<!-- prettier-ignore-start -->
| Name | Standard | Beschreibung |
| --- | --- | --- |
| `locale` | `"en"` | Der Hugo-Sprachcode für diese Datei. Es kann eine Hauptsprache (z. B. `en`) oder eine Untervariante (z. B. `en-au`) sein und sollte mit dem Sprachcode im Dateinamen übereinstimmen. Hugo erwartet diesen Wert immer in Kleinbuchstaben. Für korrekte HTML-Konformität setzen Sie den Parameter `isoCode`, bei dem Groß- und Kleinschreibung beachtet wird. |
| `label` | `"English"` | Der Name der Sprache. |
| `weight` | `1` | Die Gewichtung bestimmt die Reihenfolge der Sprachen beim Erstellen mehrsprachiger Websites. |
| `title` | `"Blowfish"` | Der Titel der Website. Er wird im Header und Footer der Website angezeigt. |
<!-- prettier-ignore-end -->

#### Parameter

<!-- prettier-ignore-start -->
| Name | Standard | Beschreibung |
| --- | --- | --- |
| `params.displayName` | `"EN"` | Der Name, mit dem die Sprache auf der Website angezeigt wird. |
| `params.isoCode` | `"en"` | Der ISO-Sprachcode für die HTML-Metadaten. Es kann eine Hauptsprache (z. B. `en`) oder eine Untervariante (z. B. `en-AU`) sein. |
| `params.rtl` | `false` | Ob es sich um eine RTL-Sprache handelt. Setzen Sie den Wert auf `true`, um Inhalte von rechts nach links anzuordnen. Blowfish unterstützt die gleichzeitige Verwendung von RTL- und LTR-Sprachen vollständig und passt sich dynamisch an beide an. |
| `params.dateFormat` | `"2 January 2006"` | Wie Datumsangaben in dieser Sprache formatiert werden. Siehe die [Hugo-Dokumentation](https://gohugo.io/functions/time/format/#layout-string) für zulässige Formate. |
| `params.logo` | _Nicht gesetzt_ | Der relative Pfad zur Logodatei der Website innerhalb des Ordners `assets/`. Die Logodatei sollte in doppelter Auflösung (2x) bereitgestellt werden und kann beliebige Bildmaße haben. |
| `params.secondaryLogo` | _Nicht gesetzt_ | Der relative Pfad zur zweiten Logodatei der Website innerhalb des Ordners `assets/`. Die Logodatei sollte in doppelter Auflösung (2x) bereitgestellt werden und kann beliebige Bildmaße haben. Sie sollte ein zu `logo` invertiertes bzw. kontrastierendes Farbschema haben. Wenn gesetzt, wird dieses Logo angezeigt, sobald Besucher vom Modus `defaultAppearance` wegwechseln. |
| `params.description` | _Nicht gesetzt_ | Die Beschreibung der Website. Sie wird in den Website-Metadaten verwendet. |
| `params.copyright` | _Nicht gesetzt_ | Ein Markdown-String für den Copyright-Hinweis im Footer. Er kann den Platzhalter { year } enthalten, um das aktuelle Jahr dynamisch einzufügen. Wenn keiner angegeben ist, generiert Blowfish automatisch einen Copyright-Hinweis aus dem `title` der Website. |

<!-- prettier-ignore-end -->

##### Autor

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `params.author.name` | _Nicht gesetzt_ | Der Name des Autors. Er wird in Artikelfußzeilen angezeigt sowie auf der Homepage, wenn das Profil-Layout verwendet wird. |
| `params.author.email` | _Nicht gesetzt_ | Die E-Mail-Adresse des Autors. Sie wird verwendet, wenn die Funktion zum Antworten per E-Mail aktiviert ist. |
| `params.author.image` | _Nicht gesetzt_ | Pfad zur Bilddatei des Autors. Das Bild sollte ein Seitenverhältnis von 1:1 haben. Es kann im Ordner `assets/` der Website liegen oder eine externe URL sein. |
| `params.author.imageQuality` | `96` | Das Autorenbild wird als Bild in hoher Qualität behandelt, um Artefakte auf der Startseite zu minimieren. Wertebereich 1-100. |
| `params.author.headline` | _Nicht gesetzt_ | Ein Markdown-String mit der Überschrift des Autors. Sie wird auf der Profil-Homepage unter dem Namen des Autors angezeigt. |
| `params.author.bio` | _Nicht gesetzt_ | Ein Markdown-String mit der Biografie des Autors. Sie wird in Artikelfußzeilen angezeigt. |
| `params.author.links` | _Nicht gesetzt_ | Die Links, die neben den Angaben zum Autor angezeigt werden. Die Konfigurationsdatei enthält Beispiellinks, die Sie einfach einkommentieren können. Die Links erscheinen in der Reihenfolge, in der sie im Array stehen. Eigene Links können Sie hinzufügen, indem Sie passende SVG-Icons in `assets/icons/` bereitstellen. |
<!-- prettier-ignore-end -->

### Clientseitige Sprachweiterleitung

Blowfish kann Besucher optional vollständig im Browser zu einer passenden übersetzten Seite weiterleiten. Die Funktion ist standardmäßig deaktiviert, benötigt keine serverseitige Komponente und merkt sich die im vorhandenen Sprachmenü getroffene Auswahl in `localStorage` statt in Cookies.

Wenn sie aktiviert ist, wird die Weiterleitung nach Browsersprache standardmäßig nur auf Homepages ausgeführt. Passt keine der Browsersprachen des Besuchers zu einer verfügbaren Übersetzung, kann Blowfish zu `fallbackLanguage` weiterleiten, sofern diese Übersetzung existiert. Ist `fallbackLanguage` nicht gesetzt, verwendet Blowfish Hugos Standard-Inhaltssprache. Eine manuell im Menü gewählte Sprache wird gespeichert und bei späteren Besuchen bevorzugt, wenn die aktuelle Seite eine passende übersetzte URL hat.

```toml
[languageRedirect]
  enabled = false
  storageKey = "blowfish_preferred_language"
  # fallbackLanguage = "en"
  browserRedirectHomeOnly = true
  storedLanguageRedirect = true
```

### Menüs

Blowfish unterstützt auch sprachspezifische Menükonfigurationen. Die Menü-Konfigurationsdateien folgen demselben Namensformat wie die Sprachdateien. Geben Sie einfach den Sprachcode im Dateinamen an, damit Hugo weiß, zu welcher Sprache die Datei gehört.

Menü-Konfigurationsdateien werden im Format `menus.[language-code].toml` benannt. Stellen Sie immer sicher, dass der in der Menükonfiguration verwendete Sprachcode mit der Sprachkonfiguration übereinstimmt.

Der Abschnitt [Erste Schritte]({{< ref "getting-started#menüs" >}}) erklärt den Aufbau dieser Datei genauer. Weitere Konfigurationsbeispiele finden Sie in der [Hugo-Dokumentation zu Menüs](https://gohugo.io/content-management/menus/).

## Theme-Parameter

Blowfish bietet eine große Anzahl von Konfigurationsparametern, die steuern, wie das Theme funktioniert. Die folgende Tabelle zeigt alle verfügbaren Parameter der Datei `config/_default/params.toml`.

Viele der Artikel-Standardeinstellungen können auf Artikelebene überschrieben werden, indem sie im Front Matter angegeben werden. Weitere Details finden Sie im Abschnitt [Front Matter]({{< ref "front-matter" >}}).

<!-- prettier-ignore-start -->

### Global

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `colorScheme` | `"blowfish"` | Das zu verwendende Farbschema des Themes. Gültige Werte sind `blowfish` (Standard), `avocado`, `burufugu`, `fire`, `ocean`, `forest`, `princess`, `neon`, `bloody`, `terminal`, `marvel`, `noir`, `autumn`, `congo`, `slate`, `github` und `one-light`. Weitere Details finden Sie im Abschnitt [Farbschemata]({{< ref "getting-started#farbschemata" >}}). |
| `defaultAppearance` | `"light"` | Das Standard-Erscheinungsbild des Themes, entweder `light` oder `dark`. |
| `autoSwitchAppearance` | `true` | Ob das Erscheinungsbild automatisch anhand der Betriebssystemeinstellung des Besuchers wechselt. Setzen Sie den Wert auf `false`, damit die Website immer `defaultAppearance` verwendet. |
| `enableA11y` | `false` | Ob die Schaltfläche für Barrierefreiheit aktiviert wird. |
| `enableSearch` | `true` | Ob die Website-Suche aktiviert ist. Setzen Sie den Wert auf `true`, um die Suchfunktion zu aktivieren. Beachten Sie, dass die Suche von der korrekten Einstellung `outputs.home` in der [Website-Konfiguration](#website-konfiguration) abhängt. Um stattdessen mit Hugos eigenem Index zu suchen, der in kleinen Teilen lädt und sich für große Websites eignet, setzen Sie `enable = true` unter `[search]` in `hugo.toml`. Dies benötigt Hugo 0.173 oder neuer, ist in Hugo noch experimentell und durchsucht nur die aktuelle Sprache. Seiten mit `excludeFromSearch` erscheinen nicht in den Ergebnissen, ihr Text bleibt aber in den Indexdateien. |
| `requireConsent` | `false` | Hält Analytics und Firebase zurück, bis der Leser zustimmt. Siehe [Einwilligung einholen]({{< ref "partials#einwilligung-einholen" >}}). |
| `enableCodeCopy` | `false` | Ob Schaltflächen zum Kopieren in die Zwischenablage für `<code>`-Blöcke aktiviert sind. Der Parameter `highlight.noClasses` muss auf `false` gesetzt sein, damit das Kopieren von Code korrekt funktioniert. Mehr dazu unter [Weitere Konfigurationsdateien](#weitere-konfigurationsdateien) unten. |
| `enableStructuredBreadcrumbs` | `false` | Ob eine [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) für SEO hinzugefügt wird. Aktivieren Sie dies NICHT, wenn Ihr Inhaltspfad nicht mit der URL übereinstimmt, also bei komplexen [URL-Einstellungen](https://gohugo.io/content-management/urls/). |
| `enableStyledScrollbar` | `true` | Ob die gestaltete Scrollleiste über tailwind-scrollbar aktiviert wird. Setzen Sie den Wert auf `false`, um die Standard-Scrollleiste des Browsers zu verwenden. |
| `replyByEmail` | `false` | Ob nach dem Beitrag der Link zum Antworten per E-Mail aktiviert ist. Der Parameter `params.author.email` in `config/_default/languages.en.toml` muss gesetzt sein. |
| `forgejoDefaultServer` | `"https://codeberg.org"` | Der Standardwert des Parameters `server` für den Shortcode `forgejo`. |
| `giteaDefaultServer` | `"https://git.fsfe.org"` | Der Standardwert des Parameters `server` für den Shortcode `gitea`. |
| `mainSections` | _Nicht gesetzt_ | Die Bereiche, die in der Liste der neuesten Artikel angezeigt werden sollen. Wenn nicht angegeben, wird der Bereich mit den meisten Artikeln verwendet. |
| `showViews` | _Nicht gesetzt_ | Ob Aufrufe von Artikeln und Listen angezeigt werden. Dies erfordert eine aktivierte Firebase-Integration, siehe unten. |
| `showLikes` | _Nicht gesetzt_ | Ob Likes von Artikeln und Listen angezeigt werden. Dies erfordert eine aktivierte Firebase-Integration, siehe unten. |
| `robots` | _Nicht gesetzt_ | String, der angibt, wie Robots Ihre Website behandeln sollen. Wenn gesetzt, wird er im Seitenkopf ausgegeben. Siehe [Googles Dokumentation](https://developers.google.com/search/docs/advanced/robots/robots_meta_tag#directives) für gültige Werte. |
| `seo.metaDescriptionOrder` | `["summary", "description", "site"]` | Legt die Fallback-Reihenfolge für die HTML-Meta-Beschreibung fest. Gültige Werte sind `summary`, `description` und `site`. Verwenden Sie `["description", "summary", "site"]`, wenn die `description` aus dem Front Matter Vorrang vor `summary` haben soll. |
| `seo.disableTitleSuffix` | `false` | Entfernt das Suffix mit dem Website-Titel (` · Site Title`) aus dem HTML-`<title>` und dem `<meta name="title">` aller Seiten außer der Homepage, sodass nur der Seitentitel bleibt. |
| `disableImageZoom` | `false` | Deaktiviert die Bild-Zoom-Funktion für alle Bilder der Website. |
| `disableImageOptimization` | `false` | Deaktiviert die Größenanpassung und Optimierung für alle Bilder der Website, außer für Bilder in Markdown-Syntax (`![](image.jpg)`). |
| `disableImageOptimizationMD` | `false` | Deaktiviert die Größenanpassung und Optimierung nur für Bilder in Markdown-Syntax (`![](image.jpg)`). |
| `enableWebP` | `true` | Konvertiert in der Größe angepasste JPEG-, PNG-, TIFF- und BMP-Bilder in WebP. Setzen Sie den Wert auf `false`, um das Originalformat beizubehalten. |
| `backgroundImageWidth` | `1200` | Breite (in Pixeln), auf die Hintergrundbilder skaliert werden. |
| `disableTextInHeader` | `false` | Deaktiviert Text im Header, nützlich für Header mit Logo. |
| `defaultBackgroundImage` | _Nicht gesetzt_ | Standard-Hintergrundbild sowohl für das Homepage-Layout `background` als auch für den Hero-Stil `background`. |
| `backgroundCanvas` | `false` | Wenn `true`, wird `defaultBackgroundImage` als fester Hintergrund über den gesamten Viewport hinter jeder Seite angezeigt. Seiten, deren Hero einen eigenen festen Hintergrund zeichnet (zum Beispiel der Hero-Stil `background` mit einem Feature-Bild), unterdrücken diesen Hintergrund automatisch. Heros greifen nicht mehr auf `defaultBackgroundImage` zurück, da das Bild bereits im Hintergrund zu sehen ist. |
| `defaultFeaturedImage` | _Nicht gesetzt_ | Standard-Hintergrundbild für alle `featured`-Bilder in Artikeln, wird von einem lokalen `featured`-Bild überschrieben. |
| `defaultSocialImage` | _Nicht gesetzt_ | Standardbild für das Teilen in sozialen Medien (Open Graph und Twitter). Wird von einem lokalen `feature`-Bild überschrieben. |
| `hotlinkFeatureImage` | `false` | Bindet externe Bilder in Feature-Bildern und Artikelkarten per Hotlink ein. Diese Bilder werden nicht von Hugo verarbeitet. |
| `imagePosition` | _Nicht gesetzt_ | Setzt die Position des Standardbildes mit dem `object-position`-Attribut. Gültige Werte sind wie in der [MDN-Dokumentation](https://developer.mozilla.org/en-US/docs/Web/CSS/object-position#try_it) angegeben. |
| `imageFit` | `cover` | Wie das Hero-Bild seinen Rahmen füllt. `cover` beschneidet das Bild, `contain` zeigt das ganze Bild. |
| `thumbnailAspectRatio` | `"1.5"` | Seitenverhältnis der Thumbnails in Karten, als Zahl. Zum Beispiel `"1.0"` für Quadrate oder `"1.777"` für 16:9. |
| `imagePositionFeature` | `imagePosition` | Wie `imagePosition`, für Thumbnails in Listen und Karten. |
| `imageFitFeature` | `cover` | Wie `imageFit`, für Thumbnails in Listen und Karten. |
| `highlightCurrentMenuArea` | _Nicht gesetzt_ | Markiert Einträge im Hauptmenü, wenn sie ausgewählt sind. |
| `smartTOC` | _Nicht gesetzt_ | Aktiviert das intelligente Inhaltsverzeichnis, bei dem die gerade sichtbaren Einträge hervorgehoben werden. |
| `smartTOCHideUnfocusedChildren` | _Nicht gesetzt_ | Wenn das intelligente Inhaltsverzeichnis aktiviert ist, werden tiefere Ebenen ausgeblendet, solange sie nicht im Fokus sind. |
| `fingerprintAlgorithm` | `"sha512"` | Hash-Algorithmus für das Fingerprinting von CSS- und JS-Dateien, um Probleme mit dem Browser-Cache zu vermeiden. Gültige Werte sind `sha512` (Standard), `sha384` und `sha256`. |
| `inlineCSS` | `false` | Schreibt das Stylesheet in ein `<style>`-Element im `<head>`, statt es zu verlinken, und spart so eine Anfrage, die das Rendern blockiert. Dafür wird jede Seite größer und das CSS wird nicht mehr seitenübergreifend zwischengespeichert. Eine Content Security Policy muss Inline-Styles erlauben, und relative `url()`-Pfade in `custom.css` werden relativ zur Seite aufgelöst. `appearance.js` blockiert weiterhin absichtlich: Würde es verzögert geladen, blitzte kurz das falsche Farbschema auf. |
| `languageRedirect.enabled` | `false` | Aktiviert clientseitige Sprachweiterleitungen für mehrsprachige Websites. Aus Gründen der Abwärtskompatibilität standardmäßig deaktiviert. |
| `languageRedirect.storageKey` | `"blowfish_preferred_language"` | Der `localStorage`-Schlüssel, unter dem die manuelle Auswahl im Sprachmenü gespeichert wird. |
| `languageRedirect.fallbackLanguage` | Hugos Standard-Inhaltssprache | Sprache, zu der weitergeleitet wird, wenn keine Browsersprache passt und es für die aktuelle Seite eine Übersetzung in dieser Sprache gibt. |
| `languageRedirect.browserRedirectHomeOnly` | `true` | Beschränkt Weiterleitungen nach Browsersprache auf die Homepage der Standardsprache, damit Besucher nicht überrascht werden, die einen direkten Link öffnen, auch einen Link zur Homepage einer anderen Sprache. |
| `languageRedirect.storedLanguageRedirect` | `true` | Erlaubt, dass eine gespeicherte manuelle Sprachauswahl übersetzte Seiten weiterleitet, wenn eine passende Übersetzung vorhanden ist. |

### Header

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `header.layout` | `"basic"` | Legt den Header für die gesamte Website fest. Unterstützte Werte sind `basic`, `fixed`, `fixed-fill`, `fixed-fill-blur`, `fixed-gradient` und `floating`. |
| `header.mobileMenuStyle` | `"fullscreen"` | Legt die Darstellung des mobilen Menüs fest. Setzen Sie den Wert auf `"dropdown"` für ein kompaktes Menü direkt unter dem Header. |

### Footer

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `footer.showMenu` | `true` | Zeigt das Footer-Menü an oder blendet es aus. Es kann im Abschnitt `[[footer]]` der Datei `config/_default/menus.en.toml` konfiguriert werden. |
| `footer.showCopyright` | `true` | Ob der Copyright-Hinweis im Footer der Website angezeigt wird. Der Text selbst kann über den Parameter `copyright` in der [Sprachkonfiguration](#sprache-und-i18n) angepasst werden. |
| `footer.showThemeAttribution` | `true` | Ob der Hinweis „powered by“ auf das Theme im Footer der Website angezeigt wird. Wenn Sie ihn deaktivieren, erwägen Sie bitte, das Theme an anderer Stelle auf Ihrer Website zu nennen (zum Beispiel auf Ihrer Über-mich-Seite). |
| `footer.showAppearanceSwitcher` | `true` | Ob der Umschalter für das Erscheinungsbild im Footer der Website angezeigt wird. Die Einstellung des Besuchers wird im Local Storage des Browsers gespeichert. |
| `footer.showScrollToTop` | `true` | Wenn auf `true` gesetzt, wird der Pfeil zum Zurückspringen an den Seitenanfang angezeigt. |

### Homepage

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `homepage.layout` | `"profile"` | Das Layout der Homepage. Gültige Werte sind `page`, `profile`, `hero`, `card`, `background`, `landing`, `editorial` oder `custom`. Bei `custom` müssen Sie Ihr eigenes Layout bereitstellen, indem Sie die Datei `/layouts/partials/home/custom.html` erstellen. Weitere Details finden Sie im Abschnitt [Homepage-Layout]({{< ref "homepage-layout" >}}). |
| `homepage.layoutSwitcher` | `false` | Zeigt einen interaktiven Umschalter an, der die integrierten Homepage-Layouts direkt auf der Seite als Vorschau darstellt. Gedacht für Demos und Design-Reviews, da er jedes Vorschau-Layout rendert. |
| `homepage.homepageImage` | _Nicht gesetzt_ | Bild für die Layouts `hero` und `card`. Kann ein lokales Bild aus dem Asset-Verzeichnis oder eine externe Bild-URL sein. Weitere Details finden Sie im Abschnitt [Homepage-Layout]({{< ref "homepage-layout" >}}). |
| `homepage.showRecent` | `false` | Ob die Liste der neuesten Artikel auf der Homepage angezeigt wird. |
| `homepage.showRecentItems` | 5 | Wie viele Artikel angezeigt werden, wenn `showRecent` auf `true` gesetzt ist. Bei 0 oder ohne Angabe werden standardmäßig 5 Artikel angezeigt. |
| `homepage.showMoreLink` | `false` | Ob am Ende Ihrer Beiträge ein „Mehr anzeigen“-Link erscheint, der zu einem festgelegten Ziel führt. |
| `homepage.showMoreLinkDest` | `/posts/` | Das Ziel der „Mehr anzeigen“-Schaltfläche. |
| `homepage.cardView` | `false` | Zeigt die neuesten Artikel als Kartengalerie an. |
| `homepage.cardViewScreenWidth` | `false` | Verbreitert die Kartengalerie der neuesten Artikel auf die gesamte verfügbare Breite. |
| `homepage.magazineView` | `false` | Zeigt einen großen Leitartikel, gefolgt von einem Kartenraster. Hat Vorrang vor `cardView`; Jahre werden nicht gruppiert. |
| `homepage.showRecentTitle` | `true` | Zeigt die Überschrift über den neuesten Artikeln an. Wenn deaktiviert, wird sie von Screenreadern trotzdem vorgelesen. |
| `homepage.layoutBackgroundBlur` | `false` | Lässt das Hintergrundbild im Homepage-Layout beim Scrollen verschwimmen. |
| `homepage.disableHeroImageFilter` | `false` | Deaktiviert den Bildfilter auf dem Hintergrund der Homepage. |

### Artikel

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `article.showDate` | `true` | Ob das Artikeldatum angezeigt wird. |
| `article.showViews` | `false` | Ob Artikelaufrufe angezeigt werden. Dies erfordert eine aktivierte Firebase-Integration, siehe unten. |
| `article.showLikes` | `false` | Ob Artikel-Likes angezeigt werden. Dies erfordert eine aktivierte Firebase-Integration, siehe unten. |
| `article.showDateOnlyInArticle` | `false` | Zeigt das Datum im Artikel an, auch wenn es in Artikellisten und Karten nicht angezeigt wird. |
| `article.showDateUpdated` | `false` | Ob das Datum angezeigt wird, an dem Artikel aktualisiert wurden. |
| `article.showAuthor` | `true` | Ob die Autorenbox in der Artikelfußzeile angezeigt wird. |
| `article.showAuthorBottom` | `false` | Autorenboxen werden am unteren Rand jeder Seite statt oben angezeigt. |
| `article.showHero` | `false` | Ob das Thumbnail-Bild als Hero-Bild innerhalb jeder Artikelseite angezeigt wird. |
| `article.heroStyle` | _Nicht gesetzt_ | Stil zur Anzeige des Hero-Bildes, gültige Optionen sind: `basic`, `big`, `background`, `thumbAndBackground`. Nur wirksam, wenn `article.showHero = true`. |
| `article.layoutBackgroundBlur` | `true` | Lässt das Hintergrundbild im Artikel-heroStyle `background` beim Scrollen verschwimmen. Wird nur verwendet, wenn `heroStyle` gleich `background` oder `thumbAndBackground` ist. |
| `article.layoutBackgroundBlurStyle` | `fade` | Gültige Optionen sind `fade` (das Hero-Bild wird beim Scrollen ausgeblendet) oder `classic` (eine unscharfe Fläche bleibt fest hinter der ganzen Seite). Wird nur verwendet, wenn `heroStyle` gleich `background` ist und `layoutBackgroundBlur` aktiviert ist. |
| `article.layoutBackgroundHeaderSpace` | `true` | Fügt Abstand zwischen Header und Body hinzu. Wird nur verwendet, wenn `heroStyle` gleich `background` ist. |
| `article.contentWidth` | `prose` | Breite des Artikeltexts. Gültige Optionen sind: `prose` (angenehme Lesebreite), `wide`, `full`. |
| `article.contentAlign` | `center` | Position des Artikeltexts auf Seiten ohne Inhaltsverzeichnis. Gültige Optionen sind: `center`, `start`. |
| `article.showBreadcrumbs` | `false` | Ob Breadcrumbs im Artikel-Header angezeigt werden. |
| `article.showDraftLabel` | `true` | Ob die Entwurfskennzeichnung neben Artikeln angezeigt wird, wenn die Website mit `--buildDrafts` erstellt wird. |
| `article.showEdit` | `false` | Ob der Link zum Bearbeiten des Artikelinhalts angezeigt werden soll. |
| `article.editURL` | _Nicht gesetzt_ | Wenn `article.showEdit` aktiv ist, die URL für den Bearbeitungslink. |
| `article.editAppendPath` | `true` | Wenn `article.showEdit` aktiv ist, ob der Pfad zum aktuellen Artikel an die unter `article.editURL` gesetzte URL angehängt werden soll. |
| `article.seriesOpened` | `false` | Ob das Serien-Modul standardmäßig geöffnet angezeigt wird oder nicht. |
| `article.showHeadingAnchors` | `true` | Ob Anker-Links neben Überschriften in Artikeln angezeigt werden. |
| `article.showPagination` | `true` | Ob die Links zum nächsten/vorherigen Artikel in der Artikelfußzeile angezeigt werden. |
| `article.invertPagination` | `false` | Ob die Richtung der Links zum nächsten/vorherigen Artikel umgekehrt werden soll. |
| `article.showReadingTime` | `true` | Ob die Lesezeit von Artikeln angezeigt wird. |
| `article.showReadingProgress` | `false` | Wenn auf `true` gesetzt, wird oben in Artikeln ein Lesefortschrittsbalken angezeigt. |
| `article.showTableOfContents` | `false` | Ob das Inhaltsverzeichnis bei Artikeln angezeigt wird. |
| `article.showRelatedContent` | `false` | Zeigt zu jedem Beitrag verwandte Inhalte an. Möglicherweise ist zusätzliche Konfiguration in Ihrer `hugo.toml` nötig. Wenn Sie diese Funktion aktivieren möchten, sehen Sie sich die `hugo.toml` des Themes an und kopieren Sie alle relevanten _related_-Einträge. Siehe auch [Hugos Dokumentation](https://gohugo.io/content-management/related/) zu verwandten Inhalten. |
| `article.relatedContentLimit` | `3` | Maximale Anzahl verwandter Artikel, wenn `showRelatedContent` aktiviert ist. |
| `article.showTaxonomies` | `false` | Ob alle mit diesem Artikel verbundenen Taxonomien angezeigt werden. |
| `article.showCategories` | `true` | Ob die `category`-Taxonomien angezeigt werden. `showTaxonomies` muss `true` sein. |
| `article.showTags` | `true` | Ob die `tag`-Taxonomien angezeigt werden. `showTaxonomies` muss `true` sein. |
| `article.showCategoriesInSecondaryColor` | `false` | Zeigt die Badges der `category`-Taxonomie in einer Sekundärfarbe an, damit sich Kategorien und Tags besser unterscheiden lassen. `showTaxonomies` muss `true` sein. |
| `article.showAuthorsBadges` | `false` | Ob die `authors`-Taxonomien im Artikel- oder Listen-Header angezeigt werden. Dies erfordert die Einrichtung von `multiple authors` und der `authors`-Taxonomie. Siehe [diese Seite]({{< ref "multi-author" >}}) für Details zur Konfiguration. |
| `article.showWordCount` | `true` | Ob die Wortanzahl von Artikeln angezeigt wird. |
| `article.showComments` | `false` | Ob das [Kommentar-Partial]({{< ref "partials#kommentare" >}}) nach der Artikelfußzeile eingefügt wird. |
| `article.sharingLinks` | _Nicht gesetzt_ | Welche Teilen-Links am Ende jedes Artikels angezeigt werden. Wenn nicht angegeben oder auf `false` gesetzt, werden keine Links angezeigt. Verfügbare Werte sind: "bluesky", "email", "facebook", "line", "linkedin", "mastodon", "pinterest", "reddit", "telegram", "twitter" und "whatsapp". |
| `article.showZenMode` | `false` | Aktiviert den Zen-Modus zum Lesen von Artikeln. |
| `article.externalLinkForceNewTab` | `true` | Ob externe Links im Markdown in einem neuen Tab geöffnet werden. In diesem Fall erhalten sie einen nur für Screenreader sichtbaren Hinweis, dass der Link in einem neuen Tab geöffnet wird. Diese Einstellung gilt für Links im Markdown; die eigenen Links des Themes, die einen neuen Tab öffnen, etwa die Repository-Karten und der Footer, tragen diesen Hinweis in jedem Fall. |

### Liste

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `list.showHero` | `false` | Ob das Thumbnail-Bild als Hero-Bild innerhalb jeder Listenseite angezeigt wird. |
| `list.heroStyle` | _Nicht gesetzt_ | Stil zur Anzeige des Hero-Bildes, gültige Optionen sind: `basic`, `big`, `background`, `thumbAndBackground`. Nur wirksam, wenn `list.showHero = true`. |
| `list.layoutBackgroundBlur` | `true` | Lässt das Hintergrundbild im Listen-heroStyle `background` beim Scrollen verschwimmen. Wird nur verwendet, wenn `heroStyle` gleich `background` oder `thumbAndBackground` ist. |
| `list.layoutBackgroundBlurStyle` | `fade` | Gültige Optionen sind `fade` (das Hero-Bild wird beim Scrollen ausgeblendet) oder `classic` (eine unscharfe Fläche bleibt fest hinter der ganzen Seite). Wird nur verwendet, wenn `heroStyle` gleich `background` ist und `layoutBackgroundBlur` aktiviert ist. |
| `list.layoutBackgroundHeaderSpace` | `true` | Fügt Abstand zwischen Header und Body hinzu. Wird nur verwendet, wenn `heroStyle` gleich `background` ist. |
| `list.showBreadcrumbs` | `false` | Ob Breadcrumbs im Header von Listenseiten angezeigt werden. |
| `list.showTableOfContents` | `false` | Ob das Inhaltsverzeichnis auf Listenseiten angezeigt wird. |
| `list.showSummary` | `false` | Ob Artikelzusammenfassungen auf Listenseiten angezeigt werden. Wenn im [Front Matter]({{< ref "front-matter" >}}) keine Zusammenfassung angegeben ist, wird sie automatisch mit dem Parameter `summaryLength` aus der [Website-Konfiguration](#website-konfiguration) generiert. |
| `list.showDescription` | `false` | Zeigt die `description` des Artikels statt der Zusammenfassung. Artikel ohne Beschreibung zeigen die Zusammenfassung, wenn `showSummary` aktiv ist. |
| `list.showViews` | `false` | Ob Listenaufrufe angezeigt werden. Dies erfordert eine aktivierte Firebase-Integration, siehe unten. |
| `list.showLikes` | `false` | Ob Listen-Likes angezeigt werden. Dies erfordert eine aktivierte Firebase-Integration, siehe unten. |
| `list.showCards` | `false` | Ob jeder Artikel als Karte oder als einfacher Fließtext angezeigt wird. |
| `list.orderByWeight` | `false` | Ob Artikel nach [Gewichtung](https://gohugo.io/methods/page/weight/) sortiert werden. |
| `list.groupByYear` | `true` | Ob Artikel auf Listenseiten nach Jahr gruppiert werden. |
| `list.cardView` | `false` | Zeigt Listen als Kartengalerie an. |
| `list.cardViewScreenWidth` | `false` | Verbreitert Kartengalerien in Listen auf die gesamte verfügbare Breite. |
| `list.magazineView` | `false` | Zeigt einen großen Leitartikel, gefolgt von einem Kartenraster. Hat Vorrang vor `cardView`; Jahre werden nicht gruppiert. |
| `list.includeSubsections` | `false` | Listet die Artikel aller verschachtelten Bereiche auf, neueste zuerst, statt der Bereiche selbst. |
| `list.constrainItemsWidth` | `false` | Begrenzt die Breite der Einträge auf `prose`, um die Lesbarkeit zu verbessern. Nützlich, wenn keine Feature-Bilder vorhanden sind. |
| `list.featureImageHover` | `false` | Fügt einen dezenten Zoom-Übergang hinzu, wenn Besucher den Mauszeiger über eine Beitragskarte oder eine Karte mit verwandten Inhalten bewegen. Einzelne Seiten können dies mit `featureImageHover` im Front Matter überschreiben. |

### Sitemap

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `sitemap.excludedKinds` | `["taxonomy", "term"]` | Arten von Inhalten, die aus der generierten Datei `/sitemap.xml` ausgeschlossen werden sollen. Siehe die [Hugo-Dokumentation](https://gohugo.io/methods/page/kind/) für zulässige Werte. |

### Taxonomie

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `taxonomy.showTermCount` | `true` | Ob die Anzahl der Artikel innerhalb eines Taxonomiebegriffs in der Taxonomieliste angezeigt wird. |
| `taxonomy.showHero` | `false` | Ob das Thumbnail-Bild als Hero-Bild innerhalb jeder Taxonomieseite angezeigt wird. |
| `taxonomy.heroStyle` | _Nicht gesetzt_ | Stil zur Anzeige des Hero-Bildes, gültige Optionen sind: `basic`, `big`, `background`, `thumbAndBackground`. Nur wirksam, wenn `taxonomy.showHero = true`. |
| `taxonomy.layoutBackgroundBlur` | `true` | Lässt das Hintergrundbild im Taxonomie-heroStyle `background` beim Scrollen verschwimmen. Wird nur verwendet, wenn `heroStyle` gleich `background` oder `thumbAndBackground` ist. |
| `taxonomy.layoutBackgroundBlurStyle` | `fade` | Gültige Optionen sind `fade` (das Hero-Bild wird beim Scrollen ausgeblendet) oder `classic` (eine unscharfe Fläche bleibt fest hinter der ganzen Seite). Wird nur verwendet, wenn `heroStyle` gleich `background` ist und `layoutBackgroundBlur` aktiviert ist. |
| `taxonomy.layoutBackgroundHeaderSpace` | `true` | Fügt Abstand zwischen Header und Body hinzu. Wird nur verwendet, wenn `heroStyle` gleich `background` ist. |
| `taxonomy.showBreadcrumbs` | `false` | Ob Breadcrumbs im Taxonomie-Header angezeigt werden. |
| `taxonomy.showViews` | `false` | Ob Artikelaufrufe angezeigt werden. Dies erfordert eine aktivierte Firebase-Integration, siehe unten. |
| `taxonomy.showLikes` | `false` | Ob Artikel-Likes angezeigt werden. Dies erfordert eine aktivierte Firebase-Integration, siehe unten. |
| `taxonomy.showTableOfContents` | `false` | Ob das Inhaltsverzeichnis bei Taxonomien angezeigt wird. |
| `taxonomy.cardView` | `false` | Zeigt Listen als Kartengalerie an. |
| `taxonomy.showArticles` | `false` | Zeigt jeden Begriff mit seinen drei neuesten Artikeln an. |
| `taxonomy.orderByCount` | `false` | Sortiert Begriffe nach Anzahl der Artikel statt nach Name. |

### Begriff

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `term.showHero` | `false` | Ob das Thumbnail-Bild als Hero-Bild innerhalb jeder Begriffsseite angezeigt wird. |
| `term.heroStyle` | _Nicht gesetzt_ | Stil zur Anzeige des Hero-Bildes, gültige Optionen sind: `basic`, `big`, `background`, `thumbAndBackground`. Nur wirksam, wenn `term.showHero = true`. |
| `term.layoutBackgroundBlur` | `true` | Lässt das Hintergrundbild im Begriffs-heroStyle `background` beim Scrollen verschwimmen. Wird nur verwendet, wenn `heroStyle` gleich `background` oder `thumbAndBackground` ist. |
| `term.layoutBackgroundBlurStyle` | `fade` | Gültige Optionen sind `fade` (das Hero-Bild wird beim Scrollen ausgeblendet) oder `classic` (eine unscharfe Fläche bleibt fest hinter der ganzen Seite). Wird nur verwendet, wenn `heroStyle` gleich `background` ist und `layoutBackgroundBlur` aktiviert ist. |
| `term.layoutBackgroundHeaderSpace` | `true` | Fügt Abstand zwischen Header und Body hinzu. Wird nur verwendet, wenn `heroStyle` gleich `background` ist. |
| `term.showBreadcrumbs` | `false` | Ob Breadcrumbs im Begriffs-Header angezeigt werden. |
| `term.showViews` | `false` | Ob Artikelaufrufe angezeigt werden. Dies erfordert eine aktivierte Firebase-Integration, siehe unten. |
| `term.showLikes` | `false` | Ob Artikel-Likes angezeigt werden. Dies erfordert eine aktivierte Firebase-Integration, siehe unten. |
| `term.showTableOfContents` | `true` | Ob das Inhaltsverzeichnis bei Begriffen angezeigt wird. |
| `term.groupByYear` | `false` | Ob Artikel auf Begriffsseiten nach Jahr gruppiert werden. |
| `term.cardView` | `false` | Zeigt Listen als Kartengalerie an. |
| `term.cardViewScreenWidth` | `false` | Verbreitert Kartengalerien in Listen auf die gesamte verfügbare Breite. |
| `term.magazineView` | `false` | Zeigt einen großen Leitartikel, gefolgt von einem Kartenraster. Hat Vorrang vor `cardView`; Jahre werden nicht gruppiert. |

### Firebase

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `firebase.apiKey` | _Nicht gesetzt_ | Firebase apiKey, erforderlich für die Firebase-Integration. Auf [dieser Seite]({{< ref "firebase-views" >}}) finden Sie eine Anleitung zur Integration von Firebase in Blowfish. |
| `firebase.authDomain` | _Nicht gesetzt_ | Firebase authDomain, erforderlich für die Firebase-Integration. Auf [dieser Seite]({{< ref "firebase-views" >}}) finden Sie eine Anleitung zur Integration von Firebase in Blowfish. |
| `firebase.projectId` | _Nicht gesetzt_ | Firebase projectId, erforderlich für die Firebase-Integration. Auf [dieser Seite]({{< ref "firebase-views" >}}) finden Sie eine Anleitung zur Integration von Firebase in Blowfish. |
| `firebase.storageBucket` | _Nicht gesetzt_ | Firebase storageBucket, erforderlich für die Firebase-Integration. Auf [dieser Seite]({{< ref "firebase-views" >}}) finden Sie eine Anleitung zur Integration von Firebase in Blowfish. |
| `firebase.messagingSenderId` | _Nicht gesetzt_ | Firebase messagingSenderId, erforderlich für die Firebase-Integration. Auf [dieser Seite]({{< ref "firebase-views" >}}) finden Sie eine Anleitung zur Integration von Firebase in Blowfish. |
| `firebase.appId` | _Nicht gesetzt_ | Firebase appId, erforderlich für die Firebase-Integration. Auf [dieser Seite]({{< ref "firebase-views" >}}) finden Sie eine Anleitung zur Integration von Firebase in Blowfish. |
| `firebase.measurementId` | _Nicht gesetzt_ | Firebase measurementId, erforderlich für die Firebase-Integration. Auf [dieser Seite]({{< ref "firebase-views" >}}) finden Sie eine Anleitung zur Integration von Firebase in Blowfish. |

### Fathom Analytics

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `fathomAnalytics.site` | _Nicht gesetzt_ | Der von Fathom Analytics für die Website generierte Website-Code. Siehe die [Analytics-Dokumentation]({{< ref "partials#analytics" >}}) für weitere Details. |
| `fathomAnalytics.domain` | _Nicht gesetzt_ | Wenn Sie mit Fathom Analytics eine eigene Domain verwenden, geben Sie sie hier an, um `script.js` von dieser Domain auszuliefern. |

### Umami Analytics

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `umamiAnalytics.websiteid` | _Nicht gesetzt_ | Der von Umami Analytics für die Website generierte Website-Code. Siehe die [Analytics-Dokumentation]({{< ref "partials#analytics" >}}) für weitere Details. |
| `umamiAnalytics.domain` | _Nicht gesetzt_ | Wenn Sie mit Umami Analytics eine eigene Domain verwenden, geben Sie sie hier an, um `script.js` von dieser Domain auszuliefern. |
| `umamiAnalytics.dataDomains` | _Nicht gesetzt_ | Wenn der Tracker nur auf bestimmten Domains laufen soll, geben Sie diese hier an. Es handelt sich um eine durch Kommas getrennte Liste von Domainnamen, zum Beispiel "yoursite.com,yoursite2.com". |
| `umamiAnalytics.scriptName` | script.js | Der Name der `script.js`, mit dem Werbeblocker umgangen werden. Er wird über die Umgebungsvariable `TRACKER_SCRIPT_NAME` konfiguriert. |
| `umamiAnalytics.enableTrackEvent` | true | Wenn auf `true` gesetzt, wird Event-Tracking automatisch hinzugefügt. Wenn Sie das nicht möchten, setzen Sie den Wert auf `false`. |
| `umamiAnalytics.integrity` | _Nicht gesetzt_ | Optionaler SRI-Hash für das Tracking-Skript von Umami. Wenn gesetzt, verwendet das Skript `crossorigin="anonymous"`. Der Host des Skripts muss CORS unterstützen, und der Hash muss bei jeder Änderung des Skripts aktualisiert werden. |
| `umamiAnalytics.beforeSend` | _Nicht gesetzt_ | Name einer globalen JavaScript-Funktion, die Umami vor dem Senden von Daten aufruft, um diese zu ändern oder zu verwerfen. Ein Beispiel finden Sie in der [Analytics-Dokumentation]({{< ref "partials#analytics" >}}). |

### Seline Analytics

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `selineAnalytics.token` | _Nicht gesetzt_ | Das von Seline Analytics für die Website generierte Token. Siehe die [Analytics-Dokumentation]({{< ref "partials#analytics" >}}) für weitere Details. |
| `selineAnalytics.enableTrackEvent` | true | Wenn auf `true` gesetzt, wird Event-Tracking automatisch hinzugefügt. Wenn Sie das nicht möchten, setzen Sie den Wert auf `false`. |

### Buy Me a Coffee

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `buymeacoffee.identifier` | _Nicht gesetzt_ | Die Kennung des gewünschten buymeacoffee-Kontos. |
| `buymeacoffee.globalWidget` | _Nicht gesetzt_ | Aktiviert das globale buymeacoffee-Widget. |
| `buymeacoffee.globalWidgetMessage` | _Nicht gesetzt_ | Nachricht, die angezeigt wird, wenn ein neuer Benutzer die Website zum ersten Mal besucht. |
| `buymeacoffee.globalWidgetColor` | `#FFDD00` | Farbe des Widgets im Hex-Format. |
| `buymeacoffee.globalWidgetPosition` | _Nicht gesetzt_ | Position des Widgets, also "left" oder "right". |

### Ko-fi

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `kofi.identifier` | _Nicht gesetzt_ | Die Kennung des gewünschten Ko-fi-Kontos. |
| `kofi.globalWidget` | _Nicht gesetzt_ | Aktiviert das globale Ko-fi-Widget. |
| `kofi.globalWidgetText` | `"Support me"` | Der Text auf der schwebenden Widget-Schaltfläche. |
| `kofi.globalWidgetBackgroundColor` | `#00B9FE` | Hintergrundfarbe des Widgets im Hex-Format. |
| `kofi.globalWidgetTextColor` | `#FFFFFF` | Textfarbe des Widgets im Hex-Format. |

### Verifizierungen

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `verification.google` | _Nicht gesetzt_ | Der von Google bereitgestellte String zur Website-Verifizierung, der in die Website-Metadaten eingefügt wird. |
| `verification.bing` | _Nicht gesetzt_ | Der von Bing bereitgestellte String zur Website-Verifizierung, der in die Website-Metadaten eingefügt wird. |
| `verification.pinterest` | _Nicht gesetzt_ | Der von Pinterest bereitgestellte String zur Website-Verifizierung, der in die Website-Metadaten eingefügt wird. |
| `verification.yandex` | _Nicht gesetzt_ | Der von Yandex bereitgestellte String zur Website-Verifizierung, der in die Website-Metadaten eingefügt wird. |
| `verification.fediverse` | _Nicht gesetzt_ | Das Fediverse-Handle, das in die Website-Metadaten eingefügt wird. Geben Sie die Server-Domain im Benutzernamen mit an, z. B. `@you@instanceaddress.tld`. |
<!-- prettier-ignore-end -->

### RSSNext

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `rssnext.feedId` | _Nicht gesetzt_ | Der von [RSSNext/Follow](https://follow.is/) bereitgestellte RSS-String `feedId`, der in die `rss.xml` eingefügt wird. Damit können Sie den RSS-Feed als Ihren eigenen bestätigen. |
| `rssnext.userId` | _Nicht gesetzt_ | Der von [RSSNext/Follow](https://follow.is/) bereitgestellte RSS-String `userId`, der in die `rss.xml` eingefügt wird. Damit können Sie den RSS-Feed als Ihren eigenen bestätigen. |

### Werbung

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `advertisement.adsense` | _Nicht gesetzt_ | Ihre Publisher-ID von Google AdSense (z. B. `ca-pub-1234567890abcdef`). Setzen Sie diesen Parameter, um AdSense-Anzeigen auf Ihrer Website zu aktivieren. |

### Release

| Name | Standard | Beschreibung |
| --- | --- | --- |
| `release.lookup` | `true` | Ob `version="latest"` beim [Shortcode `button`]({{< ref "shortcodes-layout#button" >}}) zur Build-Zeit über die GitHub- oder Forgejo/Gitea-API von `repo` aufgelöst wird (neuestes Release, dann neuestes Tag). Setzen Sie den Wert für Offline-Builds auf `false`. |
| `release.version` | _Nicht gesetzt_ | Version, die `version="latest"` anzeigt, wenn die Abfrage nichts liefert oder deaktiviert ist. |

## Weitere Konfigurationsdateien

Das Theme enthält auch eine `markup.toml`-Konfigurationsdatei. Diese Datei enthält einige wichtige Parameter, die sicherstellen, dass Hugo korrekt konfiguriert ist, um mit Blowfish erstellte Websites zu generieren.

Stellen Sie immer sicher, dass diese Datei im Konfigurationsverzeichnis vorhanden ist und dass die erforderlichen Werte gesetzt sind. Andernfalls können bestimmte Funktionen nicht korrekt funktionieren und es kann zu unbeabsichtigtem Verhalten kommen.
