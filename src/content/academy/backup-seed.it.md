---
title: Salvare la seed phrase
slug: backup-seed
summary: Come custodire la frase mnemonica senza perdere l'accesso ai fondi — né regalarli a qualcun altro.
topic: Self-custody
sourceTitle: Salvare la propria frase mnemonica
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/backup-mnemonic/it.md
sourceAuthor: Plan ₿ Network
related: inheritance,sandbox
relatedArticles: passphrase,recovery-test
---

Quando crei un wallet — software o hardware — ricevi una **frase mnemonica** di 12 o 24 parole. Da quelle parole si derivano *tutte* le chiavi private che controllano i tuoi bitcoin. Il dispositivo è solo una finestra: la seed **è** il wallet.

Due rischi opposti, entrambi fatali:

- **Perderla** → nessuno recupera i fondi, nemmeno tu.
- **Esporla** → chiunque la legga può spendere tutto, senza toccare il tuo dispositivo.

Custodire bene la seed significa difendersi da entrambi contemporaneamente.

## Regole che non si negoziano

- **Mai in digitale.** Niente foto, note sul telefono, email, cloud, screenshot, password manager. Un file è copiabile e sincronizzabile a tua insaputa.
- **Mai condividerla.** Nessun exchange, supporto o "verifica" legittima la chiede. Chi la chiede, ti sta derubando.
- **Trascrivila a mano** dal dispositivo, verificando parola per parola. L'ordine conta: una parola fuori posto è un altro wallet.

## Dove e come conservarla

Il supporto cartaceo funziona, ma teme acqua e fuoco. Per importi rilevanti, incidi le parole su una **piastra metallica**.

Pensa a tre minacce separate e difenditi da tutte:

- **Smarrimento/danno** → tieni più copie.
- **Furto** → in luoghi non ovvi, non insieme al dispositivo.
- **Disastro** (incendio, allagamento) → copie in posizioni geografiche diverse.

Il compromesso classico: **2 copie in due luoghi distinti e sicuri**. Più copie = più resilienza al disastro, ma più superfici da cui possono rubarti. Scegli il punto d'equilibrio in base a quanto custodisci.

## La passphrase, in breve

Una **passphrase** (BIP-39, la "25ª parola") aggiunge un segreto che scegli tu e che va conservato *separatamente* dalle 12/24 parole. Alza l'asticella per un ladro, ma se la dimentichi i fondi sono irraggiungibili. Approfondisci nell'articolo dedicato.

## Verifica, prima di aver bisogno

Un backup non testato non è un backup. Dopo averlo scritto, prova un **recupero su un wallet pulito** (anche senza fondi reali) per confermare che le parole, l'ordine ed eventuale passphrase riportino davvero al wallet giusto. Meglio scoprire un errore oggi che nel momento peggiore.
