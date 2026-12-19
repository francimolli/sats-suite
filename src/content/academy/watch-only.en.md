---
title: Watch-only wallets
slug: watch-only
summary: Observe your funds without exposing the keys: the very idea behind this dashboard.
topic: Self-custody
sourceTitle: Sentinel
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/wallet/sentinel/en.md
sourceAuthor: Plan ₿ Network
related: dashboard,proof
relatedArticles: airgap,utxo-labelling
---

A **watch-only wallet** is software that lets you **observe** a wallet — balance,
transactions, new addresses — **without holding the private keys**. It sees everything,
it can spend nothing.

How? You give it only the **extended public key** (xpub/ypub/zpub) or some addresses.
From that it derives your addresses and reads their state on the blockchain. This is
exactly the principle behind this suite's Dashboard.

## What it's for

- **Monitor cold storage** without ever powering on the device that holds the keys. Check
  balances from your phone; the keys stay offline.
- **Receive payments** safely: you can generate fresh receiving addresses without exposing
  anything.
- **Accounting and verification**: keep an eye on multiple wallets in one place.

## Why it's safe

Public keys can generate addresses and read, but **not sign**. Even if the device running
the watch-only wallet is compromised, funds can't be spent: spending needs the private
key, which lives elsewhere (ideally **air-gapped**).

## Good to know

- **Privacy**: giving an xpub to an app reveals *all* your addresses to that service. To
  avoid losing privacy, use a watch-only wallet that points at **your node**, not a
  third-party server.
- Watch-only is half of the pair: observe here, **sign offline** (see the air-gap signing
  guide). Together they form a secure, convenient cold setup.
