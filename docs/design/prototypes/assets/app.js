/* SkillHive prototype interactions — vanilla JS, no dependencies, no network calls.
   Everything persists in localStorage (sh:*), matching the production privacy model. */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const store = {
    get(k, f) { try { return JSON.parse(localStorage.getItem("sh:" + k)) ?? f; } catch { return f; } },
    set(k, v) { try { localStorage.setItem("sh:" + k, JSON.stringify(v)); } catch {} }
  };

  /* ── Theme ─────────────────────────────────────────────────────────── */
  const saved = store.get("theme");
  const prefers = matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = saved || (prefers ? "dark" : "light");
  $$("[data-theme-toggle]").forEach(btn => btn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    store.set("theme", next);
  }));

  /* ── Mobile nav ────────────────────────────────────────────────────── */
  const menuBtn = $("[data-menu-toggle]");
  const navLinks = $(".nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.addEventListener("click", e => { if (e.target.closest("a")) navLinks.classList.remove("open"); });
  }

  /* ── Toast ─────────────────────────────────────────────────────────── */
  let toastEl;
  function toast(msg, icon) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg><span></span>';
      document.body.appendChild(toastEl);
    }
    toastEl.querySelector("span").textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }
  window.SH = window.SH || {};
  window.SH.toast = toast;

  /* ── Tabs ──────────────────────────────────────────────────────────── */
  $$("[data-tabs]").forEach(group => {
    const buttons = $$("[data-tab]", group);
    const wrap = group.closest("[data-tab-root]") || document;
    buttons.forEach(btn => btn.addEventListener("click", () => {
      buttons.forEach(b => b.setAttribute("aria-selected", String(b === btn)));
      $$("[data-tabpanel]", wrap).forEach(p => { p.hidden = p.dataset.tabpanel !== btn.dataset.tab; });
    }));
  });

  /* ── Accordions: <details> needs no JS; filters do ─────────────────── */
  $$("[data-filter-group]").forEach(group => {
    group.addEventListener("click", e => {
      const btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      $$("button[data-filter]", group).forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      const scope = group.dataset.filterScope ? $(group.dataset.filterScope) : document;
      const val = btn.dataset.filter;
      $$("[data-difficulty]", scope).forEach(row => {
        row.hidden = val !== "all" && row.dataset.difficulty !== val;
      });
    });
  });

  /* ── Step completion ───────────────────────────────────────────────── */
  $$(".step-check").forEach(chk => chk.addEventListener("click", () => {
    const row = chk.closest(".step-row");
    row.classList.toggle("done");
    const done = $$(".step-row.done").length;
    const total = $$(".step-row").length;
    const lab = $("[data-done-label]");
    if (lab) lab.textContent = done + " of " + total + " done";
  }));

  $$("[data-hide-completed]").forEach(input => input.addEventListener("change", () => {
    $$(".step-row.done").forEach(r => r.hidden = input.checked);
  }));

  /* ── Drawer + modal helpers ────────────────────────────────────────── */
  let backdrop = $(".backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.className = "backdrop";
    document.body.appendChild(backdrop);
  }
  function openLayer(el) {
    if (!el) return;
    backdrop.classList.add("open");
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLayers() {
    backdrop.classList.remove("open");
    $$(".drawer.open, .modal.open").forEach(el => { el.classList.remove("open"); el.setAttribute("aria-hidden", "true"); });
    document.body.style.overflow = "";
  }
  backdrop.addEventListener("click", closeLayers);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLayers(); });
  $$("[data-close]").forEach(btn => btn.addEventListener("click", closeLayers));
  document.addEventListener("click", e => {
    const op = e.target.closest("[data-open]");
    if (!op) return;
    const target = $(op.dataset.open);
    if (target) { openLayer(target); }
  });

  /* ── Demo state bar (page-aware) ───────────────────────────────────── */
  $$(".demo-bar button[data-demo]").forEach(btn => btn.addEventListener("click", () => {
    $$(".demo-bar button[data-demo]", btn.closest(".demo-bar")).forEach(b => b.classList.toggle("on", b === btn));
    const fn = PAGE.demo && PAGE.demo[btn.dataset.demo];
    if (fn) fn();
  }));
  const PAGE = {
    demo: {
      theme() {}
    }
  };

  /* ══ Page: Home ══════════════════════════════════════════════════════ */
  if (document.body.dataset.page === "home") {
    /* count-up on stats when visible */
    const band = $(".stats-band");
    if (band && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          $$("[data-count]", en.target).forEach(el => {
            const end = parseInt(el.dataset.count, 10);
            const suf = el.dataset.suffix || "";
            let n = 0;
            const step = Math.max(1, Math.round(end / 28));
            const t = setInterval(() => {
              n = Math.min(end, n + step);
              el.textContent = n + suf;
              if (n >= end) clearInterval(t);
            }, 34);
          });
          io.disconnect();
        });
      }, { threshold: 0.4 });
      io.observe(band);
    }
  }

  /* ══ Page: FitHive capture ══════════════════════════════════════════ */
  if (document.body.dataset.page === "fit-input") {
    /* file dropzone mock */
    $$(".dropzone[data-file]").forEach(dz => {
      const input = dz.querySelector("input[type=file]");
      const host = dz.closest("[data-drop-host]");
      const status = host.querySelector("[data-file-status]");
      const chipHost = host.querySelector("[data-file-chip]");
      const show = (name, size) => {
        if (chipHost) {
          chipHost.innerHTML = '<div class="file-chip"><span class="fc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg></span><span class="fc-meta"><span class="fc-name"></span><span class="fc-sub"></span></span><button class="fc-x" type="button" aria-label="Remove file">×</button></div>';
          chipHost.querySelector(".fc-name").textContent = name;
          chipHost.querySelector(".fc-sub").textContent = size + " · parsed in memory";
          chipHost.querySelector(".fc-x").addEventListener("click", () => {
            chipHost.innerHTML = "";
            if (status) status.textContent = "";
          });
        }
        if (status) {
          status.className = "status-line ok";
          status.innerHTML = '<span class="spinner" style="border-top-color:var(--success);animation:none"></span> Preview skills extracted — nothing uploaded.';
        }
      };
      dz.addEventListener("click", () => input && input.click());
      dz.addEventListener("dragover", e => { e.preventDefault(); dz.classList.add("dragover"); });
      dz.addEventListener("dragleave", () => dz.classList.remove("dragover"));
      dz.addEventListener("drop", e => {
        e.preventDefault(); dz.classList.remove("dragover");
        const f = e.dataTransfer.files[0];
        if (f) show(f.name, (f.size / 1024).toFixed(0) + " KB");
      });
      if (input) input.addEventListener("change", () => {
        const f = input.files[0];
        if (f) show(f.name, (f.size / 1024).toFixed(0) + " KB");
      });
    });

    /* demo personas */
    const personas = {
      swe: ["JavaScript", "React", "Node.js", "SQL", "Git", "REST APIs", "TypeScript"],
      data: ["Python", "Pandas", "SQL", "Excel", "Statistics", "Power BI"],
      fresh: ["HTML", "CSS", "JavaScript", "Figma", "Communication"]
    };
    $$("[data-persona]").forEach(btn => btn.addEventListener("click", () => {
      $$("[data-persona]").forEach(b => b.classList.toggle("sel", b === btn));
      const list = personas[btn.dataset.persona] || [];
      const host = $("[data-skill-list]");
      if (!host) return;
      host.innerHTML = list.map(s =>
        `<div class="skill-row"><span class="sk-name">${s}</span><span class="sk-type">found</span><button class="sk-x" type="button" aria-label="Remove ${s}">×</button></div>`
      ).join("");
      $$(".sk-x", host).forEach(x => x.addEventListener("click", () => x.closest(".skill-row").remove()));
    }));

    /* job URL fetch mock */
    const fetchBtn = $("[data-fetch-job]");
    if (fetchBtn) fetchBtn.addEventListener("click", () => {
      const u = $("#jobUrl");
      const st = $("[data-job-status]");
      if (!u || !u.value.trim()) { if (st) { st.className = "status-line err"; st.textContent = "Paste a job link first."; } return; }
      if (st) { st.className = "status-line"; st.innerHTML = '<span class="spinner"></span> Reading the public posting…'; }
      setTimeout(() => {
        if (st) { st.className = "status-line ok"; st.textContent = "Job details found: Senior Data Analyst · Fintech · Dhaka."; }
        toast("4 required skills extracted from the posting.");
      }, 1200);
    });

    /* analyze CTA */
    const go = $("[data-go-result]");
    if (go) go.addEventListener("click", e => {
      e.preventDefault();
      window.location.href = "../fit/02-result.html";
    });
  }

  /* ══ Page: FitHive result ═══════════════════════════════════════════ */
  if (document.body.dataset.page === "fit-result") {
    PAGE.demo = {
      loading() { $("[data-result]")?.classList.add("is-loading"); $("[data-loading]")?.removeAttribute("hidden"); $("[data-result]")?.setAttribute("hidden", ""); },
      result() { $("[data-loading]")?.setAttribute("hidden", ""); $("[data-result]")?.removeAttribute("hidden"); $("[data-result]")?.classList.remove("is-loading"); },
      empty() { $("[data-loading]")?.setAttribute("hidden", ""); $("[data-result]")?.setAttribute("hidden", ""); $("[data-empty]")?.removeAttribute("hidden"); }
    };
    $("[data-print]")?.addEventListener("click", () => window.print());
    $("[data-export]")?.addEventListener("click", () => {
      const data = {
        id: "rm_8f31c2", role: "Senior Data Analyst", company: "Fintech · Dhaka",
        score: 72, phases: [
          { n: 1, weeks: "1–2", topics: ["Advanced SQL", "Window functions"] },
          { n: 2, weeks: "3–4", topics: ["Pandas deep dive", "Data cleaning"] },
          { n: 3, weeks: "5–6", topics: ["Dashboarding", "Power BI"] },
          { n: 4, weeks: "7–8", topics: ["Case study", "Interview prep"] }
        ]
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "skillhive-roadmap.json";
      a.click(); URL.revokeObjectURL(a.href);
      toast("Roadmap JSON exported.");
    });
    $("[data-save]")?.addEventListener("click", () => {
      const h = store.get("history", []);
      if (!h.length) store.set("history", [{ id: "rm_8f31c2", role: "Senior Data Analyst", company: "Fintech · Dhaka", score: 72, progress: 12, date: "2026-12-04" }]);
      toast("Saved to History — this browser only.");
    });
  }

  /* ══ Page: StudyHive ════════════════════════════════════════════════ */
  if (document.body.dataset.page === "study") {
    /* heatmap: 52 weeks × 7, deterministic pseudo-random levels */
    const heat = $("[data-heatmap]");
    if (heat) {
      let html = "";
      for (let w = 0; w < 52; w++) {
        html += '<div class="hcol">';
        for (let d = 0; d < 7; d++) {
          const v = Math.sin((w + 2) * 0.7 + d * 1.3) * 0.5 + 0.5;
          const lvl = v > .78 ? 4 : v > .56 ? 3 : v > .34 ? 2 : v > .18 ? 1 : 0;
          const n = lvl ? Math.round(lvl * 2 + (w % 3)) : 0;
          html += `<span class="cell l${lvl}" title="${n ? n * 10 + ' min studied' : 'No study'}"></span>`;
        }
        html += "</div>";
      }
      heat.innerHTML = html;
    }
    /* goal modal maths */
    const goal = store.get("goals", { video: 10, read: 5 });
    const vm = $("#goalVideo"), rm = $("#goalRead");
    if (vm) vm.value = goal.video;
    if (rm) rm.value = goal.read;
    $("[data-save-goal]")?.addEventListener("click", () => {
      const g = { video: +$("#goalVideo").value || 10, read: +$("#goalRead").value || 5 };
      store.set("goals", g);
      $("[data-goal-video]")?.replaceChildren(document.createTextNode(g.video + " min"));
      $("[data-goal-read]")?.replaceChildren(document.createTextNode(g.read + " min"));
      closeLayers();
      toast("Daily goal updated.");
    });
    $("[data-reset-goal]")?.addEventListener("click", () => {
      if ($("#goalVideo")) $("#goalVideo").value = 10;
      if ($("#goalRead")) $("#goalRead").value = 5;
      toast("Reset to 10 min watch / 5 min read.");
    });
    /* notes */
    const seedNotes = [
      { topic: "Window functions", text: "ROW_NUMBER vs RANK — RANK leaves gaps on ties. Remember OVER (PARTITION BY … ORDER BY …)." },
      { topic: "Pandas merge", text: "Always check row counts before/after a merge — silent duplication is the classic mistake." }
    ];
    const notes = store.get("notes", seedNotes);
    const renderNotes = () => {
      const markup = notes.length ? notes.map(n =>
        `<div class="note-item"><strong>${n.topic}</strong><p>${n.text}</p></div>`).join("")
        : '<p class="tiny muted">No notes yet — open a topic and jot down the key idea.</p>';
      $$("[data-note-list]").forEach(host => { host.innerHTML = markup; });
      const count = $("[data-note-count]");
      if (count) count.textContent = String(notes.length);
    };
    renderNotes();
    $("[data-save-note]")?.addEventListener("click", () => {
      const ta = $("#noteText");
      const topic = $("#noteTopic");
      if (!ta || !ta.value.trim()) return;
      notes.unshift({ topic: topic?.value || "Untitled topic", text: ta.value.trim() });
      store.set("notes", notes.slice(0, 20));
      renderNotes();
      ta.value = "";
      toast("Note saved (browser only).");
    });
    /* switch roadmap */
    const sel = $("[data-roadmap-select]");
    if (sel) sel.addEventListener("change", () => {
      const lab = $("[data-current-roadmap]");
      if (lab) lab.textContent = sel.value;
      toast("Switched to “" + sel.value + "”.");
    });
    $("[data-export-progress]")?.addEventListener("click", () => toast("Progress snapshot exported with streaks."));

    /* prototype states */
    const showEmpty = (on) => {
      $("[data-study-empty]")?.toggleAttribute("hidden", !on);
      $(".stat-row")?.toggleAttribute("hidden", on);
      $(".result-grid")?.toggleAttribute("hidden", on);
      $(".fab")?.toggleAttribute("hidden", on);
    };
    PAGE.demo = { active() { showEmpty(false); }, empty() { showEmpty(true); } };
  }

  /* ══ Page: PathHive ═════════════════════════════════════════════════ */
  if (document.body.dataset.page === "path") {
    const body = $("[data-chat-body]");
    const input = $("#chatInput");
    const sendBtn = $("[data-chat-send]");
    const quick = $$("[data-quick]");
    const scripts = {
      roles: {
        user: "Which role fits me best right now?",
        bot: `Based on your profile (React, JS, SQL, Git) and this market, here are your strongest moves:
          <div class="role-cards">
            <div class="role-card"><span class="rc-ic">▦</span><span class="rc-main"><strong>Frontend Engineer</strong><span>1–1.5 yrs experience needed · 240 openings this month</span></span><b class="rc-fit">81%</b><button class="rc-act" data-make-roadmap>Roadmap</button></div>
            <div class="role-card"><span class="rc-ic">◫</span><span class="rc-main"><strong>Data Analyst</strong><span>SQL + Python gap is closable in 6 weeks</span></span><b class="rc-fit">68%</b><button class="rc-act" data-make-roadmap>Roadmap</button></div>
            <div class="role-card"><span class="rc-ic">⬡</span><span class="rc-main"><strong>Product Engineer</strong><span>Strong fit for startup teams · portfolio matters</span></span><b class="rc-fit">63%</b><button class="rc-act" data-make-roadmap>Roadmap</button></div>
          </div><p class="tiny muted" style="margin-top:10px">Want me to build the learning roadmap for any of these?</p>`
      },
      switch: {
        user: "I want to switch into data science — I'm a CSE final-year student.",
        bot: `Good news: your programming base transfers. Your gaps are <strong>statistics, SQL depth and one BI tool</strong>.
          <div class="role-cards"><div class="role-card"><span class="rc-ic">◫</span><span class="rc-main"><strong>Data Analyst → Data Scientist</strong><span>6–8 week bridge · 8h/week</span></span><b class="rc-fit">72%</b><button class="rc-act" data-make-roadmap>Build roadmap</button></div></div>
          <p class="tiny muted" style="margin-top:10px">I can turn this into a phase-by-phase plan and track it in StudyHive.</p>`
      },
      focus: {
        user: "I have too many interests and I'm not sure what to focus on now.",
        bot: `Let's narrow it with two quick questions: <br>1) Do you want to be <em>building product UI</em>, <em>working with data</em>, or <em>shipping backend systems</em>?<br>2) How many hours can you study per week?<br><br>Meanwhile: pick <strong>one</strong> track for 6 weeks. Your current portfolio already points to <strong>frontend</strong> — fastest path to interviews.`
      }
    };
    function addMsg(html, who) {
      const wrap = document.createElement("div");
      wrap.className = "msg " + who;
      wrap.innerHTML = `<span class="msg-av">${who === "bot" ? "SH" : "You"}</span><div class="bubble">${html}</div>`;
      body.appendChild(wrap);
      body.scrollTop = body.scrollHeight;
      $$("[data-make-roadmap]", wrap).forEach(b => b.addEventListener("click", () => {
        toast("Roadmap generated — opening StudyHive…");
        setTimeout(() => window.location.href = "../study/01-study.html", 700);
      }));
    }
    function typing() {
      const el = document.createElement("div");
      el.className = "msg bot";
      el.innerHTML = '<span class="msg-av">SH</span><div class="bubble typing"><i></i><i></i><i></i></div>';
      body.appendChild(el);
      body.scrollTop = body.scrollHeight;
      return el;
    }
    function run(key) {
      const s = scripts[key];
      if (!s) return;
      addMsg(s.user, "user");
      const t = typing();
      setTimeout(() => { t.remove(); addMsg(s.bot, "bot"); }, 900);
    }
    quick.forEach(btn => btn.addEventListener("click", () => run(btn.dataset.quick)));
    sendBtn?.addEventListener("click", () => {
      const v = input?.value.trim();
      if (!v) return;
      addMsg(v, "user");
      if (input) input.value = "";
      const t = typing();
      setTimeout(() => {
        t.remove();
        addMsg("I can help with that. Pick one of the suggested tracks below — or tell me your target role and I'll map the gap.", "bot");
      }, 900);
    });
    input?.addEventListener("keydown", e => { if (e.key === "Enter") sendBtn?.click(); });
    /* demo: replay start */
    PAGE.demo = { reset() { body.innerHTML = ""; addMsg("Hi — I'm PathHive. I can plan your next career move using your resume and public GitHub evidence. Where are you today?", "bot"); } };
  }

  /* ══ Page: History ══════════════════════════════════════════════════ */
  if (document.body.dataset.page === "history") {
    const saved = $("[data-hist-saved]");
    const empty = $("[data-hist-empty]");
    PAGE.demo = {
      saved() { saved?.removeAttribute("hidden"); empty?.setAttribute("hidden", ""); },
      empty() { empty?.removeAttribute("hidden"); saved?.setAttribute("hidden", ""); }
    };
    $$("[data-del]").forEach(b => b.addEventListener("click", () => {
      const card = b.closest(".hist-card");
      card.style.opacity = ".35";
      card.style.pointerEvents = "none";
      toast("Roadmap removed (demo).");
    }));
  }

  /* ── Keyboard shortcut: "d" cycles demo states on prototype pages ──── */
  document.addEventListener("keydown", e => {
    if (e.target.matches("input,textarea,select") || e.metaKey || e.ctrlKey) return;
    if (e.key !== "d") return;
    const bar = $(".demo-bar");
    if (!bar) return;
    const btns = $$("button[data-demo]", bar);
    if (!btns.length) return;
    const i = btns.findIndex(b => b.classList.contains("on"));
    btns[(i + 1) % btns.length].click();
  });
})();