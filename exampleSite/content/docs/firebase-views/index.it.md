---
title: "Firebase: visualizzazioni e like"
featureimage: "images/v3/content-network.png"
weight: 150
draft: false
description: "Scopri come integrare Firebase per avere dati dinamici su visualizzazioni e like."
slug: "firebase-views"
tags: ["firebase", "views", likes]
series: ["Documentazione"]
series_order: 15
---

Per permetterti di usare dati dinamici nel tuo sito web, abbiamo aggiunto l'integrazione con Firebase. Potrai così usare le visualizzazioni negli elenchi e negli articoli.

1. Vai al <a target="_blank" href="https://firebase.com">sito di Firebase</a> e crea un account gratuito
2. Crea un nuovo progetto
3. Scegli la località per le analytics
4. Configura Firebase in Blowfish: prendi le variabili del tuo progetto e impostale nel file `params.toml`. Trovi maggiori dettagli in <a target="_blank" href="{{< ref "configuration/#parametri-del-tema" >}}">questa pagina</a>. Qui sotto c'è un esempio del file che Firebase ti fornirà: nota i parametri dentro l'oggetto FirebaseConfig.

```js
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB5tqlqDky77Vb4Tc4apiHV4hRZI18KGiY",
  authDomain: "blowfish-21fff.firebaseapp.com",
  projectId: "blowfish-21fff",
  storageBucket: "blowfish-21fff.appspot.com",
  messagingSenderId: "60108104191",
  appId: "1:60108104191:web:039842ebe1370698b487ca",
  measurementId: "G-PEDMYR1V0K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
```

5. Configura Firestore - Seleziona Build e apri Firestore. Crea un nuovo database e scegli di avviarlo in modalità produzione. Seleziona la località del server e attendi. Quando è pronto, devi configurare le regole. Copia e incolla il file qui sotto e premi Pubblica. Queste regole garantiscono che le visualizzazioni possano aumentare solo di 1 e che i like possano cambiare solo di +1 o -1 (senza mai scendere sotto 0).
```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Views - read anyone, only increment by 1
    match /views/{document} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
                    && request.resource.data.keys().hasOnly(['views'])
                    && request.resource.data.views == 1;
      allow update: if request.auth != null
                    && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['views'])
                    && request.resource.data.views == resource.data.views + 1;
    }

    // Likes - read anyone, only +1 or -1
    match /likes/{document} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
                    && request.resource.data.keys().hasOnly(['likes'])
                    && request.resource.data.likes == 1;
      allow update: if request.auth != null
                    && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['likes'])
                    && (request.resource.data.likes == resource.data.likes + 1
                        || request.resource.data.likes == resource.data.likes - 1)
                    && request.resource.data.likes >= 0;
    }

    // Deny everything else
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```
6. Attiva l'autorizzazione anonima - Seleziona Build e apri Authentication. Seleziona Inizia, fai clic su Anonimo, attivalo e salva.
7. Buon divertimento - ora puoi attivare visualizzazioni e like su Blowfish per tutti gli articoli (o solo per alcuni).
