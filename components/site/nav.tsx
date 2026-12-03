"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";

const LINKS = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/fit/", label: "FitHive", match: (p: string) => p.startsWith("/fit") },
  { href: "/study/", label: "StudyHive", match: (p: string) => p.startsWith("/study") },
  { href: "/path/", label: "PathHive", match: (p: string) => p.startsWith("/path") },
  { href: "/history/", label: "History", match: (p: string) => p.startsWith("/history") },
  { href: "/privacy/", label: "Privacy", match: (p: string) => p.startsWith("/privacy") },
];

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("sh:theme", JSON.stringify(next));
  } catch {
    /* noop */
  }
}

export function SiteNav() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link className="brand" href="/" aria-label="SkillHive home">
          <span className="brand-mark">SH</span>
          Skill<em>Hive</em>
        </Link>

        <nav className={`nav-links${open ? " open" : ""}`} aria-label="Main">
          {LINKS.map((l) => {
            const active = l.match(pathname);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode" title="Toggle theme" type="button">
            <Sun className="icon-sun" aria-hidden />
            <Moon className="icon-moon" aria-hidden />
          </button>
          <Link className="btn btn-primary" href="/fit/">
            Check my fit
          </Link>
          <button
            className="menu-btn"
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Menu aria-hidden />
          </button>
        </div>
      </div>
    </header>
  );
}