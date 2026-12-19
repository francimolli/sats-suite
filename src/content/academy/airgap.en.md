---
title: Offline signing (air-gap)
slug: airgap
summary: Keep keys on a device never connected to the internet, and sign without exposing them.
topic: Self-custody
sourceTitle: Electrum Airgap
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/electrum-airgap/en.md
sourceAuthor: Plan ₿ Network
related: dashboard,proof
relatedArticles: watch-only,verify-downloads
---

A **hot wallet** (always online) is convenient but exposed: if the device is compromised,
the keys can be stolen. **Air-gapped cold storage** removes the risk at the root: the
private keys live on a device **never connected to the internet**, and never leave it.

You don't necessarily need a dedicated hardware wallet: the **two-device** concept is enough.

## The two devices

- **Offline device ("cold")**: an old computer/phone you keep off the internet *forever*.
  The private keys live here, and signing happens here.
- **Online device ("watch-only")**: your everyday computer, with a read-only wallet (see
  watch-only wallets) that sees balances and **prepares** transactions but has no keys.

## The signing flow

1. On the online (watch-only) device you **compose** the transaction (recipient, amount) →
   you get a **PSBT** (partially signed transaction).
2. **Transfer** the PSBT to the offline device **without a network**: QR code or USB stick.
3. On the offline device you **review and sign** the transaction with the keys.
4. Bring the signed transaction back to the online device, which **broadcasts** it.

The private keys **never** touch a connected device. Malware on the online machine, at
most, sees balances — it can't steal anything.

## Precautions

- **Always** verify the amount and address **on the offline screen** before signing
  (malware on the online device could show you a fake address).
- Install software only from **verified** sources (see the verifying downloads guide).
- Everything else still applies: seed backup, recovery test, custody.

It's the principle behind every hardware wallet — and you can experiment with it using two
computers and a wallet like Electrum.
