---
title: BIP-85 — many seeds from one
slug: bip85
summary: A single master backup that deterministically generates endless child seeds.
topic: Self-custody
sourceTitle: BIP-85
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/bip-85/en.md
sourceAuthor: Plan ₿ Network
related: sandbox
relatedArticles: passphrase,backup-seed
---

Managing many separate seeds — one per wallet, for family, for experiments — means many
backups to protect. **BIP-85** solves this: from **a single master seed** you
deterministically derive an unlimited number of **child seeds**.

## How it works, briefly

From the master seed, choosing an **index** (0, 1, 2, …), BIP-85 produces a new, complete
and independent mnemonic phrase. Same master + same index → **always the same** child seed.

Practical consequence: you only need to **safeguard the master**. Every child can be
recreated on demand, with no separate backup.

## What it's for

- **Many wallets without many backups**: a daily wallet, a savings one, a "toy" one — all
  derived, one secret to protect.
- **Throwaway seeds** for testing or lending a device.
- Generating other kinds of secrets (e.g. passwords) deterministically.

## Important cautions

- The **master becomes the single critical point**: lose it and you lose *all* children;
  expose it and you expose them all. Safeguard it with maximum care (see backing up the seed).
- Children **are not isolated from the master**: whoever has the master derives them all.
  Don't use BIP-85 to create "compartments" against someone who already knows the master;
  for that you need truly separate seeds or a passphrase.
- Note **which index** maps to which wallet, or you'll have to hunt for it.

Powerful for reducing the number of backups, but it concentrates risk: adopt it only with
a solid plan and, as always, **test recovery** of a child before trusting it.
