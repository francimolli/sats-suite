---
title: Wallet watch-only
slug: watch-only
summary: Osserva i tuoi fondi senza esporre le chiavi: la stessa idea dietro questa dashboard.
topic: Self-custody
sourceTitle: Sentinel
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/sentinel/it.md
sourceAuthor: Plan ₿ Network
related: dashboard,proof
relatedArticles: airgap,utxo-labelling
---

Un **wallet watch-only** (sola lettura) è un software che ti permette di **osservare**
un wallet — saldo, transazioni, nuovi indirizzi — **senza contenere le chiavi private**.
Vede tutto, non può spendere nulla.

Come? Gli fornisci solo la **chiave pubblica estesa** (xpub/ypub/zpub) o degli indirizzi.
Da quella deriva i tuoi indirizzi e ne legge lo stato sulla blockchain. È esattamente il
principio della Dashboard di questa suite.

## A cosa serve

- **Monitorare il cold storage** senza mai accendere il dispositivo che custodisce le
  chiavi. Controlli i saldi dal telefono, le chiavi restano offline.
- **Ricevere pagamenti** in sicurezza: puoi generare indirizzi nuovi di ricezione senza
  esporre nulla.
- **Contabilità e verifica**: tieni d'occhio più wallet in un posto.

## Perché è sicuro

Le chiavi pubbliche possono generare indirizzi e leggere, ma **non firmare**. Anche se il
dispositivo con il wallet watch-only viene compromesso, i fondi non possono essere spesi:
per spendere serve la chiave privata, che vive altrove (idealmente **air-gapped**).

## Da sapere

- **Privacy**: fornire un xpub a un'app rivela a quel servizio *tutti* i tuoi indirizzi.
  Per non perdere privacy, usa un wallet watch-only che punti al **tuo nodo**, non a un
  server di terzi.
- Il watch-only è metà della coppia: osserva qui, **firma offline** (vedi la guida sulla
  firma air-gap). Insieme formano un setup cold sicuro e comodo.
