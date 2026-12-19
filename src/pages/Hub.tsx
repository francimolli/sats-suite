import { Link } from "react-router-dom";
import { SuiteBar } from "../components/SuiteBar";
import { Icon } from "../components/Icon";
import { useI18n } from "../i18n";
import { TOOLS } from "../tools";

export function Hub() {
  const { t } = useI18n();
  return (
    <>
      <SuiteBar />
      <main className="wrap">
        <section className="hub-hero">
          <h2>{t("hub.title")}</h2>
          <p>
            {t("hub.bodyA")}
            <strong>{t("hub.bodyStrong")}</strong>
            {t("hub.bodyB")}
          </p>
        </section>

        <section className="tool-grid">
          {TOOLS.map((tool) => {
            const soon = tool.status === "soon";
            const card = (
              <>
                <div className="tool-ico">
                  <Icon name={tool.icon} size={22} />
                </div>
                <h3>
                  {t(`tools.${tool.slug}.title`)}
                  {soon ? (
                    <span className="pill soon">{t("hub.pill.soon")}</span>
                  ) : (
                    <span className="pill green">{t("hub.pill.ready")}</span>
                  )}
                </h3>
                <p>{t(`tools.${tool.slug}.blurb`)}</p>
              </>
            );
            return soon ? (
              <div key={tool.slug} className="tool-card disabled">
                {card}
              </div>
            ) : (
              <Link key={tool.slug} to={tool.path} className="tool-card">
                {card}
              </Link>
            );
          })}
        </section>
      </main>

      <footer className="suite-footer">
        <p>
          <Link to="/verify" className="accent">{t("hub.verify")}</Link>
        </p>
        <p style={{ marginTop: 6 }}>{t("footer.data")}</p>
      </footer>
    </>
  );
}
