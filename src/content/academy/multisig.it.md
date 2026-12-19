---
title: Introduzione al multisig
slug: multisig
summary: Più firme per spendere: niente singolo punto di fallimento. Come funziona l'm-di-n.
topic: Self-custody
sourceTitle: Sparrow Wallet - Multisig
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/sparrow-multisig/it.md
sourceAuthor: Plan ₿ Network
related: sandbox,inheritance
relatedArticles: passphrase,backup-seed
---

In un wallet normale (**singlesig**) basta **una** chiave privata per spendere. È
semplice, ma è anche un **singolo punto di fallimento**: se quella chiave (o la sua
seed) viene rubata o persa, i fondi sono a rischio.

Il **multisig** ("multi-firma") elimina quel punto unico: richiede **più firme**, da
chiavi diverse, per autorizzare una spesa.

## Il modello m-di-n

Un multisig si configura come **m-di-n**: ci sono *n* chiavi totali e ne servono *m*
per firmare. Esempi:

- **2-di-3**: tre chiavi, due bastano per spendere. Una chiave può perdersi o essere
  rubata senza perdere i fondi né esporli. Il più usato per la custodia personale.
- **3-di-5**: più ridondanza e distribuzione, per patrimoni o enti.

## Perché è potente

- **Resistenza al furto**: una singola chiave compromessa non basta a rubare nulla.
- **Resistenza alla perdita**: puoi perdere una chiave e recuperare comunque.
- **Distribuzione**: le chiavi (e i loro backup) stanno in luoghi — o mani — diversi.

## Il prezzo da pagare

Il multisig è più complesso: devi gestire **più chiavi e più backup**, e soprattutto
conservare il **descriptor** / le chiavi pubbliche del wallet, che servono per
ricostruirlo e spendere. Perderlo complica (o impedisce) il recupero.

Per questo il multisig va **testato** (recovery test) e **documentato** bene — è anche
uno scenario ideale per un buon piano di eredità, dove le chiavi sono affidate a
persone o luoghi diversi. Comincia con un 2-di-3 e sali di complessità solo quando sei
a tuo agio.
