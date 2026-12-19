import type { IconName } from "./components/Icon";

/** Struttura dei tool. Titoli e descrizioni vivono nel dizionario i18n
 *  (chiavi `tools.<slug>.title` / `.blurb`), unica fonte di verità. */
export interface Tool {
  slug: string;
  path: string;
  icon: IconName;
  status: "ready" | "soon";
}

export const TOOLS: Tool[] = [
  { slug: "dashboard", path: "/dashboard", icon: "wallet", status: "ready" },
  { slug: "timemachine", path: "/timemachine", icon: "history", status: "ready" },
  { slug: "inheritance", path: "/inheritance", icon: "scroll", status: "ready" },
  { slug: "proof", path: "/proof", icon: "shield", status: "ready" },
  { slug: "sandbox", path: "/sandbox", icon: "academy", status: "ready" },
  { slug: "txstory", path: "/txstory", icon: "book", status: "ready" },
  { slug: "zen", path: "/zen", icon: "compass", status: "ready" },
  { slug: "academy", path: "/academy", icon: "lightbulb", status: "ready" },
];
