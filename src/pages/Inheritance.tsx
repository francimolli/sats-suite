import { useEffect, useMemo, useState } from "react";
import { SuiteBar } from "../components/SuiteBar";
import { Help } from "../components/Help";
import { useI18n } from "../i18n";
import { getLocale } from "../lib/core";

/* ---------- Tipi ---------- */
type Kind = "hardware" | "mobile" | "exchange" | "paper" | "other";

interface Asset {
  id: string;
  label: string;
  kind: Kind;
  deviceLocation: string;
  seedLocation: string;
  hasPassphrase: boolean;
  passphraseLocation: string;
  note: string;
}

interface Plan {
  owner: string;
  date: string;
  heirs: string;
  message: string;
  assets: Asset[];
  trustedName: string;
  trustedContact: string;
  willLocation: string;
}

const KINDS: Kind[] = ["hardware", "mobile", "exchange", "paper", "other"];
const STORAGE = "sats.inheritance.v1";

function today() {
  return new Date().toLocaleDateString(getLocale(), {
    day: "2-digit", month: "long", year: "numeric",
  });
}

function emptyAsset(): Asset {
  return {
    id: crypto.randomUUID(),
    label: "",
    kind: "hardware",
    deviceLocation: "",
    seedLocation: "",
    hasPassphrase: false,
    passphraseLocation: "",
    note: "",
  };
}

function loadPlan(): Plan {
  try {
    const raw = localStorage.getItem(STORAGE);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return {
    owner: "",
    date: today(),
    heirs: "",
    message: "",
    assets: [emptyAsset()],
    trustedName: "",
    trustedContact: "",
    willLocation: "",
  };
}

/* Euristica: individua una possibile seed phrase (molte parole minuscole di fila). */
function looksLikeSeed(text: string): boolean {
  const words = text.trim().toLowerCase().split(/\s+/);
  let run = 0;
  for (const w of words) {
    if (/^[a-z]{3,8}$/.test(w)) {
      run++;
      if (run >= 12) return true;
    } else run = 0;
  }
  return false;
}

export function Inheritance() {
  const { t } = useI18n();
  const [plan, setPlan] = useState<Plan>(() => loadPlan());

  useEffect(() => {
    localStorage.setItem(STORAGE, JSON.stringify(plan));
  }, [plan]);

  const set = <K extends keyof Plan>(k: K, v: Plan[K]) =>
    setPlan((p) => ({ ...p, [k]: v }));

  const setAsset = (id: string, patch: Partial<Asset>) =>
    setPlan((p) => ({
      ...p,
      assets: p.assets.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    }));

  const addAsset = () => setPlan((p) => ({ ...p, assets: [...p.assets, emptyAsset()] }));
  const removeAsset = (id: string) =>
    setPlan((p) => ({ ...p, assets: p.assets.filter((a) => a.id !== id) }));

  const seedWarning = useMemo(() => {
    const fields = [
      plan.message,
      plan.heirs,
      plan.willLocation,
      ...plan.assets.flatMap((a) => [
        a.seedLocation, a.deviceLocation, a.passphraseLocation, a.note,
      ]),
    ];
    return fields.some(looksLikeSeed);
  }, [plan]);

  const checks = useMemo(() => {
    const hasAssets = plan.assets.some((a) => a.label.trim());
    const allSeedLoc = plan.assets
      .filter((a) => a.label.trim())
      .every((a) => a.seedLocation.trim());
    return [
      { ok: !!plan.owner.trim(), txt: t("inh.check1") },
      { ok: !!plan.heirs.trim(), txt: t("inh.check2") },
      { ok: hasAssets, txt: t("inh.check3") },
      { ok: hasAssets && allSeedLoc, txt: t("inh.check4") },
      { ok: !!plan.trustedName.trim(), txt: t("inh.check5") },
      { ok: !!plan.willLocation.trim(), txt: t("inh.check6") },
      { ok: !seedWarning, txt: t("inh.check7") },
    ];
  }, [plan, seedWarning, t]);

  const score = checks.filter((c) => c.ok).length;

  const input = (
    value: string,
    onChange: (v: string) => void,
    placeholder: string,
    type: "input" | "area" = "input"
  ) =>
    type === "area" ? (
      <textarea
        className="input inh-area"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
      />
    ) : (
      <input
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    );

  const activeAssets = plan.assets.filter((a) => a.label.trim());

  return (
    <>
      <SuiteBar
        back
        subtitle={t("inh.heroLabel")}
        actions={
          <button className="btn" onClick={() => window.print()}>
            {t("inh.print")}
          </button>
        }
      />

      <main className="wrap inh-layout no-print">
        {/* ---------- Colonna editor ---------- */}
        <div className="stack">
          <section className="card card-hero">
            <p className="label">{t("inh.heroLabel")}</p>
            <p className="dim" style={{ marginBottom: 10 }}>
              {t("inh.heroDim")}
            </p>
            <p className="inh-rule">
              <strong>{t("inh.ruleStrong")}</strong> {t("inh.ruleRest")}
              <Help text={t("inh.ruleHelp")} />
            </p>
          </section>

          {seedWarning && (
            <section className="card inh-danger">
              <strong>{t("inh.dangerStrong")}</strong> {t("inh.danger")}
            </section>
          )}

          {/* Chi */}
          <section className="card">
            <h3 className="inh-h">{t("inh.sec1")}</h3>
            <label className="inh-label">{t("inh.name")}</label>
            {input(plan.owner, (v) => set("owner", v), t("inh.namePh"))}
            <label className="inh-label">{t("inh.heirs")}</label>
            {input(plan.heirs, (v) => set("heirs", v), t("inh.heirsPh"), "area")}
            <label className="inh-label">{t("inh.message")}</label>
            {input(plan.message, (v) => set("message", v), t("inh.messagePh"), "area")}
          </section>

          {/* Wallet */}
          <section className="card">
            <h3 className="inh-h">{t("inh.sec2")}</h3>
            <p className="dim" style={{ fontSize: 13, marginBottom: 14 }}>
              {t("inh.sec2Desc")}
            </p>
            {plan.assets.map((a, i) => (
              <div className="inh-asset" key={a.id}>
                <div className="inh-asset-head">
                  <span className="pill">{t("inh.walletN", { n: i + 1 })}</span>
                  {plan.assets.length > 1 && (
                    <button className="inh-x" onClick={() => removeAsset(a.id)} title={t("dash.remove")}>
                      ×
                    </button>
                  )}
                </div>
                <label className="inh-label">{t("inh.label")}</label>
                {input(a.label, (v) => setAsset(a.id, { label: v }), t("inh.labelPh"))}
                <label className="inh-label">{t("inh.type")}</label>
                <select
                  className="select inh-select"
                  value={a.kind}
                  onChange={(e) => setAsset(a.id, { kind: e.target.value as Kind })}
                >
                  {KINDS.map((k) => (
                    <option key={k} value={k}>
                      {t(`inh.kind.${k}`)}
                    </option>
                  ))}
                </select>
                <label className="inh-label">{t("inh.deviceLoc")}</label>
                {input(a.deviceLocation, (v) => setAsset(a.id, { deviceLocation: v }), t("inh.deviceLocPh"))}
                <label className="inh-label">
                  {t("inh.seedLoc")}
                  <Help text={t("inh.seedLocHelp")} />
                </label>
                {input(a.seedLocation, (v) => setAsset(a.id, { seedLocation: v }), t("inh.seedLocPh"))}
                <label className="inh-check">
                  <input
                    type="checkbox"
                    checked={a.hasPassphrase}
                    onChange={(e) => setAsset(a.id, { hasPassphrase: e.target.checked })}
                  />
                  {t("inh.hasPass")}
                </label>
                {a.hasPassphrase &&
                  input(
                    a.passphraseLocation,
                    (v) => setAsset(a.id, { passphraseLocation: v }),
                    t("inh.passLocPh")
                  )}
                <label className="inh-label">{t("inh.note")}</label>
                {input(a.note, (v) => setAsset(a.id, { note: v }), t("inh.notePh"))}
              </div>
            ))}
            <button className="btn-ghost" onClick={addAsset}>
              {t("inh.addWallet")}
            </button>
          </section>

          {/* Fiducia + legale */}
          <section className="card">
            <h3 className="inh-h">{t("inh.sec3")}</h3>
            <label className="inh-label">
              {t("inh.trusted")}
              <Help text={t("inh.trustedHelp")} />
            </label>
            {input(plan.trustedName, (v) => set("trustedName", v), t("inh.trustedPh"))}
            <label className="inh-label">{t("inh.contact")}</label>
            {input(plan.trustedContact, (v) => set("trustedContact", v), t("inh.contactPh"))}
            <label className="inh-label">{t("inh.will")}</label>
            {input(plan.willLocation, (v) => set("willLocation", v), t("inh.willPh"), "area")}
          </section>
        </div>

        {/* ---------- Colonna robustezza ---------- */}
        <aside className="stack inh-side">
          <section className="card">
            <p className="label">{t("inh.robust")}</p>
            <div className="inh-score">
              <span className="inh-score-n">{score}</span>
              <span className="inh-score-d">/ {checks.length}</span>
            </div>
            <div className="inh-bar">
              <div
                className="inh-bar-fill"
                style={{ width: `${(score / checks.length) * 100}%` }}
              />
            </div>
            <ul className="inh-checks">
              {checks.map((c, i) => (
                <li key={i} className={c.ok ? "ok" : ""}>
                  <span>{c.ok ? "✓" : "○"}</span> {c.txt}
                </li>
              ))}
            </ul>
          </section>
          <section className="card inh-tip">{t("inh.tip")}</section>
        </aside>
      </main>

      {/* ---------- Documento stampabile ---------- */}
      <div className="print-area" aria-hidden="true">
        <div className="doc">
          <h1>{t("inh.docTitle")}</h1>
          <p className="doc-meta">
            {t("inh.docBy", { owner: plan.owner || "—", date: plan.date })}
          </p>

          <div className="doc-warn">{t("inh.docWarn")}</div>

          <h2>{t("inh.docHeirs")}</h2>
          <p>{plan.heirs || "—"}</p>
          {plan.message && (
            <>
              <h2>{t("inh.docMessage")}</h2>
              <p className="doc-message">{plan.message}</p>
            </>
          )}

          <h2>{t("inh.docWallets")}</h2>
          {activeAssets.length === 0 && <p>—</p>}
          {activeAssets.map((a, i) => (
            <div className="doc-asset" key={a.id}>
              <h3>
                {i + 1}. {a.label}
              </h3>
              <p><strong>{t("inh.docType")}</strong> {t(`inh.kind.${a.kind}`)}</p>
              {a.deviceLocation && <p><strong>{t("inh.docDevice")}</strong> {a.deviceLocation}</p>}
              <p><strong>{t("inh.docSeed")}</strong> {a.seedLocation || t("inh.docTodo")}</p>
              {a.hasPassphrase && (
                <p><strong>{t("inh.docPass")}</strong> {t("inh.docPassAt")} {a.passphraseLocation || t("inh.docTodo")}</p>
              )}
              {a.note && <p><strong>{t("inh.docNote")}</strong> {a.note}</p>}
            </div>
          ))}

          <h2>{t("inh.docHow")}</h2>
          <ol className="doc-steps">
            <li>{t("inh.docStep1")}</li>
            <li>{t("inh.docStep2")}</li>
            <li>{t("inh.docStep3")}</li>
            <li>
              {t("inh.docStep4", {
                pass: plan.assets.some((a) => a.hasPassphrase) ? t("inh.docStep4Pass") : "",
              })}
            </li>
            <li>{t("inh.docStep5")}</li>
          </ol>

          <h2>{t("inh.docTrusted")}</h2>
          <p>{plan.trustedName || "—"}{plan.trustedContact ? ` — ${plan.trustedContact}` : ""}</p>

          <h2>{t("inh.docWill")}</h2>
          <p>{plan.willLocation || "—"}</p>

          <p className="doc-foot">{t("inh.docFoot")}</p>
        </div>
      </div>
    </>
  );
}
