---
title: PayJoin
slug: payjoin
summary: Un pagamento in cui anche chi riceve contribuisce input: rompe le euristiche di analisi.
topic: Privacy
sourceTitle: Payjoin
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/privacy/payjoin/it.md
sourceAuthor: Plan ₿ Network
related: txstory,dashboard
relatedArticles: coin-control,utxo-labelling
---

Le società di analisi sfruttano **euristiche**: assunzioni sul "come appaiono" le
transazioni tipiche. Una delle più usate è la *common-input-ownership*: se una
transazione ha più input, si presume appartengano tutti a chi spende. Il **PayJoin**
(noto anche come P2EP) è progettato per **rompere** proprio questa assunzione.

## L'idea

In un pagamento normale, gli input sono solo del mittente. In un PayJoin, **anche chi
riceve aggiunge un proprio input** alla stessa transazione. Il risultato on-chain
sembra una transazione qualunque, ma l'euristica "tutti gli input sono dello stesso
proprietario" diventa **falsa**: parte degli input è del pagatore, parte del
ricevente.

## Perché conta

- **Depista l'analisi**: chi osserva la blockchain non può più assumere con sicurezza
  chi possiede cosa. E non sa nemmeno *quali* transazioni siano PayJoin, quindi il
  dubbio contamina anche le transazioni normali — un beneficio per tutti.
- **Importo offuscato**: l'input aggiuntivo del ricevente altera i totali, rendendo più
  difficile dedurre l'importo reale pagato.
- **Consolidamento gratuito**: il ricevente può unire piccoli UTXO nel processo.

## I limiti pratici

- Serve la **collaborazione del ricevente** e un software (wallet/processore) che
  supporti il PayJoin: entrambe le parti devono partecipare, spesso in modo interattivo.
- Non è ancora diffusissimo, ma l'adozione cresce.

Il PayJoin si combina con le altre buone pratiche di privacy: **coin control**,
**etichettatura** e niente riuso degli indirizzi. Nessuna di queste da sola ti rende
anonimo, ma insieme alzano sensibilmente il costo di profilarti.
