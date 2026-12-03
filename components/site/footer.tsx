import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link className="brand" href="/">
              <span className="brand-mark">SH</span>
              Skill<em>Hive</em>
            </Link>
            <p className="muted" style={{ maxWidth: "34ch" }}>
              AI-powered career fit and free learning roadmaps for Bangladesh&apos;s graduates. SDG 4.4 · Quality
              education for employability.
            </p>
            <p className="tiny muted" style={{ marginTop: 12 }}>
              Round 1 static frontend · Aethermind 2026
            </p>
          </div>
          <div>
            <h4>Product</h4>
            <ul>
              <li><Link href="/fit/">FitHive</Link></li>
              <li><Link href="/study/">StudyHive</Link></li>
              <li><Link href="/path/">PathHive</Link></li>
              <li><Link href="/history/">History</Link></li>
            </ul>
          </div>
          <div>
            <h4>Trust</h4>
            <ul>
              <li><Link href="/privacy/">Privacy model</Link></li>
              <li><Link href="/privacy/#ai">AI use disclosure</Link></li>
              <li><Link href="/#faq">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h4>Team</h4>
            <ul>
              <li>SkillHive · 3 members</li>
              <li>BUCC Aethermind 2026</li>
              <li>
                <a href="https://github.com/0xSultanM/SkillHiveAI" target="_blank" rel="noopener noreferrer">
                  Source repository
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 SkillHive. Built for Aethermind 2026 · BRAC University.</span>
          <span>AI-assisted build · Qwen 3.8 Flash (planning) + DeepSeek V4.1 Flash (code) · full disclosure in README.</span>
        </div>
      </div>
    </footer>
  );
}