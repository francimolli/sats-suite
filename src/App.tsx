import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Hub } from "./pages/Hub";
import { Dashboard } from "./pages/Dashboard";
import { TxStory } from "./pages/TxStory";
import { TimeMachine } from "./pages/TimeMachine";
import { Inheritance } from "./pages/Inheritance";
import { Zen } from "./pages/Zen";
import { Proof } from "./pages/Proof";
import { Sandbox } from "./pages/Sandbox";
import { Academy } from "./pages/Academy";
import { Verify } from "./pages/Verify";
import { ComingSoon } from "./pages/ComingSoon";
import { TOOLS } from "./tools";

// L'articolo carica il renderer markdown: code-split per non appesantire il bundle base.
const Article = lazy(() =>
  import("./pages/Article").then((m) => ({ default: m.Article }))
);

export function App() {
  return (
    <>
      <div className="bg-glow" aria-hidden="true" />
      <Suspense fallback={<p className="wrap mono faint" style={{ padding: 40 }}>LOADING…</p>}>
        <Routes>
          <Route path="/" element={<Hub />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/txstory" element={<TxStory />} />
          <Route path="/timemachine" element={<TimeMachine />} />
          <Route path="/inheritance" element={<Inheritance />} />
          <Route path="/zen" element={<Zen />} />
          <Route path="/proof" element={<Proof />} />
          <Route path="/sandbox" element={<Sandbox />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/academy/:slug" element={<Article />} />
          <Route path="/verify" element={<Verify />} />
          {TOOLS.filter((t) => t.status === "soon").map((t) => (
            <Route key={t.slug} path={t.path} element={<ComingSoon tool={t} />} />
          ))}
          <Route path="*" element={<Hub />} />
        </Routes>
      </Suspense>
    </>
  );
}
