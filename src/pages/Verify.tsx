import { SuiteBar } from "../components/SuiteBar";
import { Icon } from "../components/Icon";
import { useI18n } from "../i18n";

// Aggiorna con l'URL reale del repository una volta pubblicato.
const REPO_URL = "https://github.com/sats-suite/sats-suite";

export function Verify() {
  const { t } = useI18n();
  const sections = [
    { k: "s1", icon: "shield" as const },
    { k: "s2", icon: "wallet" as const },
    { k: "s3", icon: "book" as const },
    { k: "s4", icon: "shield" as const },
    { k: "s5", icon: "compass" as const },
    { k: "s6", icon: "history" as const },
  ];

  return (
    <>
      <SuiteBar back subtitle={t("verify.title")} />
      <main className="wrap stack">
        <section className="card card-hero">
          <p className="label">{t("verify.title")}</p>
          <p className="dim">{t("verify.intro")}</p>
          <a
            className="btn"
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginTop: 16, display: "inline-flex", alignItems: "center", gap: 8 }}
          >
            {t("verify.repo")}
            <Icon name="arrow-right" size={16} />
          </a>
        </section>

        <section className="verify-grid">
          {sections.map(({ k, icon }) => (
            <div className="card verify-item" key={k}>
              <span className="verify-ico accent">
                <Icon name={icon} size={20} />
              </span>
              <div>
                <h3>{t(`verify.${k}title`)}</h3>
                <p>{t(`verify.${k}`)}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="card">
          <p className="label">{t("verify.howTitle")}</p>
          <ol className="doc-steps-screen">
            <li>{t("verify.how1")}</li>
            <li className="mono">{t("verify.how2")}</li>
            <li>{t("verify.how3")}</li>
          </ol>
        </section>
      </main>

      <footer className="suite-footer">
        <p>{t("footer.data")}</p>
      </footer>
    </>
  );
}
