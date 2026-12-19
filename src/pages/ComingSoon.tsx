import { Link } from "react-router-dom";
import { SuiteBar } from "../components/SuiteBar";
import { Icon } from "../components/Icon";
import { useI18n } from "../i18n";
import type { Tool } from "../tools";

export function ComingSoon({ tool }: { tool: Tool }) {
  const { t } = useI18n();
  const title = t(`tools.${tool.slug}.title`);
  return (
    <>
      <SuiteBar back subtitle={title} />
      <main className="wrap">
        <div className="soon-wrap">
          <span className="soon-ico accent" aria-hidden="true">
            <Icon name={tool.icon} size={44} />
          </span>
          <h2>{title}</h2>
          <p>{t(`tools.${tool.slug}.blurb`)}</p>
          <p className="faint">{t("soon.note")}</p>
          <Link to="/" className="btn-ghost">
            {t("bar.back")}
          </Link>
        </div>
      </main>
    </>
  );
}
