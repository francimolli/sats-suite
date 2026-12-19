/* Derivazione indirizzi da chiavi pubbliche estese (xpub/ypub/zpub).
   SOLO chiavi pubbliche: può generare indirizzi e leggerne i saldi,
   mai spendere. Logica verificata contro i vettori ufficiali BIP44/49/84. */

import { HDKey } from "@scure/bip32";
import { secp256k1 } from "@noble/curves/secp256k1";
import { base58check as mkBase58check, base64, bech32 } from "@scure/base";
import { sha256 } from "@noble/hashes/sha256";
import { ripemd160 } from "@noble/hashes/ripemd160";

const base58check = mkBase58check(sha256);
const hash160 = (b: Uint8Array) => ripemd160(sha256(b));

export type Kind = "p2pkh" | "p2sh" | "p2wpkh";

export const KIND_NAME: Record<Kind, string> = {
  p2pkh: "Legacy",
  p2sh: "SegWit",
  p2wpkh: "Native SegWit",
};

const VERSIONS: Record<string, Kind> = {
  "0488b21e": "p2pkh", // xpub
  "049d7cb2": "p2sh", // ypub
  "04b24746": "p2wpkh", // zpub
};

function detect(extKey: string): { kind: Kind; xpub: string } {
  const payload = base58check.decode(extKey); // 78 byte
  let v = "";
  for (let i = 0; i < 4; i++) v += payload[i].toString(16).padStart(2, "0");
  const kind = VERSIONS[v];
  if (!kind) throw new Error("versione chiave sconosciuta");
  const norm = new Uint8Array(payload);
  norm.set([0x04, 0x88, 0xb2, 0x1e], 0); // normalizza a xpub per HDKey
  return { kind, xpub: base58check.encode(norm) };
}

function addrFromPub(pub: Uint8Array, kind: Kind): string {
  const h = hash160(pub);
  if (kind === "p2pkh") return base58check.encode(new Uint8Array([0x00, ...h]));
  if (kind === "p2sh") {
    const redeem = new Uint8Array([0x00, 0x14, ...h]);
    return base58check.encode(new Uint8Array([0x05, ...hash160(redeem)]));
  }
  return bech32.encode("bc", [0, ...bech32.toWords(h)]);
}

export interface Deriver {
  kind: Kind;
  derive(chain: number, index: number): string;
}

export function makeDeriver(extKey: string): Deriver {
  const { kind, xpub } = detect(extKey);
  const node = HDKey.fromExtendedKey(xpub);
  const chains: Record<number, HDKey> = {};
  return {
    kind,
    derive(chain, index) {
      if (!chains[chain]) chains[chain] = node.deriveChild(chain);
      const child = chains[chain].deriveChild(index);
      if (!child.publicKey) throw new Error("no pubkey");
      return addrFromPub(child.publicKey, kind);
    },
  };
}

export function isExtendedKey(s: string): boolean {
  return /^(xpub|ypub|zpub)[1-9A-HJ-NP-Za-km-z]{70,}$/.test(s.trim());
}

export function isValidBtcAddress(a: string): boolean {
  const s = a.trim();
  if (/^[13][a-km-zA-HJ-NP-Z1-9]{25,39}$/.test(s)) return true;
  if (/^bc1[ac-hj-np-z02-9]{11,87}$/.test(s)) return true;
  return false;
}

/* ============================================================
   Verifica firma di messaggio ("Bitcoin Signed Message")
   Prova il controllo di un indirizzo senza spendere. Formato
   BIP-137: si recupera la chiave pubblica e si confronta
   l'indirizzo derivato con quello dichiarato.
   ============================================================ */

const te = new TextEncoder();

function varint(n: number): Uint8Array {
  if (n < 0xfd) return Uint8Array.of(n);
  if (n <= 0xffff) return Uint8Array.of(0xfd, n & 0xff, n >> 8);
  const a = new Uint8Array(5);
  a[0] = 0xfe;
  new DataView(a.buffer).setUint32(1, n, true);
  return a;
}

function concatBytes(...arrs: Uint8Array[]): Uint8Array {
  const total = arrs.reduce((s, a) => s + a.length, 0);
  const out = new Uint8Array(total);
  let o = 0;
  for (const a of arrs) {
    out.set(a, o);
    o += a.length;
  }
  return out;
}

/** Double-SHA256 del messaggio con il prefisso "Bitcoin Signed Message". */
function messageHash(message: string): Uint8Array {
  const magic = "Bitcoin Signed Message:\n";
  const msg = te.encode(message);
  const buf = concatBytes(varint(magic.length), te.encode(magic), varint(msg.length), msg);
  return sha256(sha256(buf));
}

const TYPE_LABEL: Record<string, string> = {
  p2pkh: "Legacy (1…)",
  "p2pkh-uncompressed": "Legacy non compresso (1…)",
  p2sh: "SegWit annidato (3…)",
  p2wpkh: "Native SegWit (bc1…)",
};

export interface VerifyResult {
  valid: boolean;
  matchedType?: string;
  matchedLabel?: string;
  error?: string;
}

export function verifyMessage(
  address: string,
  message: string,
  signatureB64: string
): VerifyResult {
  const addr = address.trim();
  if (!addr) return { valid: false, error: "Inserisci un indirizzo." };

  let sig: Uint8Array;
  try {
    sig = base64.decode(signatureB64.trim());
  } catch {
    return { valid: false, error: "La firma non è in formato base64 valido." };
  }
  if (sig.length !== 65)
    return { valid: false, error: "La firma deve essere di 65 byte (è lunga " + sig.length + ")." };

  const header = sig[0];
  if (header < 27 || header > 42)
    return { valid: false, error: "Byte di intestazione della firma non valido." };

  const recId = (header - 27) & 3;
  const h = messageHash(message);

  let pubC: Uint8Array, pubU: Uint8Array;
  try {
    const point = secp256k1.Signature.fromCompact(sig.slice(1))
      .addRecoveryBit(recId)
      .recoverPublicKey(h);
    pubC = point.toRawBytes(true);
    pubU = point.toRawBytes(false);
  } catch {
    return { valid: false, error: "Impossibile recuperare la chiave dalla firma." };
  }

  const candidates: [string, string][] = [
    ["p2pkh", addrFromPub(pubC, "p2pkh")],
    ["p2pkh-uncompressed", addrFromPub(pubU, "p2pkh")],
    ["p2sh", addrFromPub(pubC, "p2sh")],
    ["p2wpkh", addrFromPub(pubC, "p2wpkh")],
  ];
  const match = candidates.find(([, a]) => a === addr);
  if (!match)
    return { valid: false, error: "La firma è valida ma non corrisponde a questo indirizzo." };

  return { valid: true, matchedType: match[0], matchedLabel: TYPE_LABEL[match[0]] };
}
