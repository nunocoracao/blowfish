---
title: "Più autori"
featureimage: "images/v3/multiple-authors.png"
weight: 80
draft: false
description: "Configura più autori per i tuoi articoli."
slug: "multi-author"
tags: ["authors", "config", "docs"]
series: ["Documentazione"]
series_order: 10
showAuthor: true
authors:
  - "nunocoracao"
showAuthorsBadges : false 
---


Alcuni siti web hanno più di un autore che contribuisce ai contenuti, quindi un solo autore predefinito per tutto il sito non basta. Per questi casi, Blowfish permette di estendere l'elenco degli autori.

Per mantenere la retrocompatibilità, questa funzione permette solo di definire autori aggiuntivi e non cambia in alcun modo il funzionamento dell'autore già impostato nei file di configurazione.


## Creare gli autori

Il primo passo per creare nuovi autori è preparare una nuova cartella in `./data/authors`. Poi basta aggiungervi dei nuovi file `json`, uno per ogni autore. Il nome del file sarà la chiave (`key`) con cui fare riferimento a quell'autore negli articoli.

Per esempio, creiamo un file chiamato `nunocoracao.json` in `./data/authors`. Il contenuto del file dovrebbe essere simile a quello qui sotto. `name`, `image`, `bio` e `social` sono i 4 parametri attualmente supportati per gli autori. Rispecchiano le configurazioni disponibili per l'autore predefinito nei file di configurazione.

_Nota: la chiave nell'oggetto social serve a trovare una delle icone del tema. Puoi usare qualsiasi icona disponibile nella tua configurazione._

```json
{
    "name": "Nuno Coração",
    "image" : "img/nuno_avatar.jpg",
    "bio": "Creatore del tema",
    "social": [
        { "link": "https://n9o.xyz" },
        { "email": "mailto:nuno@n9o.xyz" },
        { "linkedin": "https://linkedin.com/in/nunocoracao" },
        { "x-twitter": "https://twitter.com/nunocoracao" },
        { "bluesky": "https://bsky.app/profile/nuno.bsky.social" },
        { "github": "https://github.com/nunocoracao" },
        { "instagram": "https://instagram.com/nunocoracao" },
        { "goodreads": "http://goodreads.com/nunocoracao" }
    ]
}
```


## Fare riferimento agli autori negli articoli

Ora che hai creato un autore, il passo successivo è indicarlo in uno o più articoli. Nell'esempio seguente facciamo riferimento, tramite la sua `key`, all'autore creato nel passaggio precedente.

In questo modo viene mostrato un autore in più, con i dati forniti nel file `json`. Questa funzione non cambia l'autore predefinito configurato per l'intero sito, quindi puoi controllare i due separatamente. Con il parametro `showAuthor` puoi scegliere se mostrare l'autore predefinito, come nel caso normale di un blog con un solo autore. Il nuovo parametro `authors` del front matter permette di definire gli autori di un singolo articolo, che vengono mostrati indipendentemente dalle impostazioni dell'autore predefinito del sito.

```md
---
title: "Più autori"
date: 2020-08-10
draft: false
description: "Configura più autori per i tuoi articoli."
slug: "multi-author"
tags: ["authors", "config", "docs"]
showAuthor: true
authors:
  - "nunocoracao"
showAuthorsBadges : false 
---
```

Nell'esempio, che corrisponde al markdown di questa pagina, vengono mostrati sia l'autore predefinito sia quello nuovo. Scorri la pagina per vedere il risultato.

## Creare la tassonomia degli autori

Per ottenere l'elenco degli articoli di ogni autore puoi configurare la tassonomia `authors`, che offre anche altre configurazioni interessanti. È un passaggio facoltativo, non necessario per mostrare gli autori negli articoli.

Il primo passo è configurare la tassonomia `authors` nel file `hugo.toml`, come nell'esempio seguente. Anche se Hugo definisce già `tag` e `category`, quando aggiungi una sezione taxonomies devi inserirli di nuovo, altrimenti il sito non li elaborerà.

```toml
[taxonomies]
  tag = "tags"
  category = "categories"
  author = "authors"
```

È tutto. Ora avrai pagine dedicate ai tuoi autori, ognuna con l'elenco degli articoli a cui hanno partecipato. Puoi anche usare `article.showAuthorsBadges` nel file di configurazione, o `showAuthorsBadges` in ogni articolo, per scegliere se mostrare la tassonomia `authors` come badge negli elenchi. Questa pagina, per esempio, è configurata per non mostrare gli autori, ma nell'esempio qui sotto li vedrai come badge.

Infine, puoi aggiungere altri dettagli alla pagina di ogni autore, come una breve biografia, dei link o qualsiasi informazione utile al tuo caso. Per farlo, crea in `./content/authors` una cartella con la `key` di ogni autore e metti in ognuna un file `_index.md`. Per l'esempio precedente, avremmo un file `./content/authors/nunocoracao/_index.md`. Al suo interno puoi configurare il nome dell'autore e il contenuto della sua pagina. Gli autori di questo sito di documentazione sono configurati così, quindi puoi vedere il risultato esplorando il sito.

```md
---
title: "Nuno Coração"
---

La fantastica biografia di prova di Nuno.

```

## Esempio

L'esempio qui sotto mostra un articolo con più autori in cui l'autore predefinito del sito è disattivato.

{{< article link="/samples/multiple-authors/" >}}
