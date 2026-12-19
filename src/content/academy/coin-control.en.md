---
title: Coin control and privacy
slug: coin-control
summary: Why spending is the most delicate moment for privacy, and how UTXOs give you control.
topic: Privacy
sourceTitle: Coin Control
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/privacy/coin-control/en.md
sourceAuthor: Plan ₿ Network / Officine Bitcoin
related: txstory,dashboard
relatedArticles: utxo-labelling
---

Bitcoin's strength is **transparency**: every transaction is public and verifiable by anyone. Great against fraud — but that same transparency is a challenge for **privacy**. Stacking sats is relatively easy; it's when **spending** that you expose yourself most.

## What happens when you spend

Bitcoin has no "balances" or "accounts": it has **UTXOs** (Unspent Transaction Outputs), indivisible coins each with its own history. Your balance is the sum of the UTXOs you control.

To spend a UTXO you must **prove ownership**: you expose the public key and produce a signature. Spending is therefore an act to perform **consciously and with the most control possible** — because it publicly links what you move.

## The problem: UTXOs that get "tainted"

When a transaction uses several UTXOs as inputs, you reveal to the world that they **all belong to the same owner** (common-input-ownership). This is how analytics firms group your funds into a single cluster.

Example: you have a UTXO from a no-KYC purchase and one from an exchange tied to your identity. If you spend them **together**, you link your identity to the first one too. The damage is done and stays public forever.

## The solution: coin control

**Coin control** is the feature, present in serious wallets (Sparrow, Electrum, etc.), that lets you **manually choose which UTXOs** to use in a transaction, instead of letting the software pick automatically.

Good practices:

- **Label your UTXOs** on arrival: origin, KYC or not, intended purpose.
- **Don't mix** UTXOs from sources you want to keep separate.
- **Avoid address reuse**: a fresh address for every receipt.
- Mind the **change**: it comes back to you, but can re-link outputs.

Coin control doesn't make you anonymous, but it gives you back **control over what you link to what**. It's the hygienic baseline of on-chain privacy: deciding consciously, UTXO by UTXO, before you sign.
