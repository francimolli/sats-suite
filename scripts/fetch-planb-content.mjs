#!/usr/bin/env node
/*
 * Vendoring dei contenuti sorgente di Plan ₿ Network (CC BY-SA 4.0).
 * Scarica i file markdown selezionati in src/content/_sources/ come
 * provenienza per gli adattamenti pubblicati in src/content/academy/.
 *
 * Uso: node scripts/fetch-planb-content.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "src/content/_sources");

// jsDelivr serve i file di GitHub con CORS e caching affidabile.
const CDN =
  "https://cdn.jsdelivr.net/gh/PlanB-Network/bitcoin-educational-content@dev/tutorials";
const RAW =
  "https://raw.githubusercontent.com/PlanB-Network/bitcoin-educational-content/dev/tutorials";

async function fetchSource(path) {
  for (const base of [CDN, RAW]) {
    const res = await fetch(`${base}/${path}`);
    if (res.ok) return res.text();
  }
  return null;
}

// slug di destinazione -> percorso nel repo sorgente (lingua italiana)
const SOURCES = {
  "backup-seed": "wallet/backup-mnemonic/it.md",
  passphrase: "wallet/passphrase/it.md",
  "coin-control": "privacy/coin-control/it.md",
  "recovery-test": "wallet/recovery-test/it.md",
  "utxo-labelling": "privacy/utxo-labelling/it.md",
  "run-a-node": "node/umbrel/it.md",
  "no-kyc": "exchange/robosats/it.md",
  "verify-downloads": "computer-security/integrity-authenticity/it.md",
  "multisig": "wallet/sparrow-multisig/it.md",
  "dice-seed": "wallet/generate-mnemonic-phrase/it.md",
  bip85: "wallet/bip-85/it.md",
  payjoin: "privacy/payjoin/it.md",
  grapheneos: "computer-security/grapheneos/it.md",
  "watch-only": "wallet/sentinel/it.md",
  nostr: "node/nostr/it.md",
  "password-manager": "computer-security/keepass/it.md",
  airgap: "wallet/electrum-airgap/it.md",
};

async function main() {
  await mkdir(OUT, { recursive: true });
  for (const [slug, path] of Object.entries(SOURCES)) {
    process.stdout.write(`↓ ${slug}  (${path}) … `);
    const md = await fetchSource(path);
    if (!md) {
      console.log("FALLITO");
      continue;
    }
    const header =
      `<!-- Sorgente: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/${path}\n` +
      `     Licenza: CC BY-SA 4.0 — Plan ₿ Network -->\n\n`;
    await writeFile(resolve(OUT, `${slug}.src.md`), header + md, "utf8");
    console.log("ok");
  }
  console.log(`\nSorgenti salvati in src/content/_sources/`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
