---
title: Generating a seed with dice
slug: dice-seed
summary: Don't even trust the generator: create your own entropy by hand, with dice.
topic: Self-custody
sourceTitle: Mnemonic Phrase - Dice Roll
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/generate-mnemonic-phrase/en.md
sourceAuthor: Plan ₿ Network
related: sandbox,inheritance
relatedArticles: backup-seed,recovery-test
---

Your seed is born from **entropy**: random numbers. Normally the wallet generates it,
and in the vast majority of cases that's perfectly fine. But if you want certainty that
you don't depend on the device's generator (bugs, backdoors, compromised hardware), you
can produce the entropy **by hand, with dice**.

## The idea

Roll a die many times and turn the results into bits of randomness. From those bits the
BIP39 mnemonic is derived. More rolls = more entropy:

- **~99 rolls** of a 6-sided die ≈ 256 bits → a **24-word** seed.
- **~50 rolls** ≈ 128 bits → a **12-word** seed.

## How it's done (concept)

1. Use a **fair** die and roll it, recording each result in order.
2. Convert the sequence into entropy (many wallets and offline tools accept "dice roll"
   input directly and compute the mnemonic for you, adding the correct checksum).
3. The wallet returns your 12/24 words: write them down and safeguard them like any seed.

Prefer **offline / air-gapped** tools (e.g. a dedicated device or a hardware wallet that
supports dice rolls), so the entropy never touches a connected machine.

## Watch out

- Use **enough rolls**: too few = a weak, attackable seed.
- Don't "adjust" results in your head or discard rolls: it pollutes the randomness.
- The usual rule applies: after generating the seed, **test recovery** before depositing
  funds.

It's not mandatory for everyone — but it's the purest form of "don't trust, verify"
applied to the *birth* of your keys.
