import type { Metadata } from "next";
import Link from "next/link";
import {
  Check,
  EyeOff,
  FileText,
  GitBranch,
  Lock,
  Monitor,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy — Your career data is yours",
  description:
    "SkillHive's privacy model: no accounts, in-memory parsing, PII redaction, public GitHub only, browser-only history, no ad tracking.",
};

const PILLARS = [
  { icon: Lock, title: "No account, no password", body: "You never hand over an email or create a profile. Optional GitHub sign-in only lifts the public API rate limit." },
  { icon: FileText, title: "In-memory documents", body: "Uploaded resumes are parsed for a single request. No file storage bucket, no background retention, no backups of personal documents." },
  { icon: ShieldCheck, title: "PII redaction before AI", body: "Phone numbers, emails and contact blocks are stripped before any text leaves the server for an LLM call." },
  { icon: GitBranch, title: "Public GitHub only", body: "GitHub evidence comes from public repositories. No private repo access, no org data, no tokens stored in the page." },
  { icon: Monitor, title: "Browser-only history", body: "Roadmaps, notes, streaks and goals live in localStorage. Clear your browser data and they vanish — you are in control." },
  { icon: EyeOff, title: "No ad tracking", body: "No ad networks, no fingerprinting, no selling data. Aggregate, anonymized insights require explicit university partnership agreements." },
];

const FLOW = [
  { n: "01", title: "You drop a file", body: "PDF, DOCX or TXT — read in the browser or streamed once to the parser." },
  { n: "02", title: "We extract skills", body: "Text is processed in memory; contact details are redacted before any AI step." },
  { n: "03", title: "We score the fit", body: "Only anonymized skill text reaches the LLM; the response returns the score and roadmap." },
  { n: "04", title: "Everything is discarded", body: "Nothing is written to a user database. Saved roadmaps live in localStorage." },
];

export default function PrivacyPage() {
  return (
    <main className="page" id="main">
      <div className="wrap">
        <section className="privacy-hero">
          <span className="eyebrow">Privacy & trust</span>
          <h1 style={{ marginTop: 10 }}>Your career data is yours. Full stop.</h1>
          <p>
            SkillHive was designed privacy-first because resumes contain the most sensitive data a student owns. No
            accounts, no server-side storage, no advertising profiles — ever.
          </p>
          <div className="row" style={{ marginTop: 22 }}>
            <span className="badge badge-success"><Check size={13} aria-hidden /> No account</span>
            <span className="badge badge-success"><Check size={13} aria-hidden /> No tracking pixels</span>
            <span className="badge badge-success"><Check size={13} aria-hidden /> In-memory parsing</span>
            <span className="badge badge-success"><Check size={13} aria-hidden /> Browser-only history</span>
          </div>
        </section>

        <section className="card card-lg" style={{ marginBottom: "var(--s6)" }}>
          <div className="card-head"><div><h3>What happens to your resume</h3><p>Four steps, one request — then gone.</p></div></div>
          <div className="flow">
            {FLOW.map((s) => (
              <div className="fl" key={s.n}>
                <span className="n">{s.n}</span>
                <strong>{s.title}</strong>
                <span>{s.body}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="privacy-grid" style={{ marginBottom: "var(--s6)" }}>
          {PILLARS.map((p) => (
            <article className="pv" key={p.title}>
              <span className="hex-badge"><p.icon aria-hidden /></span>
              <h4>{p.title}</h4>
              <p>{p.body}</p>
            </article>
          ))}
        </div>

        <section className="card card-lg" id="ai" style={{ marginBottom: "var(--s6)" }}>
          <div className="card-head"><div><h3>AI use, in plain language</h3><p>What AI does — and what it never decides.</p></div></div>
          <div className="grid g2">
            <div>
              <h4 style={{ fontSize: "var(--fs-sm)", marginBottom: 8 }}>What AI is used for</h4>
              <ul className="small muted" style={{ paddingLeft: 18, display: "grid", gap: 8 }}>
                <li>Structuring resume and job text into normalized skills (with a deterministic fallback).</li>
                <li>PathHive&apos;s career reasoning: comparing roles and drafting a plan over the skill taxonomy.</li>
                <li>Explaining gaps in natural language after the deterministic scorer has run.</li>
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: "var(--fs-sm)", marginBottom: 8 }}>What AI never does</h4>
              <ul className="small muted" style={{ paddingLeft: 18, display: "grid", gap: 8 }}>
                <li>Decide your score — scoring is deterministic and auditable.</li>
                <li>Receive your name, email or phone number.</li>
                <li>Store your documents or train models on your data.</li>
                <li>Invent resources — every link is vetted or shown as an honest search link.</li>
              </ul>
            </div>
          </div>
          <div className="notice" style={{ marginTop: 18 }}>
            <Sparkles aria-hidden />
            <span>All AI and third-party tool usage is also disclosed in the public repository README, as required by the competition rules.</span>
          </div>
        </section>

        <section className="section-sm" style={{ paddingTop: 0 }}>
          <div className="section-head"><span className="eyebrow">FAQ</span><h2>Privacy questions we get</h2></div>
          <div className="faq">
            <details open>
              <summary>Can SkillHive see my private GitHub repos?</summary>
              <div className="faq-body">No. We read public repository metadata and dependency manifests only. Sign-in requests no scopes beyond public profile access.</div>
            </details>
            <details>
              <summary>Where exactly is my data stored?</summary>
              <div className="faq-body">Your browser. Keys are prefixed <code>sh:</code> — history, roadmap progress, notes, goals and theme. Nothing personal is stored server-side.</div>
            </details>
            <details>
              <summary>Do you use my resume to train AI models?</summary>
              <div className="faq-body">Never. Document text is processed in memory with PII redacted, and is not retained for training or any secondary use.</div>
            </details>
            <details>
              <summary>What happens if I clear my browser data?</summary>
              <div className="faq-body">Saved roadmaps, notes and streaks are removed permanently. Export your roadmap JSON first if you want a backup.</div>
            </details>
          </div>
        </section>

        <div className="cta-band">
          <h2>Trust is a feature, not a footer link.</h2>
          <p>Questions about the model? Reach the team through the BUCC Aethermind channels — we answer directly.</p>
          <div className="row"><Link className="btn btn-secondary" href="/fit/">Try FitHive</Link></div>
        </div>
      </div>
    </main>
  );
}