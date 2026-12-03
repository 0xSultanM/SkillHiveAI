"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BriefcaseBusiness,
  CircleHelp,
  Lightbulb,
  Send,
  Sparkles,
} from "lucide-react";
import { ROLE_MATCH, ROLE_SUGGESTIONS, type RoleSuggestion } from "@/lib/fixtures";

type Msg = {
  id: string;
  who: "bot" | "user";
  text: string;
  roles?: RoleSuggestion[];
};

const INITIAL: Msg = {
  id: "m0",
  who: "bot",
  text:
    "Hi — I'm PathHive. I can plan your next career move from your resume and public GitHub evidence.\n\nQuick status: your strongest signal is JavaScript / React; your fastest upgrade is SQL + data storytelling. Where are you today?",
};

const SCRIPTS: Record<"roles" | "switch" | "focus", { user: string; bot: string; roles?: RoleSuggestion[] }> = {
  roles: {
    user: "What roles fit me best right now?",
    bot: "Based on your profile (React, JS, SQL, Git) and this market, here are your strongest moves:",
    roles: ROLE_SUGGESTIONS,
  },
  switch: {
    user: "I want to switch into data science — I'm a CSE final-year student.",
    bot:
      "Good news: your programming base transfers. Your gaps are statistics, SQL depth and one BI tool.\n\nData Analyst → Data Scientist is a realistic 6–8 week bridge at 8 h/week. I can turn this into a phase-by-phase plan and track it in StudyHive.",
    roles: [
      {
        id: "bridge",
        title: "Data Analyst → Data Scientist",
        note: "6–8 week bridge · 8h/week · uses your SQL + Python base",
        fit: 72,
      },
    ],
  },
  focus: {
    user: "I have too many interests and I'm not sure what to focus on now.",
    bot:
      "Let's narrow it with two quick questions:\n1) Do you want to be building product UI, working with data, or shipping backend systems?\n2) How many hours can you study per week?\n\nMeanwhile: pick one track for 6 weeks. Your current portfolio already points to frontend — the fastest path to interviews.",
  },
};

let seq = 1;

export function PathChat() {
  const router = useRouter();
  const [messages, setMessages] = useState<Msg[]>([INITIAL]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  function pushBot(text: string, roles?: RoleSuggestion[]) {
    setTyping(true);
    const t = window.setTimeout(() => {
      setMessages((prev) => [...prev, { id: `m${seq++}`, who: "bot", text, roles }]);
      setTyping(false);
    }, 950);
    timers.current.push(t);
  }

  function run(key: keyof typeof SCRIPTS) {
    if (typing) return;
    const s = SCRIPTS[key];
    setMessages((prev) => [...prev, { id: `m${seq++}`, who: "user", text: s.user }]);
    pushBot(s.bot, s.roles);
  }

  function send() {
    const text = input.trim();
    if (!text || typing) return;
    setMessages((prev) => [...prev, { id: `m${seq++}`, who: "user", text }]);
    setInput("");
    pushBot("I can help with that. Pick one of the suggested tracks below — or tell me your target role and I'll map the gap.");
  }

  function restart() {
    timers.current.forEach((t) => window.clearTimeout(t));
    setMessages([INITIAL]);
    setTyping(false);
    setInput("");
  }

  return (
    <>
      <div className="page-head">
        <div className="row between">
          <div>
            <span className="eyebrow">PathHive</span>
            <h1 style={{ marginTop: 8 }}>Plan the move, not just the job.</h1>
            <p>
              PathHive reads the same skill evidence as FitHive — then helps you choose direction, compare roles, and
              turn the decision into a roadmap.
            </p>
          </div>
          <span className="pill-note"><Sparkles aria-hidden /> Uses your resume + public GitHub</span>
        </div>
      </div>

      <div className="path-grid">
        <section className="card chat-card" aria-label="Conversation with PathHive">
          <div className="chat-head">
            <span className="avatar">PH</span>
            <div><strong>PathHive advisor</strong><span>online · evidence-aware</span></div>
            <span className="badge badge-accent" style={{ marginLeft: "auto" }}>AI advisor</span>
          </div>

          <div className="chat-body" ref={bodyRef} aria-live="polite">
            {messages.map((m) => (
              <div className={`msg ${m.who}`} key={m.id}>
                <span className="msg-av">{m.who === "bot" ? "SH" : "You"}</span>
                <div className="bubble">
                  <span style={{ whiteSpace: "pre-line" }}>{m.text}</span>
                  {m.roles && (
                    <div className="role-cards">
                      {m.roles.map((r) => (
                        <div className="role-card" key={r.id}>
                          <span className="rc-ic"><BriefcaseBusiness aria-hidden /></span>
                          <span className="rc-main">
                            <strong>{r.title}</strong>
                            <span>{r.note}</span>
                          </span>
                          <b className="rc-fit">{r.fit}%</b>
                          <button
                            className="rc-act"
                            type="button"
                            onClick={() => router.push("/study/")}
                          >
                            Roadmap
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  {m.roles && <p className="tiny muted" style={{ marginTop: 10 }}>Want me to build the learning roadmap for any of these?</p>}
                </div>
              </div>
            ))}
            {typing && (
              <div className="msg bot">
                <span className="msg-av">SH</span>
                <div className="bubble typing"><i /><i /><i /></div>
              </div>
            )}
          </div>

          <div className="chat-quick">
            <button type="button" onClick={() => run("roles")}>What roles fit me now?</button>
            <button type="button" onClick={() => run("switch")}>I want to switch to data</button>
            <button type="button" onClick={() => run("focus")}>Help me choose a focus</button>
            <button type="button" onClick={restart} style={{ marginLeft: "auto" }}>Restart</button>
          </div>

          <div className="chat-input">
            <label className="sr-only" htmlFor="chatInput">Message PathHive</label>
            <input
              id="chatInput"
              placeholder="Ask about a role, a switch, or your next 6 months…"
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") send();
              }}
            />
            <button className="send" type="button" aria-label="Send message" onClick={send}>
              <Send aria-hidden />
            </button>
          </div>
        </section>

        <aside className="stack" style={{ gap: "var(--s4)" }}>
          <section className="card side-card">
            <div className="card-head">
              <div><h3>Your skill map</h3><p className="tiny muted">From resume + GitHub evidence</p></div>
              <span className="badge badge-primary">14 skills</span>
            </div>
            <div className="skillmap">
              {["JavaScript", "React", "Git", "SQL", "HTML/CSS", "Node.js", "REST APIs", "Figma", "TypeScript"].map((s) => (
                <span className="sk core" key={s}>{s}</span>
              ))}
              {["Statistics", "Pandas", "Power BI"].map((s) => (
                <span className="sk gap" key={s}>{s}</span>
              ))}
            </div>
            <hr className="divider" style={{ margin: "16px 0" }} />
            <p className="tiny muted" style={{ marginBottom: 10 }}>
              <strong style={{ color: "var(--ink-2)" }}>Possible roles</strong> — match % from current evidence
            </p>
            <div className="match-list">
              {ROLE_MATCH.map((r) => (
                <div className="match" key={r.name}>
                  <span className="m-name">{r.name}</span>
                  <span className="m-track"><i style={{ width: `${r.pct}%` }} /></span>
                  <b>{r.pct}%</b>
                </div>
              ))}
            </div>
          </section>

          <section className="card side-card">
            <div className="card-head"><div><h3>What PathHive can do</h3></div></div>
            <div className="stack" style={{ gap: 10 }}>
              <div className="qw"><span className="qw-n">1</span><div><strong>Compare 2–3 roles</strong><span>Same evidence, different role requirements.</span></div></div>
              <div className="qw"><span className="qw-n">2</span><div><strong>Plan a switch</strong><span>Bridge skills, time estimate, prerequisite order.</span></div></div>
              <div className="qw"><span className="qw-n">3</span><div><strong>Generate a roadmap</strong><span>One click → opens in StudyHive with streaks.</span></div></div>
            </div>
          </section>

          <div className="notice warn">
            <CircleHelp aria-hidden />
            <span>
              PathHive reasoning is <strong>structured over the skill taxonomy</strong> — ranked roles, gap per role,
              and a roadmap written into the same planner. Not a generic prompt wrapper.
            </span>
          </div>

          <p className="tiny muted" style={{ paddingLeft: 4 }}>
            <Lightbulb size={12} style={{ display: "inline", verticalAlign: "-2px" }} aria-hidden />{" "}
            Try a quick prompt, or type your own target role.
          </p>
        </aside>
      </div>
    </>
  );
}