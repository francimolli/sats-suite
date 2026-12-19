---
title: Testing your wallet recovery
slug: recovery-test
summary: An unverified backup is not a backup. How to do a recovery "dry-run" before depositing funds.
topic: Self-custody
sourceTitle: Recovery Test
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/recovery-test/en.md
sourceAuthor: Plan ₿ Network
related: inheritance,sandbox
relatedArticles: backup-seed,passphrase
---

You've written down your seed phrase. But are you **sure** it's correct and that you know how to use it? The only way to be certain is to try it — **before** entrusting it with real bitcoin. This is called a *recovery test* (a "dry-run" restore).

## Why do it

The mistakes a test catches are exactly the ones you'd otherwise discover at the worst moment:

- a **miswritten** or illegible word;
- the wrong **order**;
- a **passphrase** you thought you remembered but didn't;
- the wrong **wallet type** at restore time (different derivation path → different addresses).

Testing costs five minutes. Not testing can cost everything.

## The "dry-run" method

The idea is to simulate a restore **without putting funds at risk**:

1. Get a clean wallet — a second hardware wallet, or a wallet app in "restore" mode, ideally on an offline/temporary device.
2. Start the **restore-from-seed** procedure and enter your 12/24 words (and any passphrase).
3. Compare: the restored wallet must show **the same receiving addresses** as your original wallet. If the first address matches, the seed is correct.
4. When done, if you used a shared device, **wipe** the test wallet.

## After the test

If the addresses match, your backup is valid and you know how to perform a real recovery. Repeat the test **whenever something important changes** (new backup, passphrase, moving your copies). And remember: whoever inherits your funds should be able to do the same — that's the point of a good inheritance plan.
