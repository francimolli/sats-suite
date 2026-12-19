---
title: Firma offline (air-gap)
slug: airgap
summary: Tieni le chiavi su un dispositivo mai connesso a internet, e firma senza esporle.
topic: Self-custody
sourceTitle: Electrum Airgap
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/electrum-airgap/it.md
sourceAuthor: Plan ₿ Network
related: dashboard,proof
relatedArticles: watch-only,verify-downloads
---

Un **hot wallet** (sempre online) è comodo ma esposto: se il dispositivo è compromesso, le
chiavi possono essere rubate. Il **cold storage air-gapped** elimina il rischio alla radice:
le chiavi private vivono su un dispositivo **mai connesso a internet**, e non lo lasciano
mai.

Non serve per forza un hardware wallet dedicato: basta il concetto dei **due dispositivi**.

## I due dispositivi

- **Dispositivo offline ("cold")**: un vecchio computer/telefono a cui impedisci *per
  sempre* la connessione a internet. Qui vivono le chiavi private e qui si **firma**.
- **Dispositivo online ("watch-only")**: il tuo computer di tutti i giorni, con un wallet
  in sola lettura (vedi wallet watch-only) che vede i saldi e **prepara** le transazioni,
  ma non ha le chiavi.

## Il flusso della firma

1. Sull'online (watch-only) **componi** la transazione (destinatario, importo) → ottieni
   una **PSBT** (transazione parzialmente firmata).
2. **Trasferisci** la PSBT all'offline **senza rete**: QR code o chiavetta USB.
3. Sull'offline **verifichi e firmi** la transazione con le chiavi.
4. Riporti la transazione firmata sull'online, che la **trasmette** alla rete.

Le chiavi private non toccano **mai** un dispositivo connesso. Un malware sull'online, al
massimo, vede i saldi — non può rubare nulla.

## Accortezze

- Verifica **sempre** l'importo e l'indirizzo **sullo schermo offline** prima di firmare
  (un malware sull'online potrebbe proporti un indirizzo falso).
- Installa il software solo da fonti **verificate** (vedi la guida sulla verifica dei download).
- Resta valido tutto il resto: backup della seed, test di recupero, custodia.

È il principio di ogni hardware wallet — e puoi sperimentarlo anche con due computer e un
wallet come Electrum.
