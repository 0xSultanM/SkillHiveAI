"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  X,
} from "lucide-react";
import { PERSONAS, type Persona } from "@/lib/fixtures";
import { toast } from "@/lib/toast";

type Tab = "resume" | "github";
type JobTab = "url" | "paste" | "shot";

export function FitCapture() {
  const router = useRouter();
  const [profileTab, setProfileTab] = useState<Tab>("resume");
  const [jobTab, setJobTab] = useState<JobTab>("url");
  const [persona, setPersona] = useState<Persona["id"]>("rafid");
  const [skills, setSkills] = useState<string[]>(PERSONAS[0].skills);
  const [fileName, setFileName] = useState<string | null>(null);
  const [shotName, setShotName] = useState<string | null>(null);
  const [jobUrl, setJobUrl] = useState("");
  const [jobState, setJobState] = useState<{ kind: "idle" | "busy" | "ok" | "err"; text: string }>({
    kind: "idle",
    text: "",
  });
  const [hours, setHours] = useState(8);
  const [nice, setNice] = useState(true);
  const [newSkill, setNewSkill] = useState("");
  const resumeInput = useRef<HTMLInputElement>(null);
  const shotInput = useRef<HTMLInputElement>(null);

  function applyPersona(p: Persona) {
    setPersona(p.id);
    setSkills(p.skills);
    setFileName(null);
  }

  function removeSkill(s: string) {
    setSkills((prev) => prev.filter((x) => x !== s));
  }

  function addSkill() {
    const value = newSkill.trim();
    if (!value) return;
    if (skills.includes(value)) {
      toast("That skill is already in the list.");
      return;
    }
    setSkills((prev) => [...prev, value]);
    setNewSkill("");
  }

  function fetchJob() {
    if (!jobUrl.trim()) {
      setJobState({ kind: "err", text: "Paste a job link first." });
      return;
    }
    setJobState({ kind: "busy", text: "Reading the public posting…" });
    window.setTimeout(() => {
      setJobState({
        kind: "ok",
        text: "Job details found: Senior Data Analyst · Fintech · Dhaka.",
      });
      toast("4 required skills extracted from the posting.");
    }, 1100);
  }

  function analyze() {
    if (skills.length === 0) {
      toast("Add at least one skill before analysing.");
      return;
    }
    router.push("/fit/result/");
  }

  return (
    <>
      <div className="page-head">
        <span className="eyebrow">FitHive</span>
        <h1>Where do you stand for this role?</h1>
        <p>
          Add your profile and a real job. SkillHive extracts the skills, scores the fit with evidence, and plans the
          shortest path to close the gap.
        </p>
      </div>

      <div className="stepper" aria-label="Progress">
        <span className="st active"><span className="n">1</span>Capture</span>
        <span className="line" />
        <span className="st"><span className="n">2</span>Review skills</span>
        <span className="line" />
        <span className="st"><span className="n">3</span>Fit result</span>
      </div>

      <div className="capture-grid">
        {/* Profile */}
        <section className="panel" aria-labelledby="profileTitle">
          <div className="panel-head">
            <h3 id="profileTitle"><span className="num">1</span>Your profile</h3>
            <span className="badge badge-success">Private</span>
          </div>

          <div className="tabs" role="tablist" aria-label="Profile source">
            <button type="button" role="tab" aria-selected={profileTab === "resume"} onClick={() => setProfileTab("resume")}>
              Resume
            </button>
            <button type="button" role="tab" aria-selected={profileTab === "github"} onClick={() => setProfileTab("github")}>
              GitHub
            </button>
          </div>

          {profileTab === "resume" ? (
            <div style={{ marginTop: 16 }}>
              {fileName ? (
                <div className="file-chip">
                  <span className="fc-icon"><FileText aria-hidden /></span>
                  <span className="fc-meta">
                    <span className="fc-name">{fileName}</span>
                    <span className="fc-sub">parsed in memory</span>
                  </span>
                  <button className="fc-x" type="button" aria-label="Remove file" onClick={() => setFileName(null)}>
                    <X aria-hidden />
                  </button>
                </div>
              ) : (
                <div
                  className="dropzone"
                  role="button"
                  tabIndex={0}
                  aria-label="Upload resume"
                  onClick={() => resumeInput.current?.click()}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") resumeInput.current?.click();
                  }}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const f = e.dataTransfer.files?.[0];
                    if (f) setFileName(f.name);
                  }}
                >
                  <span className="dz-icon"><UploadCloud aria-hidden /></span>
                  <strong>Drop your resume here</strong>
                  <span>PDF, DOCX or TXT · up to 8 MB · parsed in memory</span>
                  <span className="btn btn-secondary btn-sm" style={{ marginTop: 4 }}>Browse files</span>
                  <input
                    ref={resumeInput}
                    type="file"
                    accept=".pdf,.docx,.txt,.md"
                    hidden
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setFileName(f.name);
                    }}
                  />
                </div>
              )}
              <p className="tiny muted" style={{ marginTop: 10 }}>
                No account. Nothing stored — your file is read once to extract skills.
              </p>
            </div>
          ) : (
            <div style={{ marginTop: 16 }} className="field">
              <label htmlFor="ghUser">GitHub username or profile URL</label>
              <div className="input-group">
                <input className="input" id="ghUser" placeholder="e.g. octocat" autoComplete="off" />
                <button
                  className="btn btn-secondary"
                  type="button"
                  onClick={() => {
                    setSkills((prev) => (prev.includes("Git") ? prev : [...prev, "Git"]));
                    toast("Public repos analysed — 14 skills evidenced.");
                  }}
                >
                  Analyse
                </button>
              </div>
              <span className="hint">Public repositories only. Optional sign-in raises the API limit.</span>
            </div>
          )}

          <hr className="divider" />

          <div className="row between" style={{ marginBottom: 8 }}>
            <strong style={{ fontSize: "var(--fs-sm)" }}>Try a demo profile</strong>
            <span className="tiny muted">No file needed</span>
          </div>
          <div className="demo-personas">
            {PERSONAS.map((p) => (
              <button
                key={p.id}
                className={`demo-persona${persona === p.id ? " sel" : ""}`}
                type="button"
                onClick={() => applyPersona(p)}
                aria-pressed={persona === p.id}
              >
                <strong>{p.name}</strong>
                <span>{p.subtitle}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Job */}
        <section className="panel" aria-labelledby="jobTitle">
          <div className="panel-head">
            <h3 id="jobTitle"><span className="num">2</span>The role</h3>
            <span className="badge">Any public job</span>
          </div>

          <div className="tabs" role="tablist" aria-label="Job input">
            <button type="button" role="tab" aria-selected={jobTab === "url"} onClick={() => setJobTab("url")}>
              Job link
            </button>
            <button type="button" role="tab" aria-selected={jobTab === "paste"} onClick={() => setJobTab("paste")}>
              Paste
            </button>
            <button type="button" role="tab" aria-selected={jobTab === "shot"} onClick={() => setJobTab("shot")}>
              Screenshot
            </button>
          </div>

          {jobTab === "url" && (
            <div style={{ marginTop: 16 }}>
              <div className="field">
                <label htmlFor="jobUrl">Public posting URL</label>
                <div className="input-group">
                  <input
                    className="input"
                    id="jobUrl"
                    placeholder="https://…"
                    autoComplete="off"
                    value={jobUrl}
                    onChange={(e) => setJobUrl(e.target.value)}
                  />
                  <button className="btn btn-secondary" type="button" onClick={fetchJob}>Fetch</button>
                </div>
                <span className="hint">Works with most public job boards. Login-walled pages are rejected politely.</span>
              </div>
              <div className={`status-line${jobState.kind === "ok" ? " ok" : jobState.kind === "err" ? " err" : ""}`} style={{ marginTop: 10 }} aria-live="polite">
                {jobState.kind === "busy" && <span className="spinner" />}
                {jobState.text}
              </div>
            </div>
          )}

          {jobTab === "paste" && (
            <div style={{ marginTop: 16 }} className="field">
              <label htmlFor="jobText">Paste the description</label>
              <textarea className="textarea" id="jobText" placeholder="Paste the job title, requirements and responsibilities…" />
              <span className="hint">Extraction starts automatically once the text is substantial.</span>
            </div>
          )}

          {jobTab === "shot" && (
            <div style={{ marginTop: 16 }}>
              {shotName ? (
                <div className="file-chip">
                  <span className="fc-icon"><ImageIcon aria-hidden /></span>
                  <span className="fc-meta">
                    <span className="fc-name">{shotName}</span>
                    <span className="fc-sub">text read in your browser</span>
                  </span>
                  <button className="fc-x" type="button" aria-label="Remove image" onClick={() => setShotName(null)}>
                    <X aria-hidden />
                  </button>
                </div>
              ) : (
                <div
                  className="dropzone"
                  role="button"
                  tabIndex={0}
                  aria-label="Upload job screenshot"
                  onClick={() => shotInput.current?.click()}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") shotInput.current?.click();
                  }}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const f = e.dataTransfer.files?.[0];
                    if (f) setShotName(f.name);
                  }}
                >
                  <span className="dz-icon"><ImageIcon aria-hidden /></span>
                  <strong>Drop a screenshot</strong>
                  <span>PNG or JPG · text is read in your browser</span>
                  <span className="btn btn-secondary btn-sm" style={{ marginTop: 4 }}>Choose image</span>
                  <input
                    ref={shotInput}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setShotName(f.name);
                    }}
                  />
                </div>
              )}
            </div>
          )}

          <hr className="divider" />

          <div className="stack">
            <div className="field">
              <label htmlFor="hours">How much can you study per week?</label>
              <div className="row">
                <input
                  id="hours"
                  type="range"
                  min={2}
                  max={20}
                  step={1}
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  style={{ flex: 1, accentColor: "var(--primary)" }}
                />
                <span className="badge badge-primary">{hours} h / week</span>
              </div>
              <span className="hint">This sets the roadmap pace — not the score.</span>
            </div>
            <label className="toggle">
              <input type="checkbox" checked={nice} onChange={(e) => setNice(e.target.checked)} />
              <span className="track" />
              <span>Include nice-to-have skills in the roadmap</span>
            </label>
          </div>
        </section>
      </div>

      {/* Review */}
      <section className="panel" style={{ marginTop: "var(--s5)" }} aria-labelledby="reviewTitle">
        <div className="panel-head">
          <h3 id="reviewTitle"><span className="num">3</span>Review extracted skills</h3>
          <span className="badge badge-accent">Editable</span>
        </div>
        <p className="small muted">
          These are the skills SkillHive found in your profile. Remove anything untrue — honesty makes the score
          useful.
        </p>
        <div className="skill-review">
          {skills.length === 0 && <p className="tiny muted" style={{ padding: "6px 2px" }}>No skills yet — add one below or pick a demo profile.</p>}
          {skills.map((s) => (
            <div className="skill-row" key={s}>
              <span className="sk-name">{s}</span>
              <span className="sk-type">found</span>
              <button className="sk-x" type="button" aria-label={`Remove ${s}`} onClick={() => removeSkill(s)}>
                <X aria-hidden />
              </button>
            </div>
          ))}
        </div>
        <div className="input-group" style={{ marginTop: 12 }}>
          <input
            className="input"
            placeholder="Add a skill manually (e.g. Power BI)"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addSkill();
              }
            }}
            aria-label="Add a skill manually"
          />
          <button className="btn btn-secondary" type="button" onClick={addSkill}>Add</button>
        </div>

        <div className="analyze-bar">
          <div className="privacy-note">
            <ShieldCheck aria-hidden />
            Processed in memory · contact details redacted before any AI step
          </div>
          <div className="row">
            <button className="btn btn-ghost" type="button" onClick={() => toast("Nothing was uploaded — you can safely leave.")}>
              Cancel
            </button>
            <button className="btn btn-primary btn-lg" type="button" onClick={analyze}>
              Analyze my fit <ArrowRight aria-hidden />
            </button>
          </div>
        </div>
        <p className="tiny muted" style={{ marginTop: 10 }}>
          <Sparkles size={12} style={{ display: "inline", verticalAlign: "-2px" }} aria-hidden />{" "}
          {nice ? "Nice-to-have skills will be included in your roadmap." : "Only must-have skills will shape your roadmap."}
        </p>
      </section>
    </>
  );
}