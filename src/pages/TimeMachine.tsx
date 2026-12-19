import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SuiteBar } from "../components/SuiteBar";
import { Help } from "../components/Help";
import { ShareButton } from "../components/ShareButton";
import { useI18n } from "../i18n";
import {
  type Fiat,
  type PricePoint,
  FIAT_SYMBOL,
  getLocale,
  fetchDailyHistory,
} from "../lib/core";

type Freq = "weekly" | "monthly";

function fmtMoney(v: number, fiat: Fiat) {
  return `${FIAT_SYMBOL[fiat]}${v.toLocaleString(getLocale(), {
    maximumFractionDigits: 0,
  })}`;
}
function fmtDate(sec: number) {
  return new Date(sec * 1000).toLocaleDateString(getLocale(), {
    day: "2-digit", month: "short", year: "numeric",
  });
}

interface SimResult {
  invested: number;
  dcaBtc: number;
  dcaValue: number;
  dcaReturn: number;
  avgCost: number;
  lumpBtc: number;
  lumpValue: number;
  lumpReturn: number;
  buys: number;
  startTime: number;
  lastPrice: number;
  series: { dca: number[]; lump: number[]; invested: number[]; times: number[] };
}

function simulate(
  history: PricePoint[],
  amount: number,
  freq: Freq,
  startIdx: number
): SimResult {
  const slice = history.slice(startIdx);
  const periodDays = freq === "weekly" ? 7 : 30;
  const lastPrice = slice[slice.length - 1].price;

  const buyIdx = new Set<number>();
  for (let i = 0; i < slice.length; i += periodDays) buyIdx.add(i);

  const dca: number[] = [];
  const lump: number[] = [];
  const investedArr: number[] = [];
  const times: number[] = [];

  let cumBtc = 0;
  let invested = 0;
  const totalBuys = buyIdx.size;
  const totalInvested = totalBuys * amount;
  const lumpBtc = totalInvested / slice[0].price;

  slice.forEach((pt, i) => {
    if (buyIdx.has(i)) {
      cumBtc += amount / pt.price;
      invested += amount;
    }
    dca.push(cumBtc * pt.price);
    lump.push(lumpBtc * pt.price);
    investedArr.push(invested);
    times.push(pt.time);
  });

  const dcaValue = cumBtc * lastPrice;
  const lumpValue = lumpBtc * lastPrice;

  return {
    invested: totalInvested,
    dcaBtc: cumBtc,
    dcaValue,
    dcaReturn: ((dcaValue - totalInvested) / totalInvested) * 100,
    avgCost: totalInvested / cumBtc,
    lumpBtc,
    lumpValue,
    lumpReturn: ((lumpValue - totalInvested) / totalInvested) * 100,
    buys: totalBuys,
    startTime: slice[0].time,
    lastPrice,
    series: { dca, lump, invested: investedArr, times },
  };
}

function LineChart({
  series,
}: {
  series: { values: number[]; color: string; label: string }[];
}) {
  const W = 600, H = 220, pad = 6;
  const len = series[0]?.values.length ?? 0;
  if (len < 2) return null;
  const all = series.flatMap((s) => s.values);
  const max = Math.max(...all) || 1;
  const min = Math.min(0, ...all);
  const range = max - min || 1;
  const x = (i: number) => pad + (i / (len - 1)) * (W - pad * 2);
  const y = (v: number) => pad + (H - pad * 2) * (1 - (v - min) / range);

  return (
    <svg
      className="tm-chart"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      role="img"
      aria-label="Value over time"
    >
      {series.map((s) => (
        <polyline
          key={s.label}
          points={s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}
          fill="none"
          stroke={s.color}
          strokeWidth={s.label === "invested" ? 1.3 : 2}
          strokeDasharray={s.label === "invested" ? "4 4" : undefined}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

export function TimeMachine() {
  const { t } = useI18n();
  const [params] = useSearchParams();
  const [fiat, setFiat] = useState<Fiat>(() => {
    const c = params.get("c");
    return c === "USD" || c === "GBP" || c === "EUR" ? c : "EUR";
  });
  const [amount, setAmount] = useState(() => {
    const a = Number(params.get("a"));
    return a > 0 ? a : 50;
  });
  const [freq, setFreq] = useState<Freq>(() =>
    params.get("f") === "weekly" ? "weekly" : "monthly"
  );
  const [monthsBack, setMonthsBack] = useState(() => {
    const m = Number(params.get("m"));
    return m >= 3 ? m : 24;
  });
  const [history, setHistory] = useState<PricePoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const shareUrl = () => {
    const u = new URL(window.location.href);
    u.searchParams.set("a", String(amount));
    u.searchParams.set("f", freq);
    u.searchParams.set("m", String(monthsBack));
    u.searchParams.set("c", fiat);
    return u.toString();
  };

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchDailyHistory(fiat)
      .then(setHistory)
      .catch(() => setError(t("tm.error")))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fiat]);

  const maxMonths = Math.floor((history.length || 0) / 30);

  const result = useMemo(() => {
    if (history.length < 10) return null;
    const days = Math.min(monthsBack * 30, history.length - 2);
    const startIdx = Math.max(0, history.length - days);
    return simulate(history, amount, freq, startIdx);
  }, [history, amount, freq, monthsBack]);

  const dcaWins = result ? result.dcaValue >= result.lumpValue : false;
  const pctStr = (n: number) => `${n >= 0 ? "+" : ""}${n.toFixed(1)}%`;

  return (
    <>
      <SuiteBar
        back
        subtitle="Time Machine"
        actions={
          <select
            className="select"
            value={fiat}
            onChange={(e) => setFiat(e.target.value as Fiat)}
            aria-label="Currency"
          >
            <option value="EUR">EUR €</option>
            <option value="USD">USD $</option>
            <option value="GBP">GBP £</option>
          </select>
        }
      />

      <main className="wrap stack">
        <section className="card card-hero">
          <p className="label">{t("tm.title")}</p>
          <p className="dim" style={{ marginBottom: 18 }}>
            {t("tm.intro", { months: maxMonths || "—" })}
          </p>

          <div className="tm-controls">
            <label className="tm-field">
              <span>{t("tm.amount")}</span>
              <div className="tm-amount">
                <span>{FIAT_SYMBOL[fiat]}</span>
                <input
                  type="number"
                  min={1}
                  value={amount}
                  onChange={(e) => setAmount(Math.max(1, Number(e.target.value) || 0))}
                />
              </div>
            </label>

            <label className="tm-field">
              <span>{t("tm.freq")}</span>
              <div className="seg" role="group">
                <button
                  className={freq === "weekly" ? "active" : ""}
                  onClick={() => setFreq("weekly")}
                >
                  {t("tm.weekly")}
                </button>
                <button
                  className={freq === "monthly" ? "active" : ""}
                  onClick={() => setFreq("monthly")}
                >
                  {t("tm.monthly")}
                </button>
              </div>
            </label>

            <label className="tm-field tm-field-wide">
              <span>
                {t("tm.since")}{" "}
                <strong className="accent">{t("tm.monthsAgo", { n: monthsBack })}</strong>
              </span>
              <input
                type="range"
                min={3}
                max={Math.max(6, maxMonths)}
                value={Math.min(monthsBack, Math.max(6, maxMonths))}
                onChange={(e) => setMonthsBack(Number(e.target.value))}
                className="tm-range"
              />
            </label>
          </div>
        </section>

        {loading && <section className="card center dim">{t("tm.loading")}</section>}
        {error && <section className="card form-error">{error}</section>}

        {result && !loading && (
          <>
            <section className="card card-hero">
              <p className="story-lead">
                {t("tm.verdict", {
                  amount: fmtMoney(amount, fiat),
                  cadence: freq === "weekly" ? t("tm.perWeek") : t("tm.perMonth"),
                  date: fmtDate(result.startTime),
                  invested: fmtMoney(result.invested, fiat),
                  value: fmtMoney(result.dcaValue, fiat),
                  pct: pctStr(result.dcaReturn),
                })}
              </p>
              <div style={{ marginTop: 14 }}>
                <ShareButton getValue={shareUrl} />
              </div>
            </section>

            <section className="tm-compare">
              <div className={`card tm-strategy ${dcaWins ? "winner" : ""}`}>
                <div className="tm-strat-head">
                  <span className="tm-dot" style={{ background: "var(--accent)" }} />
                  <h3>{t("tm.dcaName")}</h3>
                  {dcaWins && <span className="pill green">{t("tm.winner")}</span>}
                </div>
                <p className="tm-big">{fmtMoney(result.dcaValue, fiat)}</p>
                <p className={`tm-pct ${result.dcaReturn >= 0 ? "up" : "down"}`}>
                  {pctStr(result.dcaReturn)}
                </p>
                <div className="tm-detail">
                  <span>{t("tm.dcaBtc")}</span>
                  <span className="mono">{result.dcaBtc.toFixed(6)}</span>
                </div>
                <div className="tm-detail">
                  <span>{t("tm.avgCost")}</span>
                  <span className="mono">{fmtMoney(result.avgCost, fiat)}</span>
                </div>
                <div className="tm-detail">
                  <span>{t("tm.buys")}</span>
                  <span className="mono">{result.buys}</span>
                </div>
              </div>

              <div className={`card tm-strategy ${!dcaWins ? "winner" : ""}`}>
                <div className="tm-strat-head">
                  <span className="tm-dot" style={{ background: "var(--blue)" }} />
                  <h3>{t("tm.lumpName")}</h3>
                  {!dcaWins && <span className="pill green">{t("tm.winner")}</span>}
                </div>
                <p className="tm-big">{fmtMoney(result.lumpValue, fiat)}</p>
                <p className={`tm-pct ${result.lumpReturn >= 0 ? "up" : "down"}`}>
                  {pctStr(result.lumpReturn)}
                </p>
                <div className="tm-detail">
                  <span>{t("tm.lumpBtc")}</span>
                  <span className="mono">{result.lumpBtc.toFixed(6)}</span>
                </div>
                <div className="tm-detail">
                  <span>{t("tm.entryPrice")}</span>
                  <span className="mono">
                    {fmtMoney(result.invested / result.lumpBtc, fiat)}
                  </span>
                </div>
                <div className="tm-detail">
                  <span>{t("tm.sameInvested")}</span>
                  <span className="mono">{fmtMoney(result.invested, fiat)}</span>
                </div>
              </div>
            </section>

            <section className="card">
              <p className="label">
                {t("tm.chartLabel")}
                <Help text={t("tm.chartHelp")} />
              </p>
              <LineChart
                series={[
                  { values: result.series.dca, color: "var(--accent)", label: "dca" },
                  { values: result.series.lump, color: "var(--blue)", label: "lump" },
                  { values: result.series.invested, color: "var(--text-faint)", label: "invested" },
                ]}
              />
              <div className="alloc-legend" style={{ marginTop: 12 }}>
                <span className="legend-item">
                  <span className="legend-dot" style={{ background: "var(--accent)" }} /> {t("tm.legDca")}
                </span>
                <span className="legend-item">
                  <span className="legend-dot" style={{ background: "var(--blue)" }} /> {t("tm.legLump")}
                </span>
                <span className="legend-item">
                  <span className="legend-dot" style={{ background: "var(--text-faint)" }} /> {t("tm.legInvested")}
                </span>
              </div>
            </section>

            <p className="faint center" style={{ fontSize: 12.5 }}>
              {t("tm.disclaimer")}
            </p>
          </>
        )}
      </main>

      <footer className="suite-footer">
        <p>{t("tm.footer")}</p>
      </footer>
    </>
  );
}
