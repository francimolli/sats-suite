---
title: Buying bitcoin without KYC
slug: no-kyc
summary: Why how you buy marks your sats forever, and how to do it peer-to-peer.
topic: Buying
sourceTitle: RoboSats
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/exchange/robosats/en.md
sourceAuthor: Plan ₿ Network / Bitcoin Q&A
related: dashboard
relatedArticles: coin-control,utxo-labelling
---

**KYC** ("Know Your Customer") is the process by which an exchange ties your
**identity** to the bitcoin you buy. Convenient and legal, but with a lasting
consequence: those sats stay linked to your name on the public blockchain, forever.

Buying **without KYC**, typically **peer-to-peer (P2P)**, breaks that link. It's not
about hiding: it's reducing the data surface about you and keeping the privacy that
Bitcoin's transparency would otherwise erode.

## How P2P works

You trade directly with another person (fiat → bitcoin), with no central custodian
holding your funds. The "they won't pay / won't deliver" risk is handled with an
**escrow**: the bitcoin stays locked until both parties keep their side of the deal.

Tools like **RoboSats** make the experience simple and private using Lightning
**hold invoices** as escrow, minimizing custody and trust. Other P2P options: Bisq,
HodlHodl, Peach.

## Good practices

- **Receive to a wallet you control**, not to an exchange.
- **Label** the sats as "no-KYC" right away and **don't mix** them with KYC sats when
  you spend (see coin control): mixing links your identity to the former too.
- Prefer **on-chain receipt to a fresh address** or via Lightning, depending on the tool.

## The rule that matters

The moment of purchase sets the "provenance" of your sats. You can't change it later.
Choose consciously *how* you buy as much as *how much* you buy — it's part of the same
sovereignty hygiene the dashboard and coin control talk about.
