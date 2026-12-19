---
title: Generare la seed coi dadi
slug: dice-seed
summary: Non fidarti nemmeno del generatore: crea la tua entropia a mano, coi dadi.
topic: Self-custody
sourceTitle: Mnemonic Phrase - Dice Roll
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/generate-mnemonic-phrase/it.md
sourceAuthor: Plan ₿ Network
related: sandbox,inheritance
relatedArticles: backup-seed,recovery-test
---

La tua seed nasce da **entropia**: numeri casuali. Normalmente la genera il wallet, e
nella stragrande maggioranza dei casi va benissimo. Ma se vuoi la certezza di non
dipendere dal generatore del dispositivo (bug, backdoor, hardware compromesso), puoi
produrre l'entropia **a mano, coi dadi**.

## L'idea

Lancia un dado tante volte e trasforma i risultati in bit di casualità. Da quei bit si
deriva la frase mnemonica BIP39. Più lanci = più entropia:

- **~99 lanci** di un dado a 6 facce ≈ 256 bit → seed da **24 parole**.
- **~50 lanci** ≈ 128 bit → seed da **12 parole**.

## Come si fa (concetto)

1. Usa un dado **equo** e lancialo registrando ogni risultato, in ordine.
2. Converti la sequenza in entropia (molti wallet e strumenti offline accettano
   direttamente l'input "dice roll" e calcolano loro la mnemonica, aggiungendo il
   checksum corretto).
3. Il wallet ti restituisce le 12/24 parole: trascrivile e custodiscile come qualsiasi
   seed.

Preferisci strumenti **offline / air-gapped** (es. su un dispositivo dedicato o un
hardware wallet che supporta il dice roll), così l'entropia non tocca mai una macchina
connessa.

## Attenzione

- Usa **abbastanza lanci**: troppo pochi = seed debole e attaccabile.
- Non "aggiustare" i risultati a mente né scartare lanci: inquina la casualità.
- Vale la regola di sempre: dopo aver generato la seed, **testa il recupero** prima di
  depositare fondi.

Non è obbligatorio per tutti — ma è la forma più pura di "non fidarti, verifica"
applicata alla *nascita* delle tue chiavi.
