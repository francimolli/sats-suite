---
title: La passphrase (BIP-39)
slug: passphrase
summary: La "25ª parola": cosa aggiunge alla seed, quando ha senso e come non perderci i fondi.
topic: Self-custody
sourceTitle: BIP-39 Passphrase
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/passphrase/it.md
sourceAuthor: Plan ₿ Network
related: sandbox,dashboard
relatedArticles: backup-seed
---

La seed di 12 o 24 parole è un **punto di fallimento unico**: chi la ottiene, ottiene i fondi. La **passphrase** BIP-39 è una password opzionale che scegli tu e che si aggiunge alla seed nel processo di derivazione delle chiavi.

Non confonderla con il **PIN** dell'hardware wallet o con la password che sblocca l'app: quelli proteggono l'accesso al dispositivo. La passphrase invece **entra nella matematica** che genera le chiavi.

## Cosa fa, concretamente

La passphrase altera il seme da cui nascono le chiavi. Conseguenza diretta:

- **seed + passphrase A** → un wallet
- **seed + passphrase B** → un wallet completamente diverso
- **seed senza passphrase** → un terzo wallet ancora

Ogni passphrase apre un wallet distinto, tutti validi. Così, anche se qualcuno ruba le tue 12/24 parole, **senza la passphrase non raggiunge i fondi** protetti da essa.

## Il rovescio della medaglia

La passphrase non è recuperabile. **Se la dimentichi, i bitcoin sono persi** — esattamente come se avessi perso la seed. E va custodita **separatamente** dalla seed: tenerle insieme annulla il vantaggio.

Due errori frequenti:

- Sceglierla banale ("1234", una parola del dizionario): si indovina.
- Sceglierla così complessa da non riuscire a riprodurla con certezza: ti chiudi fuori da solo.

## Quando ha senso

- **Secondo strato** contro il furto fisico della seed.
- **Plausible deniability**: un wallet "esca" senza passphrase con un piccolo saldo, e il wallet reale dietro la passphrase.

Non è obbligatoria. Aggiunge sicurezza **e** rischio operativo: adottala solo se hai un piano solido e testato per conservarla e ricordarla. Come sempre: **verifica il recupero** (seed + passphrase) su un wallet pulito prima di affidarle fondi reali.
