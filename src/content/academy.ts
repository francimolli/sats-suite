/* Caricamento build-time degli articoli adattati (markdown vendored),
   multilingua: file `slug.<lang>.md`. Nessuna chiamata a runtime. */

import type { Lang } from "../i18n/dict";

export interface Article {
  slug: string;
  lang: string;
  title: string;
  summary: string;
  topic: string;
  sourceTitle: string;
  sourceUrl: string;
  sourceAuthor: string;
  related: string[];
  relatedArticles: string[];
  body: string;
}

const raws = import.meta.glob("./academy/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function parse(raw: string): { meta: Record<string, string>; body: string } {
  const m = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!m) return { meta: {}, body: raw };
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: m[2].trim() };
}

function list(v?: string): string[] {
  return v ? v.split(",").map((s) => s.trim()).filter(Boolean) : [];
}

const ALL: Article[] = Object.entries(raws).map(([path, raw]) => {
  const base = path.split("/").pop()!.replace(/\.md$/, "");
  const dot = base.lastIndexOf(".");
  const slug = base.slice(0, dot);
  const lang = base.slice(dot + 1);
  const { meta, body } = parse(raw);
  return {
    slug,
    lang,
    title: meta.title ?? "Senza titolo",
    summary: meta.summary ?? "",
    topic: meta.topic ?? "",
    sourceTitle: meta.sourceTitle ?? "",
    sourceUrl: meta.sourceUrl ?? "",
    sourceAuthor: meta.sourceAuthor ?? "",
    related: list(meta.related),
    relatedArticles: list(meta.relatedArticles),
    body,
  };
});

/** Un articolo per slug, nella lingua richiesta con fallback all'italiano. */
export function articlesFor(lang: Lang): Article[] {
  const slugs = [...new Set(ALL.map((a) => a.slug))];
  return slugs
    .map(
      (slug) =>
        ALL.find((a) => a.slug === slug && a.lang === lang) ??
        ALL.find((a) => a.slug === slug && a.lang === "it")!
    )
    .sort((a, b) => a.topic.localeCompare(b.topic) || a.title.localeCompare(b.title));
}

export function getArticle(slug: string, lang: Lang): Article | undefined {
  return (
    ALL.find((a) => a.slug === slug && a.lang === lang) ??
    ALL.find((a) => a.slug === slug && a.lang === "it")
  );
}
