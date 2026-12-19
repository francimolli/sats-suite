---
title: Coin control e privacy
slug: coin-control
summary: Perché il momento della spesa è il più delicato per la privacy, e come gli UTXO ti danno il controllo.
topic: Privacy
sourceTitle: Coin Control
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/privacy/coin-control/it.md
sourceAuthor: Plan ₿ Network / Officine Bitcoin
related: txstory,dashboard
relatedArticles: utxo-labelling
---

La forza di Bitcoin è la **trasparenza**: ogni transazione è pubblica e verificabile da chiunque. Ottimo contro le frodi — ma la stessa trasparenza è una sfida per la **privacy**. Accumulare sats è relativamente semplice; è **spendendo** che ti esponi di più.

## Cosa succede quando spendi

Bitcoin non ha "saldi" né "conti": ha **UTXO** (Unspent Transaction Output), monete indivisibili ognuna con la propria storia. Il tuo saldo è la somma degli UTXO che controlli.

Per spendere un UTXO devi **dimostrarne il possesso**: esponi la chiave pubblica e produci una firma. Spendere è quindi un atto da compiere **con consapevolezza e col massimo controllo possibile** — perché collega pubblicamente ciò che muovi.

## Il problema: UTXO che si "contaminano"

Quando una transazione usa più UTXO come input, riveli al mondo che **appartengono tutti allo stesso proprietario** (common-input-ownership). È così che le società di analisi raggruppano i tuoi fondi in un unico cluster.

Esempio: hai un UTXO da un acquisto no-KYC e uno proveniente da un exchange con la tua identità. Se li spendi **insieme**, leghi la tua identità anche al primo. Il danno è fatto e resta pubblico per sempre.

## La soluzione: coin control

**Coin control** è la funzione, presente nei wallet seri (Sparrow, Electrum, ecc.), che ti lascia **scegliere manualmente quali UTXO** usare in una transazione, invece di lasciarli selezionare in automatico al software.

Buone pratiche:

- **Etichetta gli UTXO** (labelling) all'arrivo: origine, se KYC o meno, a cosa sono destinati.
- **Non mischiare** UTXO di provenienze che vuoi tenere separate.
- **Evita il riutilizzo degli indirizzi**: un indirizzo nuovo per ogni ricezione.
- Valuta l'impatto del **resto** (change): torna a te, ma può ri-collegare gli output.

Coin control non ti rende anonimo, ma ti ridà il **controllo su cosa colleghi a cosa**. È la base igienica della privacy on-chain: decidere consapevolmente, UTXO per UTXO, prima di firmare.
