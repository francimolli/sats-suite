---
title: BIP-85 — molte seed da una
slug: bip85
summary: Un unico backup principale che genera infinite seed figlie, deterministiche.
topic: Self-custody
sourceTitle: BIP-85
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/bip-85/it.md
sourceAuthor: Plan ₿ Network
related: sandbox
relatedArticles: passphrase,backup-seed
---

Gestire tante seed separate — una per ogni wallet, per la famiglia, per gli esperimenti —
significa tanti backup da proteggere. Il **BIP-85** risolve il problema: da **una sola
seed principale** derivi, in modo deterministico, un numero illimitato di **seed figlie**.

## Come funziona, in breve

Dalla seed master, scegliendo un **indice** (0, 1, 2, …), il BIP-85 produce una nuova
frase mnemonica completa e indipendente. Stessa master + stesso indice → **sempre la
stessa** seed figlia.

Conseguenza pratica: ti basta **custodire bene la master**. Ogni figlia è ricreabile su
richiesta, senza un backup separato.

## A cosa serve

- **Molti wallet senza molti backup**: un wallet quotidiano, uno di risparmio, uno
  "giocattolo" — tutti derivati, un solo segreto da proteggere.
- **Seed usa-e-getta** per test o per prestare un dispositivo.
- Generare anche altri tipi di segreti (es. password) in modo deterministico.

## Attenzioni importanti

- La **master diventa il singolo punto critico**: se la perdi, perdi *tutte* le figlie;
  se la esponi, le esponi tutte. Custodiscila con la massima cura (vedi backup della seed).
- Le figlie **non sono isolate dalla master**: chi ha la master le ricava tutte. Non
  usare il BIP-85 per creare "compartimenti" contro chi conosce già la master; per quello
  servono seed davvero separate o una passphrase.
- Annota **quale indice** corrisponde a quale wallet, altrimenti dovrai cercarlo.

Potente per ridurre il numero di backup, ma concentra il rischio: adottalo solo con un
piano solido e, come sempre, **testa il recupero** di una figlia prima di fidartene.
