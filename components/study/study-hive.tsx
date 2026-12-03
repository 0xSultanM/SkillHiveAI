"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  Clock,
  Download,
  Flame,
  NotebookPen,
  PencilLine,
  Plus,
  Route,
  Trash2,
  X,
} from "lucide-react";
import { Heatmap } from "@/components/study/heatmap";
import { DEFAULT_DONE, DEFAULT_NOTES, ROADMAP, ROADMAPS, TOTAL_STEPS } from "@/lib/fixtures";
import { downloadJson, readStore, writeStore } from "@/lib/store";
import { toast } from "@/lib/toast";

type Note = { topic: string; text: string };
type Goal = { video: number; read: number };

const DEFAULT_GOAL: Goal = { video: 10, read: 5 };

export function StudyHive() {
  const [done, setDone] = useState<string[]>([...DEFAULT_DONE]);
  const [notes, setNotes] = useState<Note[]>(DEFAULT_NOTES);
  const [goal, setGoal] = useState<Goal>(DEFAULT_GOAL);
  const [goalDraft, setGoalDraft] = useState<Goal>(DEFAULT_GOAL);
  const [hideDone, setHideDone] = useState(false);
  const [roadmap, setRoadmap] = useState(ROADMAPS[0]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [goalOpen, setGoalOpen] = useState(false);
  const [noteTopic, setNoteTopic] = useState("Window functions & CTEs");
  const [noteText, setNoteText] = useState("");

  // Hydration-safe load: server renders fixtures, then the browser restores persisted state.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- localStorage is client-only; must sync after mount */
    setDone(readStore<string[]>("progress", [...DEFAULT_DONE]));
    setNotes(readStore<Note[]>("notes", DEFAULT_NOTES));
    const g = readStore<Goal>("goals", DEFAULT_GOAL);
    setGoal(g);
    setGoalDraft(g);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setDrawerOpen(false);
      setGoalOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen || goalOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen, goalOpen]);

  const progressPct = Math.round((done.length / TOTAL_STEPS) * 100);
  const studiedLabel = "4 h 20 m";
  const videoPct = Math.min(100, Math.round((6 / goal.video) * 100));

  function toggleStep(id: string) {
    const next = done.includes(id) ? done.filter((x) => x !== id) : [...done, id];
    setDone(next);
    writeStore("progress", next);
  }

  function saveNote() {
    const text = noteText.trim();
    if (!text) return;
    const next = [{ topic: noteTopic.trim() || "Untitled topic", text }, ...notes].slice(0, 30);
    setNotes(next);
    writeStore("notes", next);
    setNoteText("");
    toast("Note saved (browser only).");
  }

  function removeNote(index: number) {
    const next = notes.filter((_, i) => i !== index);
    setNotes(next);
    writeStore("notes", next);
    toast("Note deleted.");
  }

  function saveGoal() {
    setGoal(goalDraft);
    writeStore("goals", goalDraft);
    setGoalOpen(false);
    toast("Daily goal updated.");
  }

  function resetGoal() {
    setGoalDraft(DEFAULT_GOAL);
    toast("Reset to 10 min watch / 5 min read.");
  }

  function exportProgress() {
    downloadJson("skillhive-progress.json", {
      roadmap,
      streakDays: 12,
      goals: goal,
      completedSteps: done,
      notes,
      exportedAt: new Date().toISOString(),
    });
    toast("Progress snapshot exported.");
  }

  const recentNotes = useMemo(() => notes.slice(0, 2), [notes]);

  return (
    <>
      <div className="study-head">
        <div>
          <span className="eyebrow">StudyHive</span>
          <h1 style={{ marginTop: 6 }}>{roadmap}</h1>
          <p className="muted small" style={{ marginTop: 6 }}>
            Opened from FitHive · saved automatically · progress lives in this browser.
          </p>
        </div>
        <div className="sel-wrap">
          <label className="tiny muted" htmlFor="roadmapSel">Switch roadmap</label>
          <select
            className="select"
            id="roadmapSel"
            value={roadmap}
            onChange={(e) => {
              setRoadmap(e.target.value);
              toast(`Switched to “${e.target.value}”.`);
            }}
          >
            {ROADMAPS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <button className="btn btn-secondary btn-sm" type="button" onClick={exportProgress}>
            <Download aria-hidden /> Export with progress
          </button>
        </div>
      </div>

      {/* stats */}
      <div className="stat-row">
        <div className="card stat-card">
          <div className="stat-top">
            <span className="kpi-label">Current streak</span>
            <span className="icon"><Flame aria-hidden /></span>
          </div>
          <span className="stat-val">12 <small style={{ fontSize: "0.8rem", color: "var(--muted)" }}>days</small></span>
          <span className="stat-cap">Personal best: 21 days</span>
        </div>
        <div className="card stat-card">
          <div className="stat-top">
            <span className="kpi-label">Studied this week</span>
            <span className="icon"><Clock aria-hidden /></span>
          </div>
          <span className="stat-val">{studiedLabel}</span>
          <span className="stat-cap">Goal: 5 h 40 m / week</span>
        </div>
        <div className="card stat-card">
          <div className="stat-top">
            <span className="kpi-label">Roadmap progress</span>
            <span className="icon"><Route aria-hidden /></span>
          </div>
          <span className="stat-val">{progressPct}%</span>
          <span className="stat-cap">{done.length} of {TOTAL_STEPS} topics complete</span>
        </div>
        <div className="card stat-card">
          <div className="stat-top">
            <span className="kpi-label">Notes saved</span>
            <span className="icon"><PencilLine aria-hidden /></span>
          </div>
          <span className="stat-val">{notes.length}</span>
          <span className="stat-cap">Private, browser-only</span>
        </div>
      </div>

      <div className="result-grid">
        <div className="stack" style={{ gap: "var(--s5)" }}>
          {/* goal */}
          <section className="card goal-card">
            <div className="goal-title">
              <div>
                <h3>Today&apos;s streak goal</h3>
                <p className="tiny muted">
                  Watch <strong>{goal.video} min</strong> + read <strong>{goal.read} min</strong> to keep the hive
                  alive.
                </p>
              </div>
              <button className="btn btn-secondary btn-sm" type="button" onClick={() => { setGoalDraft(goal); setGoalOpen(true); }}>
                Edit goal
              </button>
            </div>
            <div className="goal-row">
              <div className="gl-top"><span>▶ Video watched</span><strong>6 / {goal.video} min</strong></div>
              <div className="goal-bar"><i style={{ width: `${videoPct}%` }} /></div>
            </div>
            <div className="goal-row">
              <div className="gl-top"><span>◫ Articles read</span><strong>5 / {goal.read} min</strong></div>
              <div className="goal-bar"><i style={{ width: "100%", background: "var(--success)" }} /></div>
            </div>
            <div className="notice success">
              <Check aria-hidden />
              <span>
                <strong>Read goal complete.</strong> {Math.max(0, goal.video - 6)} more watched minutes unlock today&apos;s
                streak badge.
              </span>
            </div>
          </section>

          {/* heatmap */}
          <section className="card heat-card">
            <div className="heat-head">
              <div>
                <h3>Study activity</h3>
                <p className="tiny muted" style={{ marginTop: 2 }}>Last 12 months · one cell per day</p>
              </div>
              <span className="badge badge-primary">12-day streak</span>
            </div>
            <Heatmap />
          </section>

          {/* steps */}
          <section className="card">
            <div className="card-head">
              <div>
                <h3>Your learning steps</h3>
                <p>Phase-by-phase · <span>{done.length} of {TOTAL_STEPS} done</span></p>
              </div>
              <label className="toggle">
                <input type="checkbox" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} />
                <span className="track" />
                <span className="tiny">Hide completed</span>
              </label>
            </div>

            {ROADMAP.map((phase) => {
              const phaseDone = phase.steps.filter((s) => done.includes(s.id)).length;
              const rows = phase.steps.filter((s) => !(hideDone && done.includes(s.id)));
              return (
                <details className="phase" key={phase.n} open={phase.n === 1}>
                  <summary>
                    <span className="ph-num">{phase.n}</span>
                    <span className="ph-meta">
                      <strong>{phase.title}</strong>
                      <span>{phaseSchedule(phase.n, phase.schedule, phaseDone, phase.steps.length)}</span>
                    </span>
                    <span className="ph-pct">{Math.round((phaseDone / phase.steps.length) * 100)}%</span>
                  </summary>
                  <div className="ph-body">
                    {rows.length === 0 && (
                      <p className="tiny muted">All steps in this phase are complete — nice work.</p>
                    )}
                    {rows.map((step) => {
                      const isDone = done.includes(step.id);
                      return (
                        <div className={`step-row${isDone ? " done" : ""}`} key={step.id}>
                          <button
                            className="step-check"
                            type="button"
                            aria-label={`Mark ${step.title} ${isDone ? "incomplete" : "complete"}`}
                            aria-pressed={isDone}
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
                      );
                    })}
                  </div>
                </details>
              );
            })}
          </section>
        </div>

        {/* rail */}
        <aside className="stack" style={{ gap: "var(--s4)", position: "sticky", top: "calc(var(--nav-h) + 16px)" }}>
          <section className="card">
            <div className="card-head"><div><h3>Phase progress</h3></div></div>
            <ul className="phase-progress">
              {ROADMAP.map((p) => {
                const n = p.steps.filter((s) => done.includes(s.id)).length;
                const pct = Math.round((n / p.steps.length) * 100);
                return (
                  <li key={p.n}>
                    <span className="pp-name">{["SQL", "Python", "Visualise", "Interview"][p.n - 1]}</span>
                    <span className="pp-track"><i style={{ width: `${pct}%` }} /></span>
                    <span className="pp-pct">{pct}%</span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="card">
            <div className="card-head">
              <div><h3>Recent notes</h3></div>
              <span className="badge">Private</span>
            </div>
            <div className="notes-list">
              {recentNotes.length === 0 && <p className="tiny muted">No notes yet — jot down the key idea from any topic.</p>}
              {recentNotes.map((n, i) => (
                <div className="note-item" key={`${n.topic}-${i}`}>
                  <strong>{n.topic}</strong>
                  <p>{n.text}</p>
                </div>
              ))}
            </div>
            <button className="btn btn-soft btn-block btn-sm" type="button" style={{ marginTop: 12 }} onClick={() => setDrawerOpen(true)}>
              <Plus aria-hidden /> Add a note
            </button>
          </section>

          <section className="card">
            <div className="card-head"><div><h3>Today&apos;s resources</h3></div></div>
            <div className="stack" style={{ gap: 8 }}>
              <div className="qw"><span className="qw-n">▶</span><div><strong>Window functions, visually</strong><span>Video · 24 min · free</span></div></div>
              <div className="qw"><span className="qw-n">◫</span><div><strong>SQL interview patterns</strong><span>Article · 15 min read</span></div></div>
            </div>
          </section>
        </aside>
      </div>

      {/* FAB */}
      <button className="fab no-print" type="button" onClick={() => setDrawerOpen(true)}>
        <NotebookPen aria-hidden /> Note
      </button>

      {/* backdrop */}
      <div
        className={`backdrop${drawerOpen || goalOpen ? " open" : ""}`}
        onClick={() => { setDrawerOpen(false); setGoalOpen(false); }}
        aria-hidden="true"
      />

      {/* drawer */}
      <aside
        className={`drawer no-print${drawerOpen ? " open" : ""}`}
        aria-hidden={!drawerOpen}
        aria-label="Notes"
      >
        <div className="drawer-head">
          <div><h3>Note this topic</h3><p>Saved in your browser · never uploaded</p></div>
          <button className="drawer-x" type="button" aria-label="Close" onClick={() => setDrawerOpen(false)}>
            <X aria-hidden />
          </button>
        </div>
        <div className="drawer-body">
          <div className="field">
            <label htmlFor="noteTopic">Topic</label>
            <input className="input" id="noteTopic" value={noteTopic} onChange={(e) => setNoteTopic(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="noteText">Your note</label>
            <textarea
              className="textarea"
              id="noteText"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="What clicked? What confused you? What will you try?"
            />
            <span className="hint">Markdown-lite: **bold**, lists, links.</span>
          </div>
          <div>
            <h4 style={{ fontSize: "var(--fs-xs)", textTransform: "uppercase", letterSpacing: ".06em", color: "var(--muted)", marginBottom: 8 }}>
              Saved notes
            </h4>
            <div className="notes-list">
              {notes.length === 0 && <p className="tiny muted">No notes yet.</p>}
              {notes.map((n, i) => (
                <div className="note-item" key={`${n.topic}-${i}`}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <strong>{n.topic}</strong>
                    <button
                      type="button"
                      aria-label={`Delete note ${n.topic}`}
                      onClick={() => removeNote(i)}
                      style={{ border: 0, background: "none", color: "var(--muted)", cursor: "pointer", padding: 0 }}
                    >
                      <Trash2 size={13} aria-hidden />
                    </button>
                  </div>
                  <p>{n.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="drawer-foot">
          <button className="btn btn-primary btn-block" type="button" onClick={saveNote}>Save note</button>
        </div>
      </aside>

      {/* goal modal */}
      <div className={`modal no-print${goalOpen ? " open" : ""}`} id="goalModal" role="dialog" aria-modal="true" aria-labelledby="goalTitle" aria-hidden={!goalOpen}>
        <div className="modal-card">
          <h3 id="goalTitle">Edit daily goal</h3>
          <p>Small, consistent sessions beat weekend marathons. Changing the goal never rewrites past streak days.</p>
          <div className="grid g2">
            <div className="field">
              <label htmlFor="goalVideo">Video minutes</label>
              <input
                className="input"
                id="goalVideo"
                type="number"
                min={1}
                max={240}
                value={goalDraft.video}
                onChange={(e) => setGoalDraft((g) => ({ ...g, video: Number(e.target.value) }))}
              />
            </div>
            <div className="field">
              <label htmlFor="goalRead">Reading minutes</label>
              <input
                className="input"
                id="goalRead"
                type="number"
                min={1}
                max={240}
                value={goalDraft.read}
                onChange={(e) => setGoalDraft((g) => ({ ...g, read: Number(e.target.value) }))}
              />
            </div>
          </div>
          <div className="row" style={{ justifyContent: "space-between", marginTop: 20 }}>
            <button className="btn btn-ghost btn-sm" type="button" onClick={resetGoal}>Reset to 10 / 5 min</button>
            <span className="row" style={{ gap: 8 }}>
              <button className="btn btn-ghost btn-sm" type="button" onClick={() => setGoalOpen(false)}>Cancel</button>
              <button className="btn btn-primary btn-sm" type="button" onClick={saveGoal}>Save goal</button>
            </span>
          </div>
        </div>
      </div>

      <p className="tiny muted no-print" style={{ marginTop: 24 }}>
        <Link href="/fit/">Start another analysis</Link> · <Link href="/path/">Ask PathHive for a new plan</Link>
      </p>
    </>
  );
}

function phaseSchedule(n: number, schedule: string, done: number, total: number): string {
  const base = schedule.replace(/·\s*\d+\s*h.*$/, "").trim();
  return `${base} · ${done} of ${total} complete`;
}