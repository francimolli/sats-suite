import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { useI18n } from "../i18n";
import { LANGS } from "../i18n/dict";

interface Props {
  /** Se true mostra il link "indietro" alla home della suite. */
  back?: boolean;
  subtitle?: string;
  actions?: ReactNode;
}

export function SuiteBar({ back, subtitle, actions }: Props) {
  const { lang, setLang, t } = useI18n();
  return (
    <header className="suite-bar">
      <Link to="/" className="brand">
        <span className="logo" aria-hidden="true">
          ₿
        </span>
        <div>
          <h1>Sats Suite</h1>
          <p className="tagline">{subtitle ?? t("bar.tagline")}</p>
        </div>
      </Link>
      <div className="bar-actions">
        <span className="led" title="Bitcoin mainnet">
          MAINNET
        </span>
        <div className="seg" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button
              key={l.code}
              className={l.code === lang ? "active" : ""}
              onClick={() => setLang(l.code)}
              aria-pressed={l.code === lang}
            >
              {l.label}
            </button>
          ))}
        </div>
        {actions}
        {back && (
          <Link to="/" className="back-link">
            {t("bar.allTools")}
          </Link>
        )}
      </div>
    </header>
  );
}
