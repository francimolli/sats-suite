---
title: Labelling your UTXOs
slug: utxo-labelling
summary: Labels are the memory of your privacy: without them, coin control is blind.
topic: Privacy
sourceTitle: UTXO Labelling
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/privacy/utxo-labelling/en.md
sourceAuthor: Plan ₿ Network
related: dashboard,txstory
relatedArticles: coin-control
---

*Labelling* is the practice of adding an **annotation** to a UTXO (or an address/transaction) in your wallet. Labels are stored **locally** by the software: they never hit the blockchain and are visible to no one else.

It sounds like a bookkeeping detail. In reality it's what makes **coin control** possible: without knowing *what* each UTXO is and *where it came from*, choosing which to spend together is a blind operation.

## Why it matters for privacy

Recall the coin-control risk: spending UTXOs of different origins together links them publicly. But months later, how do you remember that this UTXO came from a KYC exchange and that one from a peer-to-peer trade? **You don't** — unless you labelled it.

Labels are your wallet's **memory**: they turn an anonymous list of amounts into information you can act on.

## What to label, and how

- **Origin**: "KYC exchange", "P2P no-KYC", "salary", "gift".
- **Intended use**: "long-term savings", "spending".
- **Sensitivity**: flag what you don't want linked to your identity.

Practical tips:

- Label **immediately**, at receipt time: you'll forget later.
- Be **consistent** in your conventions (same names, same categories).
- Label the **change** after a spend too, so you don't lose the trail.

## Portability (BIP-329)

Labels live inside a single wallet, but the **BIP-329** standard defines a common format to **export and import** them across different wallets. Using it avoids losing your "privacy memory" when you switch software, and makes label backups part of your custody routine.
