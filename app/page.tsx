import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CalendarCheck,
  Check,
  Compass,
  Layers,
  MessageSquare,
  Route,
  ShieldCheck,
  Target,
  Upload,
} from "lucide-react";

export default function HomePage() {
  return (
    <main id="main">
      {/* Hero */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">AI career intelligence for Bangladesh · SDG 4.4</span>
            <h1>
              Know your <span className="hl">fit</span>. Close the gap. Get hired.
            </h1>
            <p className="lede">
              SkillHive turns your resume, GitHub and a real job post into an explainable <strong>fit score</strong>{" "}
              — then builds a free, phase-by-phase learning roadmap you can actually finish.
            </p>
            <div className="cta-row">
              <Link className="btn btn-primary btn-lg" href="/fit/">
                Check my fit — free <ArrowRight aria-hidden />
              </Link>
              <a className="btn btn-secondary btn-lg" href="#how">
                See how it works
              </a>
            </div>
            <div className="trust-row">
              <span><Check aria-hidden /> No account needed</span>
              <span><Check aria-hidden /> Resume parsed in memory</span>
              <span><Check aria-hidden /> Free forever</span>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="honeycomb">
              <div className="hub">
                <strong>72%</strong>
                <span>job fit</span>
              </div>
              <div className="float-card fc-a">
                <span className="fc-ic"><BarChart3 /></span>
                <span>Data Analyst<small>+18% after 6 weeks</small></span>
              </div>
              <div className="float-card fc-b">
                <span className="dot-ok" />
                <span>SQL window functions<small>quick win · 2 days</small></span>
              </div>
              <div className="float-card fc-c">
                <span className="fc-ic"><CalendarCheck /></span>
                <span>12-day streak<small>StudyHive</small></span>
              </div>
              <div className="float-card fc-d">
                <span className="fc-ic"><MessageSquare /></span>
                <span>PathHive<small>“Try data analytics”</small></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" id="how">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Four steps from degree to direction</h2>
            <p>
              No sign-up, no paywall, no guesswork. SkillHive scores what you can prove and plans only what you
              actually need.
            </p>
          </div>
          <div className="steps">
            <article className="step-card">
              <div className="step-ic"><Upload aria-hidden /></div>
              <h4>Feed the hive</h4>
              <p>Drop your resume, connect a public GitHub profile, and paste any job link, description or screenshot.</p>
            </article>
            <article className="step-card">
              <div className="step-ic"><Target aria-hidden /></div>
              <h4>Get your fit score</h4>
              <p>An explainable 0–100 score with skill-by-skill evidence: what you have, what&apos;s missing, and how far apart you are.</p>
            </article>
            <article className="step-card">
              <div className="step-ic"><Route aria-hidden /></div>
              <h4>Follow the roadmap</h4>
              <p>A prerequisite-ordered plan with free videos and articles for every gap — no paid-course upsells.</p>
            </article>
            <article className="step-card">
              <div className="step-ic"><CalendarCheck aria-hidden /></div>
              <h4>Keep the streak</h4>
              <p>StudyHive tracks watch/read minutes, daily goals and streaks — while PathHive plans your next career move.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="section section-sm" style={{ background: "var(--bg-soft)" }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">The toolkit</span>
            <h2>Six tools, one hive</h2>
            <p>Every module is built to answer one question: <em>what should I do next to become hireable?</em></p>
          </div>
          <div className="tools-grid">
            <article className="tool-card">
              <span className="hex-badge"><Compass aria-hidden /></span>
              <div>
                <h3>FitHive engine</h3>
                <p>Explainable fit scoring across must-have and nice-to-have skills, with resume ↔ GitHub cross-checks.</p>
              </div>
              <span className="tool-tag">Explainable AI</span>
            </article>
            <article className="tool-card">
              <span className="hex-badge"><Route aria-hidden /></span>
              <div>
                <h3>Learning roadmaps</h3>
                <p>Phases sorted by prerequisites, time-boxed to your weekly hours, with vetted free resources.</p>
              </div>
              <span className="tool-tag">Prerequisite-aware</span>
            </article>
            <article className="tool-card">
              <span className="hex-badge"><CalendarCheck aria-hidden /></span>
              <div>
                <h3>StudyHive tracker</h3>
                <p>Daily goals, streaks, heatmap and per-topic notes — your learning becomes visible progress.</p>
              </div>
              <span className="tool-tag">Streak engine</span>
            </article>
            <article className="tool-card">
              <span className="hex-badge"><MessageSquare aria-hidden /></span>
              <div>
                <h3>PathHive advisor</h3>
                <p>An AI career chat that turns “I&apos;m not sure what to do” into a ranked role shortlist and a plan.</p>
              </div>
              <span className="tool-tag">New in SkillHive</span>
            </article>
            <article className="tool-card">
              <span className="hex-badge"><Layers aria-hidden /></span>
              <div>
                <h3>Vetted resources</h3>
                <p>Courses, videos and articles checked for quality, paywalls and duplicates before they reach you.</p>
              </div>
              <span className="tool-tag">Curated, not scraped</span>
            </article>
            <article className="tool-card">
              <span className="hex-badge"><ShieldCheck aria-hidden /></span>
              <div>
                <h3>Privacy shield</h3>
                <p>No accounts, in-memory parsing, PII redaction before any AI call, history stored only in your browser.</p>
              </div>
              <span className="tool-tag">Privacy by design</span>
            </article>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section section-sm">
        <div className="wrap">
          <div className="stats-band">
            <div><strong>83</strong><span>skills in the taxonomy</span></div>
            <div><strong>4</strong><span>phases per roadmap</span></div>
            <div><strong>0 Tk</strong><span>cost to the student</span></div>
            <div><strong>4.4</strong><span>SDG target impact focus</span></div>
          </div>
        </div>
      </section>

      {/* Personas */}
      <section className="section section-sm">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Built for the hive</span>
            <h2>Three students, one system</h2>
            <p>The same engine adapts to where you are — final year, switching tracks, or job hunting without feedback.</p>
          </div>
          <div className="persona-grid">
            <article className="persona">
              <p className="quote">
                “I had six months left and no idea which jobs I could actually get. The fit score showed me three
                realistic roles — and the exact gaps for each.”
              </p>
              <div className="who">
                <span className="avatar">RH</span>
                <div><strong>Rafid, CSE final year</strong><span>Public university · Dhaka</span></div>
              </div>
            </article>
            <article className="persona">
              <p className="quote">
                “I studied English, taught myself design, but kept failing interviews. PathHive told me to target
                product roles, not pure UI — and built the bridge plan.”
              </p>
              <div className="who">
                <span className="avatar">NS</span>
                <div><strong>Nusrat, English graduate</strong><span>Career switcher · Chattogram</span></div>
              </div>
            </article>
            <article className="persona">
              <p className="quote">
                “The streak kept me honest. 20 minutes a day for eight weeks and I closed four of my five gaps before
                the interview.”
              </p>
              <div className="who">
                <span className="avatar">TK</span>
                <div><strong>Tanvir, EEE graduate</strong><span>Job seeker · Sylhet</span></div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>Questions, answered honestly</h2>
          </div>
          <div className="faq">
            <details open>
              <summary>What does the fit score actually mean?</summary>
              <div className="faq-body">
                It&apos;s a 0–100 estimate of how close your evidenced skills are to the role&apos;s requirements —
                built from must-have coverage, nice-to-have coverage, experience and education, with public GitHub
                evidence cross-checked. Every number is traceable to a skill on the result page.
              </div>
            </details>
            <details>
              <summary>Is my resume stored on your servers?</summary>
              <div className="faq-body">
                No. Resumes are parsed in memory for the length of the request and discarded. Contact details are
                redacted before any AI processing. Saved roadmaps and notes live in your browser&apos;s local storage —
                not in an account.
              </div>
            </details>
            <details>
              <summary>Do I need to create an account?</summary>
              <div className="faq-body">
                No account, no email, no password. Optional GitHub sign-in only raises the public API rate limit for
                deeper evidence — it never grants access to private repositories.
              </div>
            </details>
            <details>
              <summary>Is it really free?</summary>
              <div className="faq-body">
                Yes for students. The roadmap only recommends free and openly accessible resources. Long term,
                universities and employers pay for aggregate, anonymized skill-gap insights — never for your personal
                data.
              </div>
            </details>
            <details>
              <summary>How is PathHive different from a generic chatbot?</summary>
              <div className="faq-body">
                PathHive reasons over your actual skill evidence and the SkillHive taxonomy, then outputs structured
                decisions: ranked roles, the gap per role, and a roadmap you can start in one click. It isn&apos;t a
                prompt wrapper — it writes into the same planner and tracker as FitHive.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm">
        <div className="wrap">
          <div className="cta-band">
            <h2>Your next role is a plan away.</h2>
            <p>Run your first fit analysis in under a minute — no sign-up, no upload, no cost.</p>
            <div className="row">
              <Link className="btn btn-secondary btn-lg" href="/fit/">Start with my resume</Link>
              <Link className="btn btn-ghost btn-lg" style={{ color: "var(--primary-ink)" }} href="/path/">
                Ask PathHive instead <ArrowUpRight aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}