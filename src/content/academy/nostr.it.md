---
title: Cos'è Nostr
slug: nostr
summary: Un social resistente alla censura basato su chiavi crittografiche — niente account, nessun padrone.
topic: Sovranità
sourceTitle: Nostr
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/node/nostr/it.md
sourceAuthor: Plan ₿ Network
related: ""
relatedArticles: backup-seed
---

**Nostr** ("Notes and Other Stuff Transmitted by Relays") è un protocollo aperto e
semplice per una rete sociale **resistente alla censura**. Non è un'azienda né
un'app sola: è uno standard che chiunque può implementare — l'equivalente "libero" di
Twitter/Telegram, senza un padrone che possa bannarti o cancellarti.

È il social nativo dei bitcoiner, e capirlo aiuta a capire anche Bitcoin: entrambi si
basano su **chiavi crittografiche** e su reti senza autorità centrale.

## I tre pezzi

1. **Coppie di chiavi.** La tua identità non è un'email registrata presso un'azienda, ma
   una **coppia di chiavi**: una pubblica (il tuo "username", `npub…`) e una privata
   (`nsec…`) con cui firmi i tuoi messaggi. Nessuno può impersonarti senza la privata.
2. **Client.** L'app che usi per leggere e scrivere. Ne esistono tanti e sono
   intercambiabili: cambi client e **porti con te identità e contatti**, perché vivono
   nelle chiavi, non nell'app.
3. **Relay.** Server che ricevono e ridistribuiscono i messaggi. Pubblichi su più relay;
   se uno ti censura, gli altri continuano. Nessun punto unico di controllo.

## Perché conta (anche per Bitcoin)

- **La chiave privata è tutto.** Chi ha la tua `nsec` è te — proprio come la seed di un
  wallet. Trattala con la stessa cura: non condividerla, conservala al sicuro.
- **Resistenza alla censura e portabilità**: stessi valori di Bitcoin, applicati alla
  comunicazione.
- È il canale dove la community Bitcoin **si trova e condivide** — utile da conoscere se
  vuoi partecipare o far conoscere un progetto.

Attenzione: la `nsec` spesso non è recuperabile se la perdi. Backup come per una seed.
