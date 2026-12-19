import { Link } from "react-router-dom";
import { SuiteBar } from "../components/SuiteBar";
import { Icon } from "../components/Icon";
import { useI18n } from "../i18n";
import { articlesFor } from "../content/academy";

export function Academy() {
  const { t, lang } = useI18n();
  const articles = articlesFor(lang);
  return (
    <>
      <SuiteBar back subtitle="Academy" />
      <main className="wrap stack">
        <section className="card card-hero">
          <p className="label">Academy</p>
          <p className="dim">{t("academy.intro")}</p>
        </section>

        <section className="academy-list">
          {articles.map((a) => (
            <Link key={a.slug} to={`/academy/${a.slug}`} className="academy-card">
              <div className="academy-card-top">
                <span className="pill">{a.topic}</span>
                <Icon name="arrow-right" size={16} className="academy-arrow" />
              </div>
              <h3>{a.title}</h3>
              <p>{a.summary}</p>
            </Link>
          ))}
        </section>
      </main>

      <footer className="suite-footer">
        <p>{t("footer.data")}</p>
      </footer>
    </>
  );
}
