---
title: Verifying downloads
slug: verify-downloads
summary: Before installing a wallet, check it hasn't been tampered with: hash and signature.
topic: Security
sourceTitle: Verifying software integrity and authenticity
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/computer-security/integrity-authenticity/en.md
sourceAuthor: Plan ₿ Network
related: proof
relatedArticles: backup-seed,run-a-node
---

When you download software — especially a **wallet** — you must be sure of two things:
that the file **hasn't been altered** (integrity) and that it **really comes from** the
official developers (authenticity). A tampered wallet can steal everything.

You check these with two complementary tools.

## 1. Integrity: the hash

Developers publish the **hash** (e.g. SHA-256) of the file: a unique fingerprint. You
compute the hash of your downloaded file and **compare** it with the published one.

- Matches → the file is bit-for-bit what was expected.
- Differs → discard it: it's corrupted or tampered with.

On its own, though, the hash isn't enough: if an attacker also swapped the page showing
the hash, you'd verify against a fake value. That's what the second step is for.

## 2. Authenticity: the signature

The hash file is **signed with the developers' PGP key**. Verifying that signature
confirms the list of hashes *really* comes from them and not an impostor. In practice:

1. Get the developers' **public key** (from several independent sources, so you can
   trust it's the right one).
2. Verify the **signature** of the hash file with that key.
3. Then compare your download's hash against the now-verified list.

Tools like **GnuPG (GPG)** handle signing and verification.

## Why it's worth it

It's the same logic as Bitcoin: **don't trust, verify**. Five minutes of checking
protect you from the malicious download, the compromised mirror and the man-in-the-middle
attack. Always do it for wallet and node software.
