---
title: Intro to multisig
slug: multisig
summary: Multiple signatures to spend: no single point of failure. How m-of-n works.
topic: Self-custody
sourceTitle: Sparrow Wallet - Multisig
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/sparrow-multisig/en.md
sourceAuthor: Plan ₿ Network
related: sandbox,inheritance
relatedArticles: passphrase,backup-seed
---

In a normal wallet (**singlesig**), **one** private key is enough to spend. Simple, but
also a **single point of failure**: if that key (or its seed) is stolen or lost, the
funds are at risk.

**Multisig** ("multi-signature") removes that single point: it requires **multiple
signatures**, from different keys, to authorize a spend.

## The m-of-n model

A multisig is set up as **m-of-n**: there are *n* total keys and *m* are needed to sign.
Examples:

- **2-of-3**: three keys, two are enough to spend. One key can be lost or stolen
  without losing the funds or exposing them. The most common for personal custody.
- **3-of-5**: more redundancy and distribution, for larger holdings or organizations.

## Why it's powerful

- **Theft resistance**: a single compromised key isn't enough to steal anything.
- **Loss resistance**: you can lose one key and still recover.
- **Distribution**: keys (and their backups) live in different places — or hands.

## The price you pay

Multisig is more complex: you manage **more keys and more backups**, and crucially you
must keep the wallet **descriptor** / public keys, which are needed to rebuild it and
spend. Losing it complicates (or prevents) recovery.

That's why multisig should be **tested** (recovery test) and well **documented** — it's
also an ideal scenario for a good inheritance plan, where keys are entrusted to
different people or places. Start with a 2-of-3 and add complexity only once you're
comfortable.
