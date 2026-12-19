import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { SuiteBar } from "../components/SuiteBar";
import { Icon } from "../components/Icon";
import { useI18n } from "../i18n";
import { getArticle } from "../content/academy";
import { TOOLS } from "../tools";

export function Article() {
  const { slug } = useParams();
  const { t, lang } = useI18n();
  const article = slug ? getArticle(slug, lang) : undefined;

  if (!article) {
    return (
      <>
        <SuiteBar back subtitle="Academy" />
        <main className="wrap">
          <div className="soon-wrap">
            <h2>{t("academy.notFound")}</h2>
            <Link to="/academy" className="btn-ghost">
              ← Academy
            </Link>
          </div>
        </main>
      </>
    );
  }

  const relatedTools = article.related
    .map((s) => TOOLS.find((tool) => tool.slug === s))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool));

  const relatedReads = article.relatedArticles
    .map((s) => getArticle(s, lang))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <SuiteBar back subtitle={article.title} />
      <main className="wrap stack">
        <article className="card article">
          <p className="label">{article.topic}</p>
          <h1 className="article-title">{article.title}</h1>
          <div className="prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.body}</ReactMarkdown>
          </div>

          <div className="article-attr">
            <p>
              {t("academy.adaptedFrom", {
                title: article.sourceTitle,
                author: article.sourceAuthor,
              })}{" "}
              ·{" "}
              <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">
                {t("academy.viewSource")}
              </a>
            </p>
            <p className="faint">{t("academy.license")}</p>
          </div>
        </article>

        {relatedTools.length > 0 && (
          <section className="card">
            <p className="label">{t("academy.relatedTools")}</p>
            <div className="related-grid">
              {relatedTools.map((tool) => (
                <Link key={tool.slug} to={tool.path} className="related-link">
                  <Icon name={tool.icon} size={18} />
                  <span>{t(`tools.${tool.slug}.title`)}</span>
                  <Icon name="arrow-right" size={15} className="related-arrow" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {relatedReads.length > 0 && (
          <section className="card">
            <p className="label">{t("academy.keepReading")}</p>
            <div className="related-grid">
              {relatedReads.map((a) => (
                <Link key={a.slug} to={`/academy/${a.slug}`} className="related-link">
                  <Icon name="lightbulb" size={18} />
                  <span>{a.title}</span>
                  <Icon name="arrow-right" size={15} className="related-arrow" />
                </Link>
              ))}
            </div>
          </section>
        )}

        <Link to="/academy" className="btn-ghost" style={{ alignSelf: "flex-start" }}>
          ← Academy
        </Link>
      </main>

      <footer className="suite-footer">
        <p>{t("footer.data")}</p>
      </footer>
    </>
  );
}
