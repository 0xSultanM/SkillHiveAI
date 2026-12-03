"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Download,
  FolderOpen,
  Import,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import { DEFAULT_HISTORY, type SavedRoadmap } from "@/lib/fixtures";
import { downloadJson, readStore, writeStore } from "@/lib/store";
import { toast } from "@/lib/toast";

type Filter = "all" | "progress" | "completed";

export function HistoryClient() {
  const [items, setItems] = useState<SavedRoadmap[]>(DEFAULT_HISTORY);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [pending, setPending] = useState<SavedRoadmap | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Hydration-safe load: server renders the demo list, then the browser restores saved items.
  useEffect(() => {
    /* eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is client-only */
    setItems(readStore<SavedRoadmap[]>("history", DEFAULT_HISTORY));
  }, []);

  const visible = useMemo(() => {
    return items.filter((h) => {
      if (filter === "completed" && h.progress < 100) return false;
      if (filter === "progress" && h.progress >= 100) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return h.role.toLowerCase().includes(q) || h.company.toLowerCase().includes(q);
      }
      return true;
    });
  }, [items, filter, query]);

  function remove(item: SavedRoadmap) {
    const next = items.filter((x) => x.id !== item.id);
    setItems(next);
    writeStore("history", next);
    setPending(null);
    toast("Roadmap removed from this browser.");
  }

  function importFile(file: File) {
    file
      .text()
      .then((raw) => {
        const parsed = JSON.parse(raw) as Partial<SavedRoadmap>;
        const item: SavedRoadmap = {
          id: parsed.id || `rm_${Date.now()}`,
          role: parsed.role || "Imported roadmap",
          company: parsed.company || "Imported JSON",
          score: Number(parsed.score) || 0,
          progress: Number(parsed.progress) || 0,
          date: "Imported just now",
          source: "Imported",
        };
        if (items.some((x) => x.id === item.id)) {
          toast("That roadmap is already in History — no duplicate added.");
          return;
        }
        const next = [item, ...items];
        setItems(next);
        writeStore("history", next);
        toast("Roadmap imported.");
      })
      .catch(() => toast("That file isn't a valid SkillHive roadmap JSON."));
  }

  return (
    <>
      <div className="page-head">
        <span className="eyebrow">History</span>
        <h1>Everything you&apos;ve analyzed.</h1>
        <p>
          Saved roadmaps live in this browser only. Exporting JSON is your portable backup — importing the same
          roadmap won&apos;t create duplicates.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <span className="empty-hex"><FolderOpen aria-hidden /></span>
          <h3>Your hive is empty — for now.</h3>
          <p>Run your first fit analysis and it will appear here automatically. Importing a roadmap JSON also lands here.</p>
          <div className="row" style={{ justifyContent: "center" }}>
            <Link className="btn btn-primary" href="/fit/">Analyze a job</Link>
            <Link className="btn btn-secondary" href="/path/">Ask PathHive</Link>
          </div>
        </div>
      ) : (
        <div>
          <div className="row between" style={{ marginBottom: "var(--s5)" }}>
            <div className="filter" role="group" aria-label="Filter history">
              {([
                { id: "all", label: "All", count: items.length },
                { id: "progress", label: "In progress", count: items.filter((x) => x.progress < 100).length },
                { id: "completed", label: "Completed", count: items.filter((x) => x.progress >= 100).length },
              ] as const).map((f) => (
                <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                  {f.label} <span className="count">{f.count}</span>
                </button>
              ))}
            </div>
            <div className="row" style={{ gap: 8 }}>
              <label className="sr-only" htmlFor="histSearch">Search history</label>
              <div className="input-group" style={{ minWidth: 240 }}>
                <Search size={15} style={{ alignSelf: "center", marginRight: -32, marginLeft: 12, color: "var(--muted)", zIndex: 1 }} aria-hidden />
                <input
                  className="input"
                  id="histSearch"
                  placeholder="Search role or company…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  style={{ paddingLeft: 38 }}
                />
              </div>
              <button className="btn btn-secondary btn-sm" type="button" onClick={() => fileRef.current?.click()}>
                <Upload aria-hidden /> Import JSON
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) importFile(f);
                  e.target.value = "";
                }}
              />
            </div>
          </div>

          {visible.length === 0 ? (
            <div className="empty-state">
              <span className="empty-hex"><Search aria-hidden /></span>
              <h3>Nothing matches that filter.</h3>
              <p>Try a different status or clear the search box.</p>
              <button className="btn btn-secondary" type="button" onClick={() => { setFilter("all"); setQuery(""); }}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="hist-grid">
              {visible.map((h) => (
                <article className="hist-card" key={h.id}>
                  <div className="hist-top">
                    <div>
                      <div className="hist-title">{h.role}</div>
                      <div className="hist-sub">{h.company}</div>
                    </div>
                    <span className="hist-ring" style={{ "--p": h.score } as React.CSSProperties}>
                      <b>{h.score}%</b>
                    </span>
                  </div>
                  <div className="hist-meta">
                    <span>8 weeks</span>
                    <span>4 phases</span>
                    <span>{h.date}</span>
                    {h.source && <span className="muted">{h.source}</span>}
                  </div>
                  <div className="hist-progress">
                    <div className="hp-top"><span>Progress</span><span>{h.progress}%</span></div>
                    <div className="hp-bar"><i style={{ width: `${h.progress}%` }} /></div>
                  </div>
                  <div className="hist-actions">
                    <Link className="btn btn-primary btn-sm" href="/study/">Open</Link>
                    <button
                      className="btn btn-secondary btn-sm"
                      type="button"
                      onClick={() => {
                        downloadJson("skillhive-roadmap.json", h);
                        toast("Roadmap exported.");
                      }}
                    >
                      <Download aria-hidden /> Export
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      type="button"
                      aria-label={`Remove ${h.role}`}
                      onClick={() => setPending(h)}
                    >
                      <Trash2 aria-hidden />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="notice" style={{ marginTop: "var(--s5)" }}>
            <ShieldCheck aria-hidden />
            <span>
              Stored under <code>sh:history</code> in localStorage. Clearing site data removes everything — export
              first if you need a backup.
            </span>
          </div>
        </div>
      )}

      {/* confirm modal */}
      <div
        className={`modal${pending ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delTitle"
        aria-hidden={!pending}
      >
        <div className="modal-card">
          <h3 id="delTitle">Remove this roadmap?</h3>
          <p>
            {pending ? `“${pending.role}” and its progress will be removed from this browser.` : ""} Export it first if
            you want to keep a copy.
          </p>
          <div className="row" style={{ justifyContent: "space-between", marginTop: 20 }}>
            <button
              className="btn btn-secondary btn-sm"
              type="button"
              onClick={() => {
                if (pending) downloadJson("skillhive-roadmap.json", pending);
                toast("Exported before removal.");
              }}
            >
              <Download aria-hidden /> Export first
            </button>
            <span className="row" style={{ gap: 8 }}>
              <button className="btn btn-ghost btn-sm" type="button" onClick={() => setPending(null)}>Cancel</button>
              <button className="btn btn-danger btn-sm" type="button" onClick={() => pending && remove(pending)}>
                Remove
              </button>
            </span>
          </div>
        </div>
      </div>
      <div className={`backdrop${pending ? " open" : ""}`} onClick={() => setPending(null)} aria-hidden="true" />

      <div className="row" style={{ marginTop: 20, gap: 10 }}>
        <Link className="btn btn-primary" href="/fit/"><Import aria-hidden /> Start a new analysis</Link>
        <Link className="btn btn-soft" href="/path/">Ask PathHive</Link>
      </div>
    </>
  );
}