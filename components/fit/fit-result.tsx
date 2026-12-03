"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  Download,
  Info,
  MessageSquare,
  Printer,
  Route,
  Save,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { ScoreRing } from "@/components/fit/score-ring";
import { QUICK_WINS, ROADMAP, SKILL_BARS, TOTAL_STEPS, type Difficulty } from "@/lib/fixtures";
import { DEFAULT_HISTORY, type SavedRoadmap } from "@/lib/fixtures";
import { downloadJson, readStore, writeStore } from "@/lib/store";
import { toast } from "@/lib/toast";

const SUBSCORES = [
  { label: "Must-have", value: 68 },
  { label: "Nice-to-have", value: 55 },
  { label: "Experience", value: 80 },
  { label: "Education", value: 90 },
];

export function FitResult() {
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | Difficulty>("all");
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(t);
  }, []);

  function toggleStep(id: string) {
    setDone((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function saveToHistory() {
    const existing = readStore<SavedRoadmap[]>("history", DEFAULT_HISTORY);
    if (existing.some((h) => h.id === "rm_8f31c2")) {
      toast("This roadmap is already saved in History.");
      return;
    }
    const item: SavedRoadmap = {
      id: "rm_8f31c2",
      role: "Senior Data Analyst",
      company: "Fintech company · Dhaka",
      score: 72,
      progress: 0,
      date: "Saved just now",
    };
    writeStore("history", [item, ...existing]);
    toast("Saved to History — this browser only.");
  }

  function exportJson() {
    downloadJson("skillhive-roadmap.json", {
      id: "rm_8f31c2",
      role: "Senior Data Analyst",
      company: "Fintech company · Dhaka",
      score: 72,
      hoursPerWeek: 8,
      phases: ROADMAP.map((p) => ({
        phase: p.n,
        title: p.title,
        schedule: p.schedule,
        steps: p.steps.map((s) => ({ id: s.id, title: s.title, difficulty: s.difficulty, kind: s.kind })),
      })),
    });
    toast("Roadmap JSON exported.");
  }

  if (loading) {
    return (
      <div className="page-head">
        <span className="eyebrow">FitHive · Result</span>
        <div style={{ padding: "70px 0", textAlign: "center" }}>
          <div className="spinner" style={{ width: 44, height: 44, borderWidth: 4, margin: "0 auto 16px" }} />
          <h2 style={{ fontSize: "var(--fs-h3)" }}>Extracting skills and scoring your fit…</h2>
          <p className="small muted" style={{ marginTop: 6 }}>
            Typically under 3 seconds. Your documents stay in memory.
          </p>
        </div>
      </div>
    );
  }

  const doneCount = Object.values(done).filter(Boolean).length + 3;

  return (
    <>
      <div className="page-head no-print">
        <div className="row between">
          <div>
            <span className="eyebrow">FitHive · Result</span>
            <h1 style={{ marginTop: 8 }}>Your next move, made clearer.</h1>
          </div>
          <span className="pill-note">
            <Sparkles aria-hidden /> Scored with explainable rules + AI extraction
          </span>
        </div>
      </div>

      <div className="result-grid">
        <div className="stack" style={{ gap: "var(--s5)" }}>
          {/* Score */}
          <section className="score-card" aria-label="Fit score summary">
            <ScoreRing value={72} />
            <div className="score-meta">
              <span className="verdict"><Check aria-hidden /> Strong foundation — closeable gap</span>
              <h2>Senior Data Analyst</h2>
              <p className="role-line">Fintech company · Dhaka · 3–5 years equivalent · posted 2 days ago</p>
              <div className="subscores">
                {SUBSCORES.map((s) => (
                  <div className="subscore" key={s.label}>
                    <span>{s.label}</span>
                    <strong>{s.value}%</strong>
                    <div className="mini-bar"><i style={{ width: `${s.value}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Skills */}
          <section className="card">
            <div className="card-head">
              <div>
                <h3>Skill by skill</h3>
                <p>Your evidenced level vs the level this role asks for. The marker shows the requirement.</p>
              </div>
              <span className="badge">4 gaps · 3 quick wins</span>
            </div>
            <div className="bars">
              {SKILL_BARS.map((s) => (
                <div className="bar-row" key={s.name}>
                  <div className="br-name">
                    <span>{s.name}</span>
                    <span className={`badge ${s.type === "must" ? "badge-primary" : "badge-accent"} tiny`}>
                      {s.type === "must" ? "must" : "nice"}
                    </span>
                  </div>
                  <div className="br-track">
                    <i style={{ width: `${s.you}%` }} />
                    <span className="req" style={{ left: `${s.required}%` }} />
                  </div>
                  <div className="br-val">{s.you} <em>/ 100</em></div>
                </div>
              ))}
            </div>
            <div className="notice success" style={{ marginTop: 18 }}>
              <Check aria-hidden />
              <span>
                <strong>Evidence cross-check:</strong> your public GitHub shows pandas and SQL usage — the parser
                under-credited you, so we raised Python by 8 points.
              </span>
            </div>
          </section>

          {/* Quick wins */}
          <section className="card">
            <div className="card-head">
              <div><h3>Small changes, stronger evidence</h3><p>Highest score-to-effort wins, in order.</p></div>
            </div>
            <div className="quick-wins">
              {QUICK_WINS.map((q, i) => (
                <div className="qw" key={q.title}>
                  <span className="qw-n">{i + 1}</span>
                  <div><strong>{q.title}</strong><span>{q.note}</span></div>
                </div>
              ))}
            </div>
          </section>

          {/* Roadmap */}
          <section className="card" id="roadmap">
            <div className="card-head">
              <div><h3>Your learning roadmap</h3><p>4 phases · prerequisites respected · paced at 8 h/week</p></div>
              <div className="filter" role="group" aria-label="Filter by difficulty">
                {(["all", "easy", "medium", "hard"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={filter === f}
                    onClick={() => setFilter(f)}
                  >
                    {f === "all" ? "All" : f[0].toUpperCase() + f.slice(1)}
                    {f === "all" && <span className="count"> {TOTAL_STEPS}</span>}
                  </button>
                ))}
              </div>
            </div>

            <div className="roadmap-phases">
              {ROADMAP.map((phase) => {
                const visible = phase.steps.filter((s) => filter === "all" || s.difficulty === filter);
                if (visible.length === 0) return null;
                const phaseDone = phase.steps.filter((s) => done[s.id]).length;
                return (
                  <details className="phase" key={phase.n} open={phase.n === 1}>
                    <summary>
                      <span className="ph-num">{phase.n}</span>
                      <span className="ph-meta">
                        <strong>{phase.title}</strong>
                        <span>{phase.schedule}</span>
                      </span>
                      <span className="ph-pct">{phaseDone}/{phase.steps.length}</span>
                    </summary>
                    <div className="ph-body">
                      {visible.map((step) => (
                        <div className={`step-row${done[step.id] ? " done" : ""}`} key={step.id}>
                          <button
                            className="step-check"
                            type="button"
                            aria-label={`Mark ${step.title} complete`}
                            aria-pressed={Boolean(done[step.id])}
                            onClick={() => toggleStep(step.id)}
                          >
                            <Check aria-hidden />
                          </button>
                          <div className="step-main">
                            <span className="st-title">{step.title}</span>
                            <span className="st-sub">{step.detail}</span>
                          </div>
                          <span className="step-side">
                            <span className={`chip difficulty-${step.difficulty}`}>
                              <span className="dot" />
                              {step.difficulty[0].toUpperCase() + step.difficulty.slice(1)}
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </details>
                );
              })}
            </div>
          </section>
        </div>

        {/* Rail */}
        <aside className="stack no-print" style={{ gap: "var(--s4)", position: "sticky", top: "calc(var(--nav-h) + 16px)" }}>
          <section className="card">
            <div className="card-head"><div><h3>Make it official</h3><p>Save, export or print this report.</p></div></div>
            <div className="action-stack">
              <Link className="btn btn-primary" href="/study/">
                <Route aria-hidden /> Open learning roadmap
              </Link>
              <button className="btn btn-secondary" type="button" onClick={saveToHistory}>
                <Save aria-hidden /> Save to history
              </button>
              <button className="btn btn-secondary" type="button" onClick={exportJson}>
                <Download aria-hidden /> Export JSON
              </button>
              <button className="btn btn-secondary" type="button" onClick={() => window.print()}>
                <Printer aria-hidden /> Print report
              </button>
            </div>
          </section>

          <section className="card">
            <div className="card-head">
              <div><h3>Roadmap at a glance</h3><p>8 weeks · 60 total hours</p></div>
              <span className="badge badge-primary">4 phases</span>
            </div>
            <ul className="phase-progress">
              {[
                { name: "SQL", pct: 66 },
                { name: "Python", pct: 33 },
                { name: "Visualise", pct: 50 },
                { name: "Interview", pct: 0 },
              ].map((p) => (
                <li key={p.name}>
                  <span className="pp-name">{p.name}</span>
                  <span className="pp-track"><i style={{ width: `${p.pct}%` }} /></span>
                  <span className="pp-pct">{p.pct}%</span>
                </li>
              ))}
            </ul>
            <div className="notice" style={{ marginTop: 16 }}>
              <Info aria-hidden />
              <span>Roadmap identity <code>rm_8f31c2</code> — saving twice won&apos;t duplicate it.</span>
            </div>
          </section>

          <section className="card">
            <div className="card-head"><div><h3>Not sure this is the right role?</h3></div></div>
            <p className="small muted" style={{ marginBottom: 14 }}>
              PathHive can compare this role against two or three adjacent paths using the same evidence.
            </p>
            <Link className="btn btn-soft btn-block" href="/path/">
              <MessageSquare aria-hidden /> Ask PathHive
            </Link>
          </section>

          <p className="tiny muted" style={{ paddingLeft: 4 }}>
            <TrendingUp size={12} style={{ display: "inline", verticalAlign: "-2px" }} aria-hidden />{" "}
            {doneCount > 3 ? `${doneCount} steps marked — keep going.` : "Small daily sessions beat weekend marathons."}
          </p>
        </aside>
      </div>
    </>
  );
}