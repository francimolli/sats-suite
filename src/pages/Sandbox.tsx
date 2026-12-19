import { useMemo, useState } from "react";
import { SuiteBar } from "../components/SuiteBar";
import { useI18n } from "../i18n";
import { type Lesson, type Step, lessonsFor } from "../content/lessons";

const STORAGE = "sats.gym.v1";
interface Progress {
  xp: number;
  best: Record<string, number>;
}
function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return { xp: 0, best: {} };
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- Mini-gioco: ordina le parole ---------- */
function OrderGame({
  step,
  onResult,
}: {
  step: Extract<Step, { kind: "order" }>;
  onResult: (correct: boolean) => void;
}) {
  const { t } = useI18n();
  const [pool, setPool] = useState(() =>
    shuffle(step.words.map((w, i) => ({ w, i })))
  );
  const [built, setBuilt] = useState<{ w: string; i: number }[]>([]);
  const [checked, setChecked] = useState<boolean | null>(null);

  const pick = (item: { w: string; i: number }) => {
    if (checked !== null) return;
    setBuilt((b) => [...b, item]);
    setPool((p) => p.filter((x) => x.i !== item.i));
  };
  const undo = () => {
    if (checked !== null) return;
    setBuilt((b) => {
      const last = b[b.length - 1];
      if (last) setPool((p) => [...p, last]);
      return b.slice(0, -1);
    });
  };
  const check = () => {
    const ok = built.every((x, idx) => x.i === idx);
    setChecked(ok);
    onResult(ok);
  };
  const reset = () => {
    setPool(shuffle(step.words.map((w, i) => ({ w, i }))));
    setBuilt([]);
    setChecked(null);
  };

  return (
    <div>
      <p className="gym-q">{step.intro}</p>
      <div className="gym-slots">
        {step.words.map((_, idx) => (
          <div
            key={idx}
            className={`gym-slot ${built[idx] ? "filled" : ""} ${
              checked !== null && built[idx]
                ? built[idx].i === idx
                  ? "ok"
                  : "bad"
                : ""
            }`}
          >
            <span className="gym-slot-n">{idx + 1}</span>
            {built[idx]?.w ?? ""}
          </div>
        ))}
      </div>

      {pool.length > 0 && checked === null && (
        <div className="gym-pool">
          {pool.map((item) => (
            <button key={item.i} className="gym-chip" onClick={() => pick(item)}>
              {item.w}
            </button>
          ))}
        </div>
      )}

      {checked === null ? (
        <div className="row" style={{ marginTop: 14 }}>
          <button className="btn" disabled={built.length !== step.words.length} onClick={check}>
            {t("gym.check")}
          </button>
          <button className="btn-ghost" disabled={!built.length} onClick={undo}>
            {t("gym.undo")}
          </button>
        </div>
      ) : (
        <div className={`gym-feedback ${checked ? "ok" : "bad"}`} style={{ marginTop: 14 }}>
          <strong>{checked ? t("gym.orderPerfect") : t("gym.orderWrong")}</strong> {step.why}
          {!checked && (
            <button className="btn-ghost" style={{ marginTop: 10 }} onClick={reset}>
              {t("gym.retry")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------- Player lezione ---------- */
function LessonPlayer({
  lesson,
  onExit,
  onComplete,
}: {
  lesson: Lesson;
  onExit: () => void;
  onComplete: (correct: number) => void;
}) {
  const { t } = useI18n();
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [orderDone, setOrderDone] = useState(false);

  const step = lesson.steps[idx];
  const isLast = idx === lesson.steps.length - 1;

  const answerMc = (i: number) => {
    if (revealed) return;
    setSelected(i);
    setRevealed(true);
    if (step.kind === "mc" && i === step.correct) setCorrectCount((c) => c + 1);
  };

  const next = () => {
    if (isLast) {
      onComplete(correctCount);
      return;
    }
    setIdx((i) => i + 1);
    setSelected(null);
    setRevealed(false);
    setOrderDone(false);
  };

  const canAdvance = step.kind === "mc" ? revealed : orderDone;

  return (
    <>
      <section className="card">
        <div className="gym-progress-head">
          <button className="gym-back" onClick={onExit}>
            {t("gym.exit")}
          </button>
          <div className="gym-progress-bar">
            <div
              className="gym-progress-fill"
              style={{ width: `${((idx + (canAdvance ? 1 : 0)) / lesson.steps.length) * 100}%` }}
            />
          </div>
          <span className="gym-progress-txt">
            {idx + 1}/{lesson.steps.length}
          </span>
        </div>
      </section>

      <section className="card gym-step">
        {step.kind === "mc" ? (
          <>
            <p className="gym-q">{step.q}</p>
            <div className="gym-options">
              {step.options.map((opt, i) => {
                let cls = "gym-option";
                if (revealed) {
                  if (i === step.correct) cls += " correct";
                  else if (i === selected) cls += " wrong";
                }
                return (
                  <button key={i} className={cls} onClick={() => answerMc(i)} disabled={revealed}>
                    {opt}
                  </button>
                );
              })}
            </div>
            {revealed && (
              <div className={`gym-feedback ${selected === step.correct ? "ok" : "bad"}`}>
                <strong>{selected === step.correct ? t("gym.correct") : t("gym.notQuite")}</strong>{" "}
                {step.why}
              </div>
            )}
          </>
        ) : (
          <OrderGame
            step={step}
            onResult={(ok) => {
              if (ok && !orderDone) {
                setCorrectCount((c) => c + 1);
                setOrderDone(true);
              } else if (!ok) {
                setOrderDone(true);
              }
            }}
          />
        )}

        {canAdvance && (
          <button className="btn gym-next" onClick={next}>
            {isLast ? t("gym.complete") : t("gym.next")}
          </button>
        )}
      </section>
    </>
  );
}

/* ============================================================ */
export function Sandbox() {
  const { t, lang } = useI18n();
  const lessons = useMemo(() => lessonsFor(lang), [lang]);
  const [progress, setProgress] = useState<Progress>(() => loadProgress());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [justFinished, setJustFinished] = useState<{ correct: number; total: number } | null>(null);

  const active = useMemo(
    () => lessons.find((l) => l.id === activeId) ?? null,
    [activeId, lessons]
  );

  const save = (p: Progress) => {
    setProgress(p);
    localStorage.setItem(STORAGE, JSON.stringify(p));
  };

  const completeLesson = (lesson: Lesson, correct: number) => {
    const prevBest = progress.best[lesson.id] ?? 0;
    const gained = Math.max(0, correct - prevBest) * 10;
    save({
      xp: progress.xp + gained,
      best: { ...progress.best, [lesson.id]: Math.max(prevBest, correct) },
    });
    setJustFinished({ correct, total: lesson.steps.length });
    setActiveId(null);
  };

  const totalXpPossible = lessons.reduce((s, l) => s + l.steps.length * 10, 0);

  return (
    <>
      <SuiteBar
        back
        subtitle={t("tools.sandbox.title")}
        actions={<span className="gym-xp">{t("gym.xp", { n: progress.xp })}</span>}
      />

      <main className="wrap stack">
        {active ? (
          <LessonPlayer
            lesson={active}
            onExit={() => setActiveId(null)}
            onComplete={(c) => completeLesson(active, c)}
          />
        ) : (
          <>
            <section className="card card-hero">
              <p className="label">{t("gym.heroLabel")}</p>
              <p className="dim">{t("gym.heroDim")}</p>
              <div className="gym-xpbar">
                <div
                  className="gym-xpbar-fill"
                  style={{ width: `${(progress.xp / totalXpPossible) * 100}%` }}
                />
              </div>
              <p className="faint" style={{ fontSize: 12.5, marginTop: 8 }}>
                {t("gym.progress", {
                  xp: progress.xp,
                  total: totalXpPossible,
                  started: Object.keys(progress.best).length,
                  count: lessons.length,
                })}
              </p>
            </section>

            {justFinished && (
              <section className="card gym-done">
                {t("gym.done", { correct: justFinished.correct, total: justFinished.total })}
              </section>
            )}

            <section className="gym-grid">
              {lessons.map((l) => {
                const best = progress.best[l.id];
                const done = best === l.steps.length;
                return (
                  <button key={l.id} className="gym-card" onClick={() => setActiveId(l.id)}>
                    <div className="gym-card-ico">{l.icon}</div>
                    <div className="gym-card-body">
                      <h3>
                        {l.title}
                        {done && <span className="pill green">✓</span>}
                      </h3>
                      <p>{l.desc}</p>
                      {best != null && (
                        <p className="gym-card-best">
                          {t("gym.best", { best, total: l.steps.length })}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </section>
          </>
        )}
      </main>

      <footer className="suite-footer">
        <p>{t("footer.data")}</p>
      </footer>
    </>
  );
}
