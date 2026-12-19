---
title: The passphrase (BIP-39)
slug: passphrase
summary: The "25th word": what it adds to the seed, when it makes sense, and how not to lose your funds.
topic: Self-custody
sourceTitle: BIP-39 Passphrase
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/passphrase/en.md
sourceAuthor: Plan ₿ Network
related: sandbox,dashboard
relatedArticles: backup-seed
---

The 12- or 24-word seed is a **single point of failure**: whoever gets it, gets the funds. The BIP-39 **passphrase** is an optional password you choose, added to the seed during key derivation.

Don't confuse it with your hardware wallet's **PIN** or the password that unlocks the app: those protect access to the device. The passphrase instead **enters the math** that generates the keys.

## What it actually does

The passphrase alters the seed from which keys are born. Direct consequence:

- **seed + passphrase A** → one wallet
- **seed + passphrase B** → a completely different wallet
- **seed without passphrase** → yet another wallet

Every passphrase opens a distinct, valid wallet. So even if someone steals your 12/24 words, **without the passphrase they can't reach the funds** it protects.

## The flip side

The passphrase is not recoverable. **If you forget it, the bitcoin are lost** — exactly as if you'd lost the seed. And it must be stored **separately** from the seed: keeping them together defeats the purpose.

Two common mistakes:

- Making it trivial ("1234", a dictionary word): it gets guessed.
- Making it so complex you can't reproduce it with certainty: you lock yourself out.

## When it makes sense

- **Second layer** against physical theft of the seed.
- **Plausible deniability**: a "decoy" wallet without passphrase holding a small balance, and the real wallet behind the passphrase.

It's not mandatory. It adds security **and** operational risk: adopt it only with a solid, tested plan to store and remember it. As always: **verify recovery** (seed + passphrase) on a clean wallet before trusting it with real funds.
