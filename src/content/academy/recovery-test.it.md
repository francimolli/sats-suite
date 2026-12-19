---
title: Testare il recupero del wallet
slug: recovery-test
summary: Un backup non verificato non è un backup. Come fare un "dry-run" di recupero prima di depositare fondi.
topic: Self-custody
sourceTitle: Recovery Test
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/recovery-test/it.md
sourceAuthor: Plan ₿ Network
related: inheritance,sandbox
relatedArticles: backup-seed,passphrase
---

Hai scritto la tua seed phrase. Ma sei **sicuro** che sia corretta e che tu sappia usarla? L'unico modo per esserne certi è provarla — **prima** di affidarle bitcoin veri. Si chiama *recovery test* (test di recupero "a secco").

## Perché farlo

Gli errori che un test scopre sono esattamente quelli che altrimenti scopriresti nel momento peggiore:

- una **parola trascritta male** o illeggibile;
- **l'ordine** sbagliato;
- una **passphrase** che credevi di ricordare e invece no;
- il **tipo di wallet** sbagliato in fase di ripristino (derivation path diverso → indirizzi diversi).

Testare costa cinque minuti. Non testare può costare tutto.

## Il metodo "dry-run"

L'idea è simulare un ripristino **senza mettere a rischio i fondi**:

1. Procurati un wallet pulito — un secondo hardware wallet, oppure l'app di un wallet in modalità "ripristina", meglio se su un dispositivo offline/temporaneo.
2. Avvia la procedura di **ripristino da seed** e inserisci le tue 12/24 parole (ed eventuale passphrase).
3. Confronta: il wallet ripristinato deve mostrare **gli stessi indirizzi di ricezione** del tuo wallet originale. Se il primo indirizzo coincide, la seed è corretta.
4. Al termine, se hai usato un dispositivo condiviso, **cancella** il wallet di test.

## Dopo il test

Se gli indirizzi coincidono, il tuo backup è valido e sai eseguire un recupero reale. Ripeti il test **quando cambia qualcosa** di importante (nuovo backup, passphrase, trasloco delle copie). E ricorda: chi erediterà i tuoi fondi dovrebbe poter fare lo stesso — è il senso di un buon piano di eredità.
