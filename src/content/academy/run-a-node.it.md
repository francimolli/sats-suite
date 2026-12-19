---
title: Far girare il tuo nodo
slug: run-a-node
summary: Un nodo tuo è la forma più pura di "verifica, non fidarti": regole tue, privacy tua.
topic: Sovranità
sourceTitle: Umbrel
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/node/umbrel/it.md
sourceAuthor: Plan ₿ Network
related: dashboard,txstory
relatedArticles: verify-downloads,utxo-labelling
---

Un **nodo Bitcoin** è un computer che esegue il software del protocollo (Bitcoin Core o un client equivalente), conserva una copia della blockchain e **verifica da sé** ogni transazione e blocco secondo le regole della rete.

Finché usi il nodo di qualcun altro (un explorer, un'app, un exchange), ti stai fidando della *sua* versione della verità — e gli riveli cosa consulti. Un nodo tuo capovolge entrambe le cose.

## Perché averne uno

- **Verifica, non fidarti.** Non accetti il saldo o la validità di una transazione perché te lo dice un terzo: lo controlli con le tue regole.
- **Privacy.** Le tue query (saldi, indirizzi) restano in casa, non finiscono a un servizio che può profilarti.
- **Resilienza e censura.** Trasmetti le tue transazioni direttamente alla rete, senza intermediari che possano filtrarle.
- **Base per il resto.** Wallet, Lightning e strumenti possono puntare al *tuo* nodo invece che a server pubblici.

## Le vie, dalla più semplice alla più tecnica

- **Soluzioni "chiavi in mano"** (es. Umbrel, Start9, myNode, RaspiBlitz): un'interfaccia grafica su un mini-PC (tipicamente un Raspberry Pi o un vecchio computer). Installi con pochi clic, gestisci dal browser. Ideali per iniziare.
- **Bitcoin Core "nudo"** su Linux/Mac/Windows: massimo controllo, un po' più di riga di comando.

In tutti i casi la prima sincronizzazione (scaricare e validare l'intera blockchain) richiede tempo e spazio su disco: mettilo in conto.

## Dopo l'installazione

Il vero guadagno arriva quando **colleghi i tuoi strumenti al nodo**: il wallet, l'explorer, le dashboard. È il passo che trasforma la comodità in **sovranità** — ed è la direzione verso cui punta anche questa suite (poter interrogare il tuo nodo invece delle API pubbliche).

> Verifica sempre l'autenticità del software del nodo prima di installarlo — vedi la guida sulla verifica dei download.
