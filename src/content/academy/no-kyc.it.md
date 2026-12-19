---
title: Comprare bitcoin senza KYC
slug: no-kyc
summary: Perché il modo in cui compri segna i tuoi sats per sempre, e come fare P2P.
topic: Acquisto
sourceTitle: RoboSats
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/exchange/robosats/it.md
sourceAuthor: Plan ₿ Network / Bitcoin Q&A
related: dashboard
relatedArticles: coin-control,utxo-labelling
---

**KYC** ("Know Your Customer") è la procedura con cui un exchange lega la tua
**identità** ai bitcoin che compri. Comodo e legale, ma con una conseguenza duratura:
quei sats restano collegati al tuo nome sulla blockchain pubblica, per sempre.

Comprare **senza KYC**, tipicamente **peer-to-peer (P2P)**, spezza quel legame. Non è
una questione di nascondersi: è ridurre la superficie di dati su di te e tenere la
privacy che la trasparenza di Bitcoin altrimenti erode.

## Come funziona il P2P

Scambi direttamente con un'altra persona (euro → bitcoin), senza un custode centrale
che tiene i tuoi fondi. Il rischio "l'altro non paga / non consegna" si gestisce con
un **escrow**: i bitcoin restano bloccati finché entrambe le parti rispettano i patti.

Strumenti come **RoboSats** rendono l'esperienza semplice e privata usando
**invoice Lightning "hold"** come escrow, minimizzando custodia e fiducia. Altri
esempi dell'ecosistema P2P: Bisq, HodlHodl, Peach.

## Buone pratiche

- **Ricevi su un wallet che controlli tu**, non su un exchange.
- **Etichetta** subito i sats come "no-KYC" e **non mescolarli** con sats KYC quando
  spendi (vedi coin control): mischiarli rilega la tua identità anche ai primi.
- Preferisci la **ricezione on-chain su indirizzo nuovo** o via Lightning, a seconda
  dello strumento.

## La regola che conta

Il momento dell'acquisto decide la "provenienza" dei tuoi sats. Non puoi cambiarla
dopo. Scegli consapevolmente *come* compri tanto quanto *quanto* compri — è parte
della stessa igiene di sovranità di cui parlano la dashboard e il coin control.
