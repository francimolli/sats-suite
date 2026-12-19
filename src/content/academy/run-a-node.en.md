---
title: Running your own node
slug: run-a-node
summary: Your own node is the purest form of "don't trust, verify": your rules, your privacy.
topic: Sovereignty
sourceTitle: Umbrel
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/node/umbrel/en.md
sourceAuthor: Plan ₿ Network
related: dashboard,txstory
relatedArticles: verify-downloads,utxo-labelling
---

A **Bitcoin node** is a computer running the protocol software (Bitcoin Core or an
equivalent client), keeping a copy of the blockchain and **verifying for itself**
every transaction and block against the network's rules.

As long as you use someone else's node (an explorer, an app, an exchange), you're
trusting *their* version of the truth — and revealing what you look up. Your own node
flips both.

## Why have one

- **Don't trust, verify.** You don't accept a balance or a transaction's validity
  because a third party says so: you check it with your own rules.
- **Privacy.** Your queries (balances, addresses) stay home instead of going to a
  service that can profile you.
- **Resilience and censorship.** You broadcast your transactions straight to the
  network, with no intermediary that could filter them.
- **A base for everything else.** Wallets, Lightning and tools can point at *your*
  node instead of public servers.

## The paths, from simplest to most technical

- **Turnkey solutions** (e.g. Umbrel, Start9, myNode, RaspiBlitz): a graphical
  interface on a mini-PC (typically a Raspberry Pi or an old computer). Install in a
  few clicks, manage from the browser. Ideal to start.
- **Bare Bitcoin Core** on Linux/Mac/Windows: maximum control, a bit more command line.

In every case the first sync (downloading and validating the whole blockchain) takes
time and disk space: plan for it.

## After installing

The real payoff comes when you **connect your tools to the node**: your wallet, your
explorer, your dashboards. That's the step that turns convenience into
**sovereignty** — and it's the direction this suite is heading too (being able to
query your own node instead of public APIs).

> Always verify the authenticity of the node software before installing it — see the
> guide on verifying downloads.
