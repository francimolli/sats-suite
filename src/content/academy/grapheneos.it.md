---
title: Telefono sicuro (GrapheneOS)
slug: grapheneos
summary: Il telefono è spesso l'anello debole. GrapheneOS riduce la superficie d'attacco.
topic: Sicurezza
sourceTitle: GrapheneOS
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/computer-security/grapheneos/it.md
sourceAuthor: Plan ₿ Network
related: proof,dashboard
relatedArticles: verify-downloads
---

Puoi avere la miglior custodia del mondo, ma se il **telefono** è compromesso — malware,
tastiere che spiano, app invadenti — la tua sicurezza crolla. Per chi usa wallet mobile,
il sistema operativo conta quanto il wallet.

**GrapheneOS** è un sistema operativo mobile **open-source, senza scopo di lucro**,
basato su Android ma **irrobustito** per privacy e sicurezza, mantenendo la compatibilità
con le app Android. Gira su dispositivi Pixel (scelti per le loro garanzie hardware di
sicurezza).

## Cosa migliora

- **Meno tracciamento**: niente servizi Google di base; i Google Play Services, se li
  vuoi, girano "sandboxed" come normali app, senza privilegi speciali.
- **Hardening**: protezioni di memoria rafforzate, permessi più granulari (incluso il
  permesso di rete per-app), profili utente isolati per compartimentare.
- **Controllo**: decidi tu cosa gira e cosa può accedere a rete, sensori, contatti.

## Per chi tiene bitcoin sul telefono

- Un **profilo dedicato** solo al wallet, separato dal resto.
- App installate solo da fonti fidate e **verificate** (vedi la guida sulla verifica dei
  download).
- Superficie d'attacco ridotta = meno probabilità che un'app ostile spii seed, PIN o
  indirizzi.

## Da sapere

- Richiede un **dispositivo compatibile** (Pixel) e un'installazione iniziale guidata.
- Non è magia: resta fondamentale l'igiene (niente seed sul telefono, app minime,
  aggiornamenti). GrapheneOS **riduce** il rischio, non lo azzera.

È uno dei modi più concreti per applicare "non fidarti, verifica" al dispositivo che
tieni in tasca.
