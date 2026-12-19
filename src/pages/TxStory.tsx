import { useEffect, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { SuiteBar } from "../components/SuiteBar";
import { Copy } from "../components/Copy";
import { ShareButton } from "../components/ShareButton";
import { useI18n } from "../i18n";
import {
  type Tx,
  fetchTx,
  fetchTipHeight,
  formatBtc,
  getLocale,
  isValidTxid,
  shortAddr,
} from "../lib/core";

const DEMO_TXID =
  "a1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d"; // pizza 10.000 BTC

// Etichette di tipo: termini tecnici neutri, validi in ogni lingua.
const TYPE_LABEL: Record<string, string> = {
  p2pkh: "Legacy (1…)",
  p2sh: "Nested SegWit (3…)",
  v0_p2wpkh: "Native SegWit (bc1…)",
  v0_p2wsh: "Native SegWit script",
  v1_p2tr: "Taproot (bc1p…)",
  op_return: "OP_RETURN",
  multisig: "Multisig",
};

function Chapter({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="card chapter slide-in">
      <div className="chapter-head">
        <span className="chapter-n">{n}</span>
        <h3>{title}</h3>
      </div>
      <div className="chapter-body">{children}</div>
    </section>
  );
}

export function TxStory() {
  const { t } = useI18n();
  const [params] = useSearchParams();
  const [input, setInput] = useState("");
  const [tx, setTx] = useState<Tx | null>(null);
  const [tip, setTip] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = params.get("tx");
    if (q && isValidTxid(q)) {
      setInput(q);
      load(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shareUrl = () => {
    const u = new URL(window.location.href);
    if (tx) u.searchParams.set("tx", tx.txid);
    return u.toString();
  };

  function fmtDate(ts?: number) {
    if (!ts) return "—";
    return new Date(ts * 1000).toLocaleString(getLocale(), {
      day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
    });
  }

  async function load(raw: string) {
    const id = raw.trim().toLowerCase();
    setError(null);
    if (!isValidTxid(id)) {
      setError(t("tx.errInvalid"));
      return;
    }
    setLoading(true);
    setTx(null);
    try {
      const [tr, h] = await Promise.all([fetchTx(id), fetchTipHeight().catch(() => null)]);
      setTx(tr);
      setTip(h);
    } catch {
      setError(t("tx.errNotFound"));
    } finally {
      setLoading(false);
    }
  }

  const totalIn = tx?.vin.reduce((s, v) => s + (v.prevout?.value ?? 0), 0) ?? 0;
  const totalOut = tx?.vout.reduce((s, v) => s + v.value, 0) ?? 0;
  const isCoinbase = !!tx?.vin[0]?.is_coinbase;
  const vsize = tx ? Math.ceil(tx.weight / 4) : 0;
  const feeRate = tx && vsize ? tx.fee / vsize : 0;
  const confirmed = tx?.status.confirmed;
  const confirmations =
    confirmed && tip && tx?.status.block_height
      ? tip - tx.status.block_height + 1
      : 0;

  const typeName = (ty?: string) => (ty ? TYPE_LABEL[ty] ?? ty : t("tx.unknown"));
  const nf = (n: number) => n.toLocaleString(getLocale());

  const lead = tx
    ? isCoinbase
      ? t("tx.leadCoinbase", { amount: formatBtc(totalOut) })
      : t(confirmed ? "tx.leadConfirmed" : "tx.leadPending", {
          date: fmtDate(tx.status.block_time),
          amount: formatBtc(totalOut),
          inputs: tx.vin.length,
          outputs: tx.vout.length,
        })
    : "";

  return (
    <>
      <SuiteBar back subtitle="Tx Story" />
      <main className="wrap stack">
        <section className="card card-hero">
          <p className="label">{t("tx.title")}</p>
          <p className="dim" style={{ marginBottom: 14 }}>
            {t("tx.intro")}
          </p>
          <form
            className="row"
            onSubmit={(e) => {
              e.preventDefault();
              load(input);
            }}
            autoComplete="off"
          >
            <input
              className="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
              placeholder={t("tx.placeholder")}
            />
            <button type="submit" className="btn" disabled={loading}>
              {loading ? t("tx.reading") : t("tx.tell")}
            </button>
          </form>
          {error && <p className="form-error">{error}</p>}
          {tx && (
            <div style={{ marginTop: 14 }}>
              <ShareButton getValue={shareUrl} />
            </div>
          )}
          {!tx && !loading && (
            <p className="empty-or" style={{ marginTop: 14, marginBottom: 0 }}>
              {t("tx.demoA")}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setInput(DEMO_TXID);
                  load(DEMO_TXID);
                }}
              >
                {t("tx.demoLink")}
              </a>
              .
            </p>
          )}
        </section>

        {tx && (
          <>
            <Chapter n={1} title={t("tx.ch1")}>
              <p className="story-lead">{lead}</p>
            </Chapter>

            <Chapter n={2} title={t("tx.ch2")}>
              <div className="flow">
                <div className="flow-col">
                  <p className="flow-label">
                    {t("tx.inputs")}{!isCoinbase && ` · ${formatBtc(totalIn)}`}
                  </p>
                  {isCoinbase ? (
                    <div className="io-row coinbase">
                      <span>{t("tx.newCoins")}</span>
                    </div>
                  ) : (
                    <>
                      {tx.vin.slice(0, 6).map((v, i) => (
                        <div className="io-row" key={i}>
                          {v.prevout?.scriptpubkey_address ? (
                            <Copy
                              className="io-addr"
                              value={v.prevout.scriptpubkey_address}
                              display={shortAddr(v.prevout.scriptpubkey_address)}
                            />
                          ) : (
                            <span className="io-addr mono faint">script</span>
                          )}
                          <span className="io-val">{formatBtc(v.prevout?.value ?? 0)}</span>
                        </div>
                      ))}
                      {tx.vin.length > 6 && (
                        <div className="io-more">{t("tx.moreInputs", { n: tx.vin.length - 6 })}</div>
                      )}
                    </>
                  )}
                </div>

                <div className="flow-mid" aria-hidden="true">
                  <div className="flow-node">TX</div>
                  <div className="flow-arrow">→</div>
                </div>

                <div className="flow-col">
                  <p className="flow-label">{t("tx.outputs")} · {formatBtc(totalOut)}</p>
                  {tx.vout.slice(0, 6).map((v, i) => (
                    <div className="io-row" key={i}>
                      {v.scriptpubkey_address ? (
                        <Copy
                          className="io-addr"
                          value={v.scriptpubkey_address}
                          display={shortAddr(v.scriptpubkey_address)}
                        />
                      ) : (
                        <span className="io-addr mono faint">
                          {typeName(v.scriptpubkey_type)}
                        </span>
                      )}
                      <span className="io-val">{formatBtc(v.value)}</span>
                    </div>
                  ))}
                  {tx.vout.length > 6 && (
                    <div className="io-more">{t("tx.moreOutputs", { n: tx.vout.length - 6 })}</div>
                  )}
                </div>
              </div>
            </Chapter>

            {!isCoinbase && (
              <Chapter n={3} title={t("tx.ch3")}>
                <p className="story-lead">
                  {t("tx.feeLead", { fee: formatBtc(tx.fee), rate: feeRate.toFixed(1) })}
                </p>
                <div className="stat-grid">
                  <div className="stat">
                    <span className="stat-k">{t("tx.in")}</span>
                    <span className="stat-v mono">{formatBtc(totalIn)}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-k">{t("tx.out")}</span>
                    <span className="stat-v mono">{formatBtc(totalOut)}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-k">{t("tx.fee")}</span>
                    <span className="stat-v mono accent">{formatBtc(tx.fee)}</span>
                  </div>
                </div>
              </Chapter>
            )}

            <Chapter n={isCoinbase ? 3 : 4} title={t("tx.chStatus")}>
              {confirmed ? (
                <p className="story-lead">
                  {t("tx.confirmedText", { height: nf(tx.status.block_height ?? 0) })}
                  {confirmations > 0 && " " + t("tx.confirmationsText", { n: nf(confirmations) })}
                </p>
              ) : (
                <p className="story-lead">{t("tx.pendingText")}</p>
              )}
            </Chapter>

            <Chapter n={isCoinbase ? 4 : 5} title={t("tx.chTech")}>
              <div className="stat-grid">
                <div className="stat">
                  <span className="stat-k">{t("tx.vsize")}</span>
                  <span className="stat-v mono">{nf(vsize)} vB</span>
                </div>
                <div className="stat">
                  <span className="stat-k">{t("tx.weight")}</span>
                  <span className="stat-v mono">{nf(tx.weight)} WU</span>
                </div>
                <div className="stat">
                  <span className="stat-k">{t("tx.io")}</span>
                  <span className="stat-v mono">{tx.vin.length} / {tx.vout.length}</span>
                </div>
              </div>
              <p className="dim" style={{ fontSize: 13, marginTop: 14 }}>
                {t("tx.techNote")}
              </p>
            </Chapter>
          </>
        )}
      </main>

      <footer className="suite-footer">
        <p>{t("tx.footer")}</p>
      </footer>
    </>
  );
}
