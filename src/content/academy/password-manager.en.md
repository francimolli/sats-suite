---
title: Password managers
slug: password-manager
summary: One strong, unique password per account, without memorizing them. The baseline of digital hygiene.
topic: Security
sourceTitle: KeePass
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/computer-security/keepass/en.md
sourceAuthor: Plan ₿ Network
related: proof
relatedArticles: verify-downloads,grapheneos
---

You have dozens of accounts: exchanges, email, cloud, social. Unable to remember dozens
of different passwords, the temptation is to **reuse one** (or vary it slightly). That's
the most dangerous mistake: if one site is breached, attackers try those same credentials
everywhere (*credential stuffing*) — and your email, often the key to everything else, is
the first to fall.

Rule #1: **a unique, strong password for every account**. Impossible by memory → you need
a **password manager**.

## What it does

A password manager is an encrypted "vault" that:
- **generates** long, random passwords,
- **stores** them encrypted,
- **fills them in** for you when needed.

You only have to remember **one** password: the master password that opens the vault. Make
it **long and strong** — ideally a multi-word passphrase — because it protects everything else.

## Local vs cloud

- **Local** (e.g. KeePass and forks): the encrypted database is a file you control, on your
  device. Maximum sovereignty, backups are on you.
- **Cloud** (e.g. Bitwarden): convenient, synced across devices, client-side encrypted. More
  convenient, you rely on the service for syncing.

Both are fine; choose based on how much you want to control yourself.

## Notes for bitcoiners

- **The seed does NOT go in the password manager.** The seed stays offline, on paper or
  metal. The password manager is for accounts and logins, not for your bitcoin keys.
- Enable **2FA** everywhere (prefer a TOTP app or a hardware key, not SMS).
- **Back up** the database (if local) and download the app only from **verified** sources.
