---
title: "Diagrammi e diagrammi di flusso"
date: 2019-03-06
description: "Guida all'uso di Mermaid in Blowfish"
summary: "Con Mermaid è facile aggiungere diagrammi e diagrammi di flusso agli articoli."
tags: ["mermaid", "sample", "diagram", "shortcodes"]
type: 'sample'
---

Blowfish supporta i diagrammi Mermaid tramite lo shortcode `mermaid`. Basta racchiudere il markup del diagramma nello shortcode. Blowfish adatta automaticamente i diagrammi Mermaid al parametro `colorScheme` configurato.

Per maggiori dettagli, consulta la documentazione dello [shortcode mermaid]({{< ref "docs/shortcodes-code#mermaid" >}}).

Gli esempi seguenti sono una piccola selezione tratta dalla [documentazione ufficiale di Mermaid](https://mermaid-js.github.io/mermaid/). Puoi anche [vedere il sorgente della pagina](https://raw.githubusercontent.com/nunocoracao/blowfish/main/exampleSite/content/samples/diagrams-flowcharts/index.md) su GitHub per esaminare il markup.

## Diagramma di flusso

{{< mermaid >}}
graph TD
A[Christmas] -->|Get money| B(Go shopping)
B --> C{Let me think}
B --> G[/Another/]
C ==>|One| D[Laptop]
C -->|Two| E[iPhone]
C -->|Three| F[Car]
subgraph Section
C
D
E
F
G
end
{{< /mermaid >}}

## Diagramma di sequenza

{{< mermaid >}}
sequenceDiagram
autonumber
par Action 1
Alice->>John: Hello John, how are you?
and Action 2
Alice->>Bob: Hello Bob, how are you?
end
Alice->>+John: Hello John, how are you?
Alice->>+John: John, can you hear me?
John-->>-Alice: Hi Alice, I can hear you!
Note right of John: John is perceptive
John-->>-Alice: I feel great!
loop Every minute
John-->Alice: Great!
end
{{< /mermaid >}}

## Diagramma delle classi

{{< mermaid >}}
classDiagram
Animal "1" <|-- Duck
Animal <|-- Fish
Animal <--o Zebra
Animal : +int age
Animal : +String gender
Animal: +isMammal()
Animal: +mate()
class Duck{
+String beakColor
+swim()
+quack()
}
class Fish{
-int sizeInFeet
-canEat()
}
class Zebra{
+bool is_wild
+run()
}
{{< /mermaid >}}

## Diagramma entità-relazione

{{< mermaid >}}
erDiagram
CUSTOMER }|..|{ DELIVERY-ADDRESS : has
CUSTOMER ||--o{ ORDER : places
CUSTOMER ||--o{ INVOICE : "liable for"
DELIVERY-ADDRESS ||--o{ ORDER : receives
INVOICE ||--|{ ORDER : covers
ORDER ||--|{ ORDER-ITEM : includes
PRODUCT-CATEGORY ||--|{ PRODUCT : contains
PRODUCT ||--o{ ORDER-ITEM : "ordered in"
{{< /mermaid >}}
