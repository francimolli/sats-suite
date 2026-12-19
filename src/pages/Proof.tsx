import { useState } from "react";
import { SuiteBar } from "../components/SuiteBar";
import { Help } from "../components/Help";
import { useI18n } from "../i18n";
import {
  type Fiat,
  fetchAddress,
  fetchPrices,
  formatBtc,
  formatFiat,
} from "../lib/core";
import { type VerifyResult, verifyMessage } from "../lib/bitcoin";

const DEMO = {
  address: "1F3sAm6ZtwLAUnj7d38pGFxtP3RVEvtsbV",
  message: "Possiedo questo indirizzo e dimostro di controllarlo.",
  signature:
    "H4A2WPgQtiaKseCXfQDRUkrhqJEUq0sNM++Yehyaafa+W9o18mfeKjnu/zb8nnpQAp2xayoiltUd8M+xuKgn5AI=",
};

export function Proof() {
  const { t } = useI18n();
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const [signature, setSignature] = useState("");
  const [result, setResult] = useState<VerifyResult | null>(null);
  const [balance, setBalance] = useState<number | null>(null);
  const [price, setPrice] = useState<number | null>(null);
  const [loadingBal, setLoadingBal] = useState(false);
  const fiat: Fiat = "EUR";

  async function verify() {
    const res = verifyMessage(address, message, signature);
    setResult(res);
    setBalance(null);
    if (res.valid) {
      setLoadingBal(true);
      try {
        const [stats, prices] = await Promise.all([
          fetchAddress(address.trim()),
          fetchPrices().catch(() => null),
        ]);
        setBalance(stats.balance);
        if (prices) setPrice(prices[fiat] ?? null);
      } catch {
        /* balance opzionale */
      } finally {
        setLoadingBal(false);
      }
    }
  }

  function loadDemo() {
    setAddress(DEMO.address);
    setMessage(DEMO.message);
    setSignature(DEMO.signature);
    setResult(null);
    setBalance(null);
  }

  return (
    <>
      <SuiteBar back subtitle="Proof of Reserves" />
      <main className="wrap stack">
        <section className="card card-hero">
          <p className="label">{t("proof.title")}</p>
          <p className="dim" style={{ marginBottom: 16 }}>
            {t("proof.intro")}
          </p>

          <label className="inh-label" style={{ marginTop: 0 }}>
            {t("proof.address")}
          </label>
          <input
            className="input"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            spellCheck={false}
            placeholder={t("proof.addrPlaceholder")}
          />

          <label className="inh-label">
            {t("proof.message")}
            <Help text={t("proof.messageHelp")} />
          </label>
          <textarea
            className="input inh-area"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={2}
            placeholder={t("proof.messagePlaceholder")}
          />

          <label className="inh-label">
            {t("proof.signature")}
            <Help text={t("proof.signatureHelp")} />
          </label>
          <textarea
            className="input inh-area"
            value={signature}
            onChange={(e) => setSignature(e.target.value)}
            rows={2}
            spellCheck={false}
            placeholder={t("proof.signaturePlaceholder")}
          />

          <div className="row" style={{ marginTop: 14 }}>
            <button className="btn" onClick={verify}>
              {t("proof.verify")}
            </button>
            <button className="btn-ghost" onClick={loadDemo}>
              {t("proof.loadDemo")}
            </button>
          </div>
        </section>

        {result && (
          <section className={`card por-result ${result.valid ? "por-ok" : "por-bad"}`}>
            <div className="por-head">
              <span className="por-icon">{result.valid ? "✅" : "❌"}</span>
              <div>
                <h3>{result.valid ? t("proof.valid") : t("proof.invalid")}</h3>
                <p className="dim">
                  {result.valid
                    ? t("proof.validDesc", { type: result.matchedLabel ?? "" })
                    : result.error}
                </p>
              </div>
            </div>

            {result.valid && (
              <div className="por-reserve">
                <p className="label">{t("proof.reserveLabel")}</p>
                {loadingBal ? (
                  <p className="dim">{t("proof.loadingBalance")}</p>
                ) : balance != null ? (
                  <>
                    <p className="por-amount">{formatBtc(balance)}</p>
                    <p className="dim">{formatFiat(balance, price, fiat)}</p>
                  </>
                ) : (
                  <p className="dim">{t("proof.noBalance")}</p>
                )}
              </div>
            )}
          </section>
        )}

        <section className="card">
          <h3 className="inh-h">{t("proof.howTitle")}</h3>
          <ol className="doc-steps-screen">
            <li>{t("proof.step1")}</li>
            <li>{t("proof.step2")}</li>
            <li>{t("proof.step3")}</li>
          </ol>
          <p className="faint" style={{ fontSize: 12.5, marginTop: 12 }}>
            {t("proof.note")}
          </p>
        </section>
      </main>

      <footer className="suite-footer">
        <p>{t("proof.footer")}</p>
      </footer>
    </>
  );
}
