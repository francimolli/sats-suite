# Sats Suite

**Live:** https://www.payinbitcoin.org · **Source:** https://github.com/francimolli/sats-suite

A collection of **read-only Bitcoin tools** for understanding, self-custodying and
living calmly with your bitcoin. Everything runs **client-side in your browser**:
no private keys, no login, no tracking, no backend.

Bilingual (🇮🇹 Italiano / 🇬🇧 English).

## Tools

| Tool | What it does |
|------|--------------|
| **Self-custody Dashboard** | Balance of all your addresses and wallets (`xpub`/`ypub`/`zpub`) at a glance. |
| **Tx Story** | Paste a `txid` and it explains the transaction step by step, in plain language. |
| **Time Machine** | DCA vs lump-sum, compared on ~8 years of real price history. |
| **Inheritance Plan** | A guided, printable document so your heirs can recover the funds. |
| **Zen Mode** | An anti-panic dashboard: price hidden by default, focus on the long run. |
| **Proof of Reserves** | Verify a signed message to prove control of an address without spending. |
| **Self-custody Gym** | Learn seeds, multisig, backup and recovery by practising — risk-free. |
| **Academy** | Short guides on custody and privacy, adapted from Plan ₿ Network. |

## Privacy & trust

- **Read-only by design.** The app only ever handles *public* addresses and extended
  *public* keys. It cannot request, derive or transmit a private key or seed.
- **No data leaves your browser.** Wallets, preferences and plans are stored in
  `localStorage` on your device. There is no server, no account, no analytics.
- **Verify, don't trust.** The code is open source and the production build is
  reproducible — see [`/verify`](#) in the running app.
- **Your node, your rules.** On-chain and price data come from public APIs
  (mempool.space, CoinGecko, Bitstamp). Pointing the data layer at your own node /
  Electrum / mempool instance is on the roadmap.

> ⚠️ This is a demonstrative prototype. It is **not financial advice**.

## Tech

- **Vite + React + TypeScript**, zero backend.
- Cryptography by [`@scure/bip32`](https://github.com/paulmillr/scure-bip32),
  [`@noble/curves`](https://github.com/paulmillr/noble-curves) and
  [`@noble/hashes`](https://github.com/paulmillr/noble-hashes) — audited, minimal,
  no custom crypto.
- Self-hosted fonts (Inter, JetBrains Mono); no external font/CDN calls.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm test           # unit tests (crypto vectors)
```

Refresh the vendored Academy source content:

```bash
node scripts/fetch-planb-content.mjs
```

## Tests

The trust-critical crypto is covered by unit tests against the official BIP
vectors (BIP44/49/84 address derivation and BIP-137 message signature
verification):

```bash
npm test
```

## Licensing

This project is **dual-licensed**:

- **Code** — [MIT](./LICENSE).
- **Educational content** in `src/content/academy/` — **CC BY-SA 4.0**, adapted from
  [Plan ₿ Network](https://github.com/PlanB-Network/bitcoin-educational-content).
  See [`CONTENT_LICENSE.md`](./CONTENT_LICENSE.md).

## Credits

Educational content adapted from **Plan ₿ Network** (CC BY-SA 4.0). On-chain data
from mempool.space; prices from CoinGecko and Bitstamp.
