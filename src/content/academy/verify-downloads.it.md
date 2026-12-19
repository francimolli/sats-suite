---
title: Verificare i download
slug: verify-downloads
summary: Prima di installare un wallet, controlla che non sia stato manomesso: hash e firma.
topic: Sicurezza
sourceTitle: Verificare integrità e autenticità del software
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/computer-security/integrity-authenticity/it.md
sourceAuthor: Plan ₿ Network
related: proof
relatedArticles: backup-seed,run-a-node
---

Quando scarichi un software — soprattutto un **wallet** — devi assicurarti di due cose:
che il file **non sia stato alterato** (integrità) e che provenga **davvero dagli
sviluppatori** ufficiali (autenticità). Un wallet manomesso può rubarti tutto.

Si verificano con due strumenti complementari.

## 1. Integrità: l'hash

Gli sviluppatori pubblicano l'**hash** (es. SHA-256) del file: un'impronta digitale
univoca. Tu calcoli l'hash del file scaricato e lo **confronti** con quello pubblicato.

- Coincide → il file è bit-per-bit quello atteso.
- Differisce → scartalo: è corrotto o manomesso.

Da solo però l'hash non basta: se un attaccante sostituisse *anche* la pagina con
l'hash, verificheresti contro un valore falso. Serve il secondo passo.

## 2. Autenticità: la firma

Il file degli hash è **firmato con la chiave PGP** degli sviluppatori. Verificando
quella firma confermi che l'elenco degli hash viene *davvero* da loro e non da un
impostore. In pratica:

1. Ottieni la **chiave pubblica** degli sviluppatori (da più fonti indipendenti, per
   fidarti che sia quella giusta).
2. Verifica la **firma** del file degli hash con quella chiave.
3. Poi confronta l'hash del tuo download con la lista ormai verificata.

Strumenti come **GnuPG (GPG)** fanno firma e verifica.

## Perché vale lo sforzo

È la stessa logica di Bitcoin: **non fidarti, verifica**. Cinque minuti di controllo
ti proteggono dal download malevolo, dal mirror compromesso e dall'attacco "man in the
middle". Fallo *sempre* per wallet e software del nodo.
