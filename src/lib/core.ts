/* Motore dati condiviso: API pubbliche, formati, costanti.
   Nessuna chiave privata transita mai da qui. */

export const MEMPOOL = "https://mempool.space/api";
export const COINGECKO = "https://api.coingecko.com/api/v3";

export type Fiat = "EUR" | "USD" | "GBP";
export const FIAT_SYMBOL: Record<Fiat, string> = { EUR: "€", USD: "$", GBP: "£" };
export const CG_ID: Record<Fiat, string> = { EUR: "eur", USD: "usd", GBP: "gbp" };

/* Locale attiva per la formattazione di numeri e date.
   Impostata dal provider i18n; default italiano. */
let LOCALE = "it-IT";
export function setLocale(l: string) {
  LOCALE = l;
}
export function getLocale() {
  return LOCALE;
}

export interface AddressStats {
  balance: number; // satoshi
  txs: number;
}

export async function fetchPrices(): Promise<Record<string, number>> {
  const res = await fetch(`${MEMPOOL}/v1/prices`);
  if (!res.ok) throw new Error("prices");
  return res.json();
}

export async function fetch24hChange(fiat: Fiat): Promise<number | null> {
  const vs = CG_ID[fiat];
  const res = await fetch(
    `${COINGECKO}/simple/price?ids=bitcoin&vs_currencies=${vs}&include_24hr_change=true`
  );
  if (!res.ok) throw new Error("change");
  const d = await res.json();
  return d?.bitcoin?.[`${vs}_24h_change`] ?? null;
}

export async function fetchSparkline(fiat: Fiat): Promise<number[]> {
  const res = await fetch(`${MEMPOOL}/v1/historical-price?currency=${fiat}`);
  if (!res.ok) throw new Error("spark");
  const d = await res.json();
  return (d?.prices ?? [])
    .slice(0, 56)
    .map((p: Record<string, number>) => p[fiat])
    .filter((v: unknown): v is number => typeof v === "number")
    .reverse();
}

export async function fetchAddress(addr: string): Promise<AddressStats> {
  const res = await fetch(`${MEMPOOL}/address/${encodeURIComponent(addr)}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const d = await res.json();
  const c = d.chain_stats ?? {};
  const m = d.mempool_stats ?? {};
  const balance =
    (c.funded_txo_sum ?? 0) - (c.spent_txo_sum ?? 0) +
    (m.funded_txo_sum ?? 0) - (m.spent_txo_sum ?? 0);
  const txs = (c.tx_count ?? 0) + (m.tx_count ?? 0);
  return { balance, txs };
}

export interface TxVin {
  is_coinbase: boolean;
  prevout: { value: number; scriptpubkey_address?: string; scriptpubkey_type?: string } | null;
}
export interface TxVout {
  value: number;
  scriptpubkey_address?: string;
  scriptpubkey_type?: string;
}
export interface Tx {
  txid: string;
  version: number;
  locktime: number;
  size: number;
  weight: number;
  fee: number;
  vin: TxVin[];
  vout: TxVout[];
  status: {
    confirmed: boolean;
    block_height?: number;
    block_hash?: string;
    block_time?: number;
  };
}

export async function fetchTx(txid: string): Promise<Tx> {
  const res = await fetch(`${MEMPOOL}/tx/${encodeURIComponent(txid)}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchTipHeight(): Promise<number> {
  const res = await fetch(`${MEMPOOL}/blocks/tip/height`);
  if (!res.ok) throw new Error("tip");
  return res.json();
}

export function isValidTxid(s: string): boolean {
  return /^[0-9a-fA-F]{64}$/.test(s.trim());
}

export interface PricePoint {
  time: number; // secondi UNIX (mezzanotte del giorno)
  price: number; // prezzo di chiusura
}

const BITSTAMP_PAIR: Record<Fiat, string> = {
  EUR: "btceur",
  USD: "btcusd",
  GBP: "btcgbp",
};

const DAY = 86400;

async function fetchOhlcWindow(pair: string, end?: number): Promise<PricePoint[]> {
  const url =
    `https://www.bitstamp.net/api/v2/ohlc/${pair}/?step=${DAY}&limit=1000` +
    (end ? `&end=${end}` : "");
  const res = await fetch(url);
  if (!res.ok) throw new Error("history");
  const d = await res.json();
  const ohlc: any[] = d?.data?.ohlc ?? [];
  return ohlc
    .map((o) => ({ time: Number(o.timestamp), price: Number(o.close) }))
    .filter((p) => p.price > 0);
}

/**
 * Storico giornaliero da Bitstamp, ordine crescente.
 * Pagina all'indietro con il parametro `end` per coprire più anni
 * (ogni pagina = 1000 giorni) restando su un'unica fonte affidabile.
 */
export async function fetchDailyHistory(
  fiat: Fiat,
  maxPages = 3
): Promise<PricePoint[]> {
  const pair = BITSTAMP_PAIR[fiat];
  const byTime = new Map<number, number>();
  let end: number | undefined = undefined;

  for (let page = 0; page < maxPages; page++) {
    const pts = await fetchOhlcWindow(pair, end);
    if (!pts.length) break;
    const prevSize = byTime.size;
    for (const p of pts) byTime.set(p.time, p.price);
    const earliest = Math.min(...pts.map((p) => p.time));
    // nessun progresso o fine dei dati disponibili
    if (byTime.size === prevSize || pts.length < 500) break;
    end = earliest - DAY;
  }

  if (byTime.size === 0) throw new Error("history");
  return [...byTime.entries()]
    .map(([time, price]) => ({ time, price }))
    .sort((a, b) => a.time - b.time);
}

/* ---------- Formatting ---------- */
export function formatBtc(sats: number | null): string {
  if (sats == null) return "—";
  return `${(sats / 1e8).toLocaleString(LOCALE, { maximumFractionDigits: 8 })} BTC`;
}

export function formatSats(sats: number | null): string {
  if (sats == null) return "—";
  return `${sats.toLocaleString(LOCALE)} sats`;
}

export function formatFiat(
  sats: number | null,
  price: number | null,
  fiat: Fiat
): string {
  if (sats == null || price == null) return "—";
  const v = (sats / 1e8) * price;
  return `${FIAT_SYMBOL[fiat]}${v.toLocaleString(LOCALE, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function shortAddr(a: string): string {
  return a.length <= 20 ? a : `${a.slice(0, 10)}…${a.slice(-8)}`;
}

export function shortKey(k: string): string {
  return `${k.slice(0, 8)}…${k.slice(-6)}`;
}

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
