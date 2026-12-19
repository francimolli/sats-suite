---
title: Etichettare gli UTXO
slug: utxo-labelling
summary: Le etichette sono la memoria della tua privacy: senza, il coin control è cieco.
topic: Privacy
sourceTitle: Labelling UTXO
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/privacy/utxo-labelling/it.md
sourceAuthor: Plan ₿ Network
related: dashboard,txstory
relatedArticles: coin-control
---

Il *labelling* è la pratica di aggiungere un'**annotazione** a un UTXO (o a un indirizzo/transazione) nel tuo wallet. Le etichette sono salvate **localmente** dal software: non finiscono sulla blockchain e non sono visibili a nessun altro.

Sembra un dettaglio contabile. In realtà è ciò che rende possibile il **coin control**: senza sapere *cos'è* e *da dove viene* ogni UTXO, scegliere quali spendere insieme è un'operazione alla cieca.

## Perché conta per la privacy

Ricorda il rischio del coin control: spendere insieme UTXO di origini diverse li collega pubblicamente. Ma a distanza di mesi, come ricordi che quell'UTXO veniva da un exchange KYC e quell'altro da uno scambio alla pari? **Non lo ricordi** — a meno di averlo etichettato.

Le etichette sono la **memoria** del tuo wallet: trasformano una lista anonima di importi in informazioni su cui puoi decidere.

## Cosa etichettare, e come

- **Origine**: "Exchange KYC", "P2P no-KYC", "stipendio", "regalo".
- **Destinazione prevista**: "risparmio lungo periodo", "spese".
- **Sensibilità**: segna ciò che non vuoi collegare alla tua identità.

Consigli pratici:

- Etichetta **subito**, al momento della ricezione: dopo dimentichi.
- Sii **coerente** nelle convenzioni (stessi nomi, stesse categorie).
- Etichetta anche il **resto** (change) dopo una spesa, così non perdi la traccia.

## Portabilità (BIP-329)

Le etichette vivono nel singolo wallet, ma lo standard **BIP-329** definisce un formato comune per **esportarle e importarle** tra wallet diversi. Usarlo evita di perdere la tua "memoria di privacy" quando cambi software, e rende i backup delle etichette parte della tua routine di custodia.
