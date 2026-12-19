import { useEffect, useMemo, useState } from "react";
import { SuiteBar } from "../components/SuiteBar";
import { useI18n } from "../i18n";
import {
  type Fiat,
  type PricePoint,
  FIAT_SYMBOL,
  getLocale,
  fetchPrices,
  fetch24hChange,
  fetchDailyHistory,
} from "../lib/core";

const STORAGE = "sats.zen.v1";
const AFF_COUNT = 7;

interface Settings {
  goal: string;
  startDate: string; // yyyy-mm-dd
  holdingsBtc: number;
  targetBtc: number;
  fiat: Fiat;
}

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return { goal: "", startDate: "", holdingsBtc: 0, targetBtc: 0, fiat: "EUR" };
}

function Ring({ pct, label }: { pct: number; label: string }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(1, pct));
  return (
    <svg className="zen-ring" viewBox="0 0 130 130" width="130" height="130">
      <circle cx="65" cy="65" r={r} fill="none" stroke="var(--surface-3)" strokeWidth="10" />
      <circle
        cx="65" cy="65" r={r} fill="none" stroke="var(--accent)" strokeWidth="10"
        strokeLinecap="round" strokeDasharray={c}
        strokeDashoffset={c * (1 - clamped)}
        transform="rotate(-90 65 65)"
        style={{ transition: "stroke-dashoffset 0.6s ease" }}
      />
      <text x="65" y="60" textAnchor="middle" className="zen-ring-pct">
        {Math.round(clamped * 100)}%
      </text>
      <text x="65" y="78" textAnchor="middle" className="zen-ring-sub">
        {label}
      </text>
    </svg>
  );
}

function LongChart({ pts }: { pts: number[] }) {
  if (pts.length < 2) return null;
  const W = 600, H = 120, pad = 4;
  const min = Math.min(...pts), max = Math.max(...pts), range = max - min || 1;
  const step = (W - pad * 2) / (pts.length - 1);
  const line = pts
    .map((v, i) => `${(pad + i * step).toFixed(1)},${(pad + (H - pad * 2) * (1 - (v - min) / range)).toFixed(1)}`)
    .join(" ");
  return (
    <svg className="zen-chart" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <polyline points={line} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function Zen() {
  const { t } = useI18n();
  const [s, setS] = useState<Settings>(() => loadSettings());
  const [editing, setEditing] = useState(() => !loadSettings().startDate);
  const [revealed, setRevealed] = useState(false);
  const [price, setPrice] = useState<number | null>(null);
  const [change, setChange] = useState<number | null>(null);
  const [history, setHistory] = useState<PricePoint[]>([]);
  const [affIdx, setAffIdx] = useState(() => Math.floor(Math.random() * AFF_COUNT));

  useEffect(() => {
    localStorage.setItem(STORAGE, JSON.stringify(s));
  }, [s]);

  useEffect(() => {
    if (!revealed) return;
    fetchPrices().then((p) => setPrice(p[s.fiat] ?? null)).catch(() => {});
    fetch24hChange(s.fiat).then(setChange).catch(() => {});
    fetchDailyHistory(s.fiat).then(setHistory).catch(() => {});
  }, [revealed, s.fiat]);

  const set = <K extends keyof Settings>(k: K, v: Settings[K]) =>
    setS((prev) => ({ ...prev, [k]: v }));

  const days = useMemo(() => {
    if (!s.startDate) return 0;
    const start = new Date(s.startDate).getTime();
    if (isNaN(start)) return 0;
    return Math.max(0, Math.floor((Date.now() - start) / 86400000));
  }, [s.startDate]);

  function duration(d: number): string {
    if (d < 1) return t("zen.durToday");
    if (d < 60) return t("zen.durDays", { n: d });
    const months = Math.floor(d / 30);
    if (months < 24) return t("zen.durMonths", { n: months });
    return t("zen.durYears", { n: (d / 365).toFixed(1) });
  }

  const progress = s.targetBtc > 0 ? s.holdingsBtc / s.targetBtc : 0;

  return (
    <>
      <SuiteBar
        back
        subtitle="Zen Mode"
        actions={
          <button className="btn-ghost" onClick={() => setEditing((e) => !e)}>
            {editing ? t("zen.close") : t("zen.settings")}
          </button>
        }
      />

      <main className="wrap stack">
        <section className="card card-hero zen-hero">
          <div className="zen-breathe" aria-hidden="true" />
          <p className="zen-aff">"{t(`zen.aff.${affIdx}`)}"</p>
          <button
            className="zen-aff-btn"
            onClick={() => setAffIdx((i) => (i + 1) % AFF_COUNT)}
          >
            {t("zen.affMore")}
          </button>
        </section>

        {editing && (
          <section className="card">
            <p className="label">{t("zen.coordinates")}</p>
            <div className="zen-form">
              <label>
                <span>{t("zen.goal")}</span>
                <input
                  className="input"
                  value={s.goal}
                  onChange={(e) => set("goal", e.target.value)}
                  placeholder={t("zen.goalPlaceholder")}
                />
              </label>
              <label>
                <span>{t("zen.since")}</span>
                <input
                  className="input"
                  type="date"
                  value={s.startDate}
                  onChange={(e) => set("startDate", e.target.value)}
                />
              </label>
              <label>
                <span>{t("zen.holdings")}</span>
                <input
                  className="input"
                  type="number"
                  step="0.0001"
                  min="0"
                  value={s.holdingsBtc || ""}
                  onChange={(e) => set("holdingsBtc", Number(e.target.value) || 0)}
                  placeholder="0.00"
                />
              </label>
              <label>
                <span>{t("zen.target")}</span>
                <input
                  className="input"
                  type="number"
                  step="0.0001"
                  min="0"
                  value={s.targetBtc || ""}
                  onChange={(e) => set("targetBtc", Number(e.target.value) || 0)}
                  placeholder={t("zen.targetPlaceholder")}
                />
              </label>
            </div>
            <button className="btn" style={{ marginTop: 14 }} onClick={() => setEditing(false)}>
              {t("zen.save")}
            </button>
          </section>
        )}

        <section className="zen-grid">
          <div className="card zen-stat">
            <p className="label">{t("zen.journey")}</p>
            <p className="zen-big">{duration(days)}</p>
            <p className="dim">{s.startDate ? t("zen.journeyOn") : t("zen.journeyOff")}</p>
          </div>

          <div className="card zen-stat">
            <p className="label">{t("zen.why")}</p>
            <p className="zen-why">{s.goal || "—"}</p>
            <p className="dim">{s.goal ? t("zen.whySub") : t("zen.whyOff")}</p>
          </div>

          <div className="card zen-stat zen-ring-card">
            {s.targetBtc > 0 ? (
              <Ring pct={progress} label={t("zen.ringSub")} />
            ) : (
              <p className="dim center" style={{ padding: "30px 0" }}>
                {t("zen.targetHint")}
              </p>
            )}
          </div>
        </section>

        <section className="card zen-price">
          {!revealed ? (
            <div className="zen-hidden">
              <p className="led offline" aria-hidden="true">{t("zen.hidden")}</p>
              <p className="dim">{t("zen.hiddenDesc")}</p>
              <button className="btn-ghost" onClick={() => setRevealed(true)}>
                {t("zen.show")}
              </button>
            </div>
          ) : (
            <div className="zen-revealed">
              <div className="zen-price-top">
                <div>
                  <p className="label">{t("zen.priceLabel")}</p>
                  <p className="price">
                    {price != null
                      ? `${FIAT_SYMBOL[s.fiat]}${price.toLocaleString(getLocale(), { maximumFractionDigits: 0 })}`
                      : "…"}
                    {change != null && (
                      <span className={`change ${change >= 0 ? "up" : "down"}`} style={{ marginLeft: 10 }}>
                        {change >= 0 ? "▲" : "▼"} {Math.abs(change).toFixed(2)}% (24h)
                      </span>
                    )}
                  </p>
                </div>
                <button className="btn-ghost" onClick={() => setRevealed(false)}>
                  {t("zen.hide")}
                </button>
              </div>
              <LongChart pts={history.map((h) => h.price)} />
              <p className="faint" style={{ fontSize: 12.5, marginTop: 8 }}>
                {t("zen.chartNote", { months: Math.round(history.length / 30) })}
              </p>
            </div>
          )}
        </section>

        <p className="faint center" style={{ fontSize: 12.5 }}>
          {t("zen.privacy")}
        </p>
      </main>

      <footer className="suite-footer">
        <p>{t("zen.footer")}</p>
      </footer>
    </>
  );
}
