---
title: Backing up your seed phrase
slug: backup-seed
summary: How to safeguard your mnemonic without losing access to your funds — or handing them to someone else.
topic: Self-custody
sourceTitle: Backing up your mnemonic phrase
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/backup-mnemonic/en.md
sourceAuthor: Plan ₿ Network
related: inheritance,sandbox
relatedArticles: passphrase,recovery-test
---

When you create a wallet — software or hardware — you get a **mnemonic phrase** of 12 or 24 words. *All* the private keys that control your bitcoin are derived from those words. The device is just a window: the seed **is** the wallet.

Two opposite risks, both fatal:

- **Losing it** → no one recovers the funds, not even you.
- **Exposing it** → anyone who reads it can spend everything, without touching your device.

Backing up the seed well means defending against both at once.

## Non-negotiable rules

- **Never digital.** No photos, phone notes, email, cloud, screenshots, password managers. A file can be copied and synced without your knowledge.
- **Never share it.** No exchange, support desk or legitimate "verification" asks for it. Whoever asks is robbing you.
- **Write it by hand** from the device, checking word by word. Order matters: one word out of place is a different wallet.

## Where and how to store it

Paper works, but fears water and fire. For meaningful amounts, engrave the words on a **metal plate**.

Think of three separate threats and defend against all:

- **Loss/damage** → keep multiple copies.
- **Theft** → in non-obvious places, not next to the device.
- **Disaster** (fire, flood) → copies in different geographic locations.

The classic trade-off: **2 copies in two distinct, secure places**. More copies = more disaster resilience, but more surfaces to be stolen from. Pick the balance based on how much you hold.

## The passphrase, briefly

A **passphrase** (BIP-39, the "25th word") adds a secret you choose, to be stored *separately* from the 12/24 words. It raises the bar for a thief, but if you forget it the funds are unreachable. See the dedicated article.

## Verify, before you need to

An untested backup is not a backup. After writing it, try a **recovery on a clean wallet** (even with no real funds) to confirm the words, order and any passphrase truly lead back to the right wallet. Better to find a mistake today than at the worst moment.
