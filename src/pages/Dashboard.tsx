import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SuiteBar } from "../components/SuiteBar";
import { useI18n } from "../i18n";
import { Help } from "../components/Help";
import { Icon } from "../components/Icon";
import { Copy } from "../components/Copy";
import {
  type AddressStats,
  type Fiat,
  FIAT_SYMBOL,
  getLocale,
  fetchAddress,
  fetchPrices,
  fetch24hChange,
  fetchSparkline,
  formatBtc,
  formatFiat,
  formatSats,
  shortAddr,
  shortKey,
  sleep,
} from "../lib/core";
import {
  type Kind,
  KIND_NAME,
  isExtendedKey,
  isValidBtcAddress,
  makeDeriver,
} from "../lib/bitcoin";

/* ---------- Tipi ---------- */
type Unit = "fiat" | "btc" | "sats";

interface AddrWallet {
  type: "address";
  id: string;
  addr: string;
  label: string;
  balance: number | null;
  txs: number | null;
  error: string | null;
}
interface XpubWallet {
  type: "xpub";
  id: string;
  key: string;
  label: string;
  kind: Kind | null;
  balance: number | null;
  txs: number;
  addrCount: number;
  usedCount: number;
  scanning: boolean;
  error: string | null;
}
type Wallet = AddrWallet | XpubWallet;

/* ---------- Costanti ---------- */
const STORAGE_KEY = "sats.wallets.v3";
const PREF_KEY = "sats.prefs";
const SAMPLE_ADDR =
  "bc1qgdjqv0av3q56jvd82tkdjpy7gdp9ut8tlqmgrpmv24sq90ecnvqqjwvw97";
const DEMO_ZPUB =
  "zpub6rFR7y4Q2AijBEqTUquhVz398htDFrtymD9xYYfG1m4wAcvPhXNfE3EfH1r1ADqtfSdVCToUG868RvUUkgDKf31mGDtKsAYz2oz2AGutZYs";
const GAP_LIMIT = 20;
const MAX_PER_CHAIN = 80;
const BATCH = 4;
const PALETTE = [
  "#f7931a", "#4ae08a", "#5b9bff", "#c77dff",
  "#ff6b6b", "#ffd166", "#2ec4b6", "#ff8fab",
];

/* ---------- Persistenza ---------- */
function loadWallets(): Wallet[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw).map((w: any): Wallet =>
      w.type === "xpub"
        ? {
            type: "xpub", id: w.key, key: w.key, label: w.label || "",
            kind: null, balance: null, txs: 0, addrCount: 0, usedCount: 0,
            scanning: false, error: null,
          }
        : {
            type: "address", id: w.addr, addr: w.addr, label: w.label || "",
            balance: null, txs: null, error: null,
          }
    );
  } catch {
    return [];
  }
}
function saveWallets(ws: Wallet[]) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(
      ws.map((w) =>
        w.type === "xpub"
          ? { type: "xpub", key: w.key, label: w.label }
          : { type: "address", addr: w.addr, label: w.label }
      )
    )
  );
}
function loadPrefs(): { fiat?: Fiat; unit?: Unit } {
  try {
    return JSON.parse(localStorage.getItem(PREF_KEY) || "{}");
  } catch {
    return {};
  }
}

/* ---------- Sparkline ---------- */
function Sparkline({ pts }: { pts: number[] }) {
  if (!pts || pts.length < 2) return <svg className="sparkline" />;
  const w = 160, h = 44, pad = 3;
  const min = Math.min(...pts), max = Math.max(...pts), range = max - min || 1;
  const step = (w - pad * 2) / (pts.length - 1);
  const coords = pts.map((v, i) => [
    pad + i * step,
    pad + (h - pad * 2) * (1 - (v - min) / range),
  ]);
  const line = coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const last = (pad + (pts.length - 1) * step).toFixed(1);
  const area = `${pad},${h} ${line} ${last},${h}`;
  const rising = pts[pts.length - 1] >= pts[0];
  const color = rising ? "var(--green)" : "var(--red)";
  const fill = rising ? "rgba(74,224,138,0.1)" : "rgba(255,107,107,0.1)";
  return (
    <svg
      className="sparkline"
      viewBox="0 0 160 44"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline points={area} fill={fill} stroke="none" />
      <polyline
        points={line}
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

type FetchResult = { r: AddressStats } | { err: unknown };

/* ============================================================ */
export function Dashboard() {
  const { t } = useI18n();
  const [wallets, setWallets] = useState<Wallet[]>(() => loadWallets());
  const [price, setPrice] = useState<number | null>(null);
  const [change24h, setChange] = useState<number | null>(null);
  const [spark, setSpark] = useState<number[]>([]);
  const [fiat, setFiat] = useState<Fiat>(() => loadPrefs().fiat ?? "EUR");
  const [unit, setUnit] = useState<Unit>(() => loadPrefs().unit ?? "fiat");
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => saveWallets(wallets), [wallets]);
  useEffect(() => {
    localStorage.setItem(PREF_KEY, JSON.stringify({ fiat, unit }));
  }, [fiat, unit]);

  const updateWallet = useCallback((id: string, patch: Partial<Wallet>) => {
    setWallets((prev) =>
      prev.map((w) => (w.id === id ? ({ ...w, ...patch } as Wallet) : w))
    );
  }, []);

  const refreshMarket = useCallback(async (f: Fiat) => {
    try {
      const p = await fetchPrices();
      setPrice(p[f] ?? null);
    } catch {
      setPrice(null);
    }
    fetch24hChange(f).then(setChange).catch(() => {});
    fetchSparkline(f).then(setSpark).catch(() => {});
  }, []);

  const refreshAddress = useCallback(
    async (w: AddrWallet) => {
      updateWallet(w.id, { balance: null, error: null });
      try {
        const { balance, txs } = await fetchAddress(w.addr);
        updateWallet(w.id, { balance, txs });
      } catch {
        updateWallet(w.id, { error: t("dash.errLoad") });
      }
    },
    [updateWallet]
  );

  const scanXpub = useCallback(
    async (w: XpubWallet) => {
      updateWallet(w.id, {
        scanning: true, balance: null, txs: 0, addrCount: 0, usedCount: 0, error: null,
      });
      let deriver;
      try {
        deriver = makeDeriver(w.key);
        updateWallet(w.id, { kind: deriver.kind });
      } catch {
        updateWallet(w.id, { error: t("dash.errKey"), scanning: false });
        return;
      }
      let totalBal = 0, totalTx = 0, totalUsed = 0, scanned = 0;
      for (const chain of [0, 1]) {
        let gap = 0, idx = 0;
        while (gap < GAP_LIMIT && idx < MAX_PER_CHAIN) {
          const tasks: Promise<FetchResult>[] = [];
          for (let b = 0; b < BATCH && gap < GAP_LIMIT && idx < MAX_PER_CHAIN; b++, idx++) {
            const addr = deriver.derive(chain, idx);
            tasks.push(
              fetchAddress(addr).then((r) => ({ r })).catch((err) => ({ err }))
            );
          }
          const results = await Promise.all(tasks);
          for (const res of results) {
            scanned++;
            if ("err" in res) { gap++; continue; }
            if (res.r.txs > 0) {
              totalUsed++; totalBal += res.r.balance; totalTx += res.r.txs; gap = 0;
            } else gap++;
          }
          updateWallet(w.id, {
            balance: totalBal, txs: totalTx, usedCount: totalUsed, addrCount: scanned,
          });
          await sleep(120);
        }
      }
      updateWallet(w.id, {
        scanning: false, balance: totalBal, txs: totalTx, usedCount: totalUsed,
      });
    },
    [updateWallet]
  );

  const refreshItem = useCallback(
    (w: Wallet) => (w.type === "xpub" ? scanXpub(w) : refreshAddress(w)),
    [scanXpub, refreshAddress]
  );

  // Caricamento iniziale (una sola volta)
  const didInit = useRef(false);
  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    refreshMarket(fiat);
    wallets.forEach(refreshItem);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function addEntry(raw: string) {
    const s = raw.trim();
    setError(null);
    if (!s) return;

    if (isExtendedKey(s)) {
      if (wallets.some((w) => w.id === s)) {
        setError(t("dash.errDupKey"));
        return;
      }
      const item: XpubWallet = {
        type: "xpub", id: s, key: s, label: "", kind: null,
        balance: null, txs: 0, addrCount: 0, usedCount: 0, scanning: false, error: null,
      };
      setWallets((prev) => [...prev, item]);
      setInput("");
      if (price == null) refreshMarket(fiat);
      scanXpub(item);
      return;
    }
    if (!isValidBtcAddress(s)) {
      setError(t("dash.errUnknown"));
      return;
    }
    if (wallets.some((w) => w.id === s)) {
      setError(t("dash.errDupAddr"));
      return;
    }
    const item: AddrWallet = {
      type: "address", id: s, addr: s, label: "", balance: null, txs: null, error: null,
    };
    setWallets((prev) => [...prev, item]);
    setInput("");
    if (price == null) refreshMarket(fiat);
    refreshAddress(item);
  }

  function removeItem(id: string) {
    setWallets((prev) => prev.filter((w) => w.id !== id));
  }
  function renameItem(id: string) {
    const w = wallets.find((x) => x.id === id);
    if (!w) return;
    const name = prompt(t("dash.renamePrompt"), w.label || "");
    if (name === null) return;
    updateWallet(id, { label: name.trim().slice(0, 40) });
  }

  /* ---------- Derivazioni per il render ---------- */
  const total = wallets.reduce((s, w) => s + (w.balance ?? 0), 0);
  const anyKnown = wallets.some((w) => w.balance != null);
  const amount = (sats: number | null) =>
    unit === "sats" ? formatSats(sats) : formatBtc(sats);

  const named = (w: Wallet) =>
    w.label || (w.type === "xpub" ? shortKey(w.key) : shortAddr(w.addr));

  const knownForAlloc = wallets
    .map((w, i) => ({ w, color: PALETTE[i % PALETTE.length] }))
    .filter(({ w }) => w.balance != null && w.balance > 0);
  const showAlloc = knownForAlloc.length >= 2 && total > 0;

  function describe(w: Wallet) {
    if (w.type === "xpub") {
      const label = w.label || `${w.kind ? KIND_NAME[w.kind] : t("dash.walletFallback")} ${shortKey(w.key)}`;
      const sub = w.scanning
        ? t("dash.scanning", { n: w.addrCount })
        : w.error
        ? `⚠ ${w.error}`
        : t("dash.extendedWallet", { n: w.usedCount });
      return { label, addrLine: shortKey(w.key), sub, badge: t("dash.badgeExtended") };
    }
    const sub = w.error
      ? `⚠ ${w.error}`
      : w.txs != null
      ? t("dash.txs", { n: w.txs })
      : t("dash.loadingItem");
    return { label: w.label || shortAddr(w.addr), addrLine: shortAddr(w.addr), sub, badge: null };
  }

  return (
    <>
      <SuiteBar
        back
        subtitle="Self-custody Dashboard"
        actions={
          <>
            <div className="seg" role="group" aria-label={t("dash.unit")}>
              {(["fiat", "btc", "sats"] as Unit[]).map((u) => (
                <button
                  key={u}
                  className={u === unit ? "active" : ""}
                  onClick={() => setUnit(u)}
                >
                  {u === "fiat" ? FIAT_SYMBOL[fiat] : u.toUpperCase()}
                </button>
              ))}
            </div>
            <select
              className="select"
              value={fiat}
              onChange={(e) => {
                const f = e.target.value as Fiat;
                setFiat(f);
                refreshMarket(f);
              }}
              aria-label={t("dash.currency")}
            >
              <option value="EUR">EUR €</option>
              <option value="USD">USD $</option>
              <option value="GBP">GBP £</option>
            </select>
            <button
              className="icon-btn"
              title={t("dash.refresh")}
              onClick={() => {
                refreshMarket(fiat);
                wallets.forEach(refreshItem);
              }}
            >
              ↻
            </button>
          </>
        }
      />

      <main className="wrap stack">
        {/* HERO */}
        <section className="card card-hero hero-card">
          <div>
            <p className="label">
              {t("dash.totalBalance")}
              <Help text={t("dash.totalHelp")} />
            </p>
            <p className="total-fiat">{anyKnown ? formatFiat(total, price, fiat) : "—"}</p>
            <p className="total-btc">
              {unit === "sats" ? formatSats(total) : formatBtc(total)}
            </p>
          </div>
          <div className="price-block">
            <p className="label">{t("dash.price")}</p>
            <p className="price-row">
              <span className="price">
                {price != null
                  ? `${FIAT_SYMBOL[fiat]}${price.toLocaleString(getLocale(), {
                      maximumFractionDigits: 0,
                    })}`
                  : "—"}
              </span>
              {change24h != null && (
                <span className={`change ${change24h >= 0 ? "up" : "down"}`}>
                  {change24h >= 0 ? "▲" : "▼"} {Math.abs(change24h).toFixed(2)}%
                </span>
              )}
            </p>
            <Sparkline pts={spark} />
            <p className="meta">
              {wallets.length
                ? `${wallets.length} ${wallets.length === 1 ? t("dash.source") : t("dash.sources")}`
                : t("dash.noAddress")}
            </p>
          </div>
        </section>

        {/* ALLOCAZIONE */}
        {showAlloc && (
          <section className="card">
            <p className="label">
              {t("dash.distribution")}
              <Help text={t("dash.distributionHelp")} />
            </p>
            <div className="alloc-bar">
              {knownForAlloc.map(({ w, color }) => (
                <div
                  key={w.id}
                  className="alloc-seg"
                  style={{ width: `${((w.balance ?? 0) / total) * 100}%`, background: color }}
                  title={`${named(w)}: ${(((w.balance ?? 0) / total) * 100).toFixed(1)}%`}
                />
              ))}
            </div>
            <div className="alloc-legend">
              {knownForAlloc.map(({ w, color }) => (
                <span key={w.id} className="legend-item">
                  <span className="legend-dot" style={{ background: color }} />
                  {named(w)}
                  <span className="legend-pct">
                    {(((w.balance ?? 0) / total) * 100).toFixed(1)}%
                  </span>
                </span>
              ))}
            </div>
          </section>
        )}

        {/* AGGIUNTA */}
        <section className="card">
          <form
            className="row"
            onSubmit={(e) => {
              e.preventDefault();
              addEntry(input);
            }}
            autoComplete="off"
          >
            <input
              className="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
              placeholder={t("dash.addPlaceholder")}
            />
            <button type="submit" className="btn">
              {t("dash.add")}
            </button>
          </form>
          <p className="privacy-note">
            <span className="shield accent"><Icon name="shield" size={16} /></span>
            <span>
              <strong>{t("dash.readonlyStrong")}</strong> {t("dash.readonlyRest")}
              <Help text={t("dash.readonlyHelp")} />
            </span>
          </p>
          {error && <p className="form-error">{error}</p>}
        </section>

        {/* LISTA */}
        {wallets.length > 0 && (
          <>
            <div className="list-head">
              <span>{t("dash.colSource")}</span>
              <span className="num">{t("dash.colBalance")}</span>
              <span className="num">{t("dash.colValue")}</span>
              <span />
            </div>
            <section className="wallets">
              {wallets.map((w, i) => {
                const d = describe(w);
                const loading = w.balance == null && !w.error;
                const color = PALETTE[i % PALETTE.length];
                return (
                  <div
                    key={w.id}
                    className={`wallet slide-in ${w.error ? "error" : ""}`}
                  >
                    <div className="wallet-main">
                      <span className="wallet-color" style={{ background: color }} />
                      <div style={{ minWidth: 0 }}>
                        <div className="wallet-label">
                          {d.label}
                          {d.badge && <span className="wallet-badge">{d.badge}</span>}
                          <button
                            className="edit"
                            title={t("dash.rename")}
                            onClick={() => renameItem(w.id)}
                          >
                            ✎
                          </button>
                        </div>
                        <Copy
                          className="wallet-addr"
                          value={w.id}
                          display={d.addrLine}
                        />
                        <div className="wallet-sub">{d.sub}</div>
                      </div>
                    </div>
                    <div className="wallet-btc">
                      {loading ? <span className="skeleton" /> : amount(w.balance)}
                    </div>
                    <div className="wallet-fiat">
                      {loading ? (
                        <span className="skeleton" />
                      ) : (
                        formatFiat(w.balance, price, fiat)
                      )}
                    </div>
                    <button
                      className="wallet-remove"
                      title={t("dash.remove")}
                      onClick={() => removeItem(w.id)}
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </section>
          </>
        )}

        {/* VUOTO / ONBOARDING */}
        {wallets.length === 0 && (
          <section>
            <div className="empty-inner">
              <span className="empty-icon accent" aria-hidden="true">
                <Icon name="wallet" size={38} />
              </span>
              <h2>{t("dash.welcome")}</h2>
              <ol className="steps">
                <li>
                  <span className="step-n">1</span> {t("dash.step1")}
                </li>
                <li>
                  <span className="step-n">2</span> {t("dash.step2")}
                </li>
                <li>
                  <span className="step-n">3</span> {t("dash.step3")}
                </li>
              </ol>
              <p className="empty-or">{t("dash.noneHandy")}</p>
              <div className="row" style={{ justifyContent: "center" }}>
                <button className="btn-ghost" onClick={() => addEntry(SAMPLE_ADDR)}>
                  {t("dash.sampleAddr")}
                </button>
                <button className="btn-ghost" onClick={() => addEntry(DEMO_ZPUB)}>
                  {t("dash.sampleZpub")}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* IMPARA */}
        <section>
          <h2 className="learn-title">{t("dash.learnTitle")}</h2>
          <p className="learn-sub">{t("dash.learnSub")}</p>
          <div className="learn-grid">
            <details>
              <summary>{t("dash.q1")}</summary>
              <p>{t("dash.a1")}</p>
            </details>
            <details>
              <summary>{t("dash.q2")}</summary>
              <p>{t("dash.a2")}</p>
            </details>
            <details>
              <summary>{t("dash.q3")}</summary>
              <p>{t("dash.a3")}</p>
            </details>
            <details>
              <summary>{t("dash.q4")}</summary>
              <p>{t("dash.a4")}</p>
            </details>
          </div>
          <Link to="/academy" className="learn-academy">
            {t("dash.academyLink")}
            <Icon name="arrow-right" size={16} />
          </Link>
        </section>
      </main>

      <footer className="suite-footer">
        <p>{t("footer.data")}</p>
      </footer>
    </>
  );
}
