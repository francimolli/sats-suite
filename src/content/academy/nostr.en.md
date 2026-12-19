---
title: What is Nostr
slug: nostr
summary: A censorship-resistant social protocol built on cryptographic keys — no accounts, no owner.
topic: Sovereignty
sourceTitle: Nostr
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/node/nostr/en.md
sourceAuthor: Plan ₿ Network
related: ""
relatedArticles: backup-seed
---

**Nostr** ("Notes and Other Stuff Transmitted by Relays") is an open, simple protocol
for a **censorship-resistant** social network. It's not a company or a single app: it's
a standard anyone can implement — the "free" equivalent of Twitter/Telegram, with no
owner who can ban or delete you.

It's the bitcoiners' native social layer, and understanding it helps you understand
Bitcoin too: both are built on **cryptographic keys** and networks with no central authority.

## The three pieces

1. **Key pairs.** Your identity isn't an email registered with a company, but a **key
   pair**: a public one (your "username", `npub…`) and a private one (`nsec…`) you sign
   your messages with. No one can impersonate you without the private key.
2. **Clients.** The app you use to read and write. There are many and they're
   interchangeable: switch client and you **take your identity and contacts with you**,
   because they live in the keys, not the app.
3. **Relays.** Servers that receive and rebroadcast messages. You publish to multiple
   relays; if one censors you, the others carry on. No single point of control.

## Why it matters (for Bitcoin too)

- **The private key is everything.** Whoever has your `nsec` is you — just like a wallet's
  seed. Treat it with the same care: don't share it, store it safely.
- **Censorship resistance and portability**: the same values as Bitcoin, applied to
  communication.
- It's where the Bitcoin community **gathers and shares** — worth knowing if you want to
  take part or get a project noticed.

Caution: the `nsec` often can't be recovered if you lose it. Back it up like a seed.
