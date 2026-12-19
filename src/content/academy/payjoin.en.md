---
title: PayJoin
slug: payjoin
summary: A payment where the receiver also contributes inputs: it breaks analysis heuristics.
topic: Privacy
sourceTitle: Payjoin
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/privacy/payjoin/en.md
sourceAuthor: Plan ₿ Network
related: txstory,dashboard
relatedArticles: coin-control,utxo-labelling
---

Analytics firms rely on **heuristics**: assumptions about how typical transactions
"look". One of the most used is *common-input-ownership*: if a transaction has multiple
inputs, they're assumed to all belong to the spender. **PayJoin** (also known as P2EP)
is designed to **break** exactly this assumption.

## The idea

In a normal payment, the inputs belong only to the sender. In a PayJoin, **the receiver
also adds one of their own inputs** to the same transaction. On-chain the result looks
like any ordinary transaction, but the "all inputs belong to the same owner" heuristic
becomes **false**: some inputs are the payer's, some the receiver's.

## Why it matters

- **Misleads analysis**: observers can no longer confidently assume who owns what. And
  they can't even tell *which* transactions are PayJoins, so the doubt contaminates
  normal transactions too — a benefit for everyone.
- **Obfuscated amount**: the receiver's extra input alters the totals, making it harder
  to infer the real amount paid.
- **Free consolidation**: the receiver can merge small UTXOs in the process.

## Practical limits

- It needs the **receiver's cooperation** and software (wallet/processor) that supports
  PayJoin: both parties must participate, often interactively.
- Not yet widespread, but adoption is growing.

PayJoin combines with the other privacy best practices: **coin control**, **labelling**
and no address reuse. None of these alone makes you anonymous, but together they
significantly raise the cost of profiling you.
