---
title: Gestore di password
slug: password-manager
summary: Una password unica e forte per ogni account, senza doverle ricordare. La base dell'igiene digitale.
topic: Sicurezza
sourceTitle: KeePass
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/computer-security/keepass/it.md
sourceAuthor: Plan ₿ Network
related: proof
relatedArticles: verify-downloads,grapheneos
---

Hai decine di account: exchange, email, cloud, social. Non potendo ricordare decine di
password diverse, la tentazione è **riutilizzarne una** (o variarla leggermente). È
l'errore più pericoloso: se un sito viene violato, gli attaccanti provano quelle stesse
credenziali ovunque (*credential stuffing*) — e la tua email, spesso la chiave di accesso
a tutto il resto, è la prima a cadere.

La regola n.1: **una password unica e forte per ogni account**. Impossibile a memoria →
serve un **gestore di password**.

## Cosa fa

Un password manager è una "cassaforte" cifrata che:
- **genera** password lunghe e casuali,
- le **memorizza** cifrate,
- le **compila** per te al bisogno.

Tu devi ricordare **una sola** password: quella principale (*master password*) che apre
la cassaforte. Falla **lunga e robusta** — meglio una passphrase di più parole — perché
protegge tutto il resto.

## Locale vs cloud

- **Locale** (es. KeePass e derivati): il database cifrato è un file che controlli tu,
  sul tuo dispositivo. Massima sovranità, backup a carico tuo.
- **Cloud** (es. Bitwarden): comodo, sincronizzato tra dispositivi, cifrato lato client.
  Più comodo, ti affidi al servizio per la sincronizzazione.

Entrambi vanno bene; scegli in base a quanto vuoi controllare tu.

## Note per bitcoiner

- **La seed NON va nel password manager.** La seed resta offline, su carta o metallo. Il
  password manager è per account e login, non per le chiavi dei bitcoin.
- Attiva ovunque la **2FA** (meglio app TOTP o chiave hardware, non SMS).
- Fai **backup** del database (se locale) e scarica l'app solo da fonti **verificate**.
