export type Difficulty = "easy" | "medium" | "hard";

export interface Step {
  id: string;
  title: string;
  detail: string;
  difficulty: Difficulty;
  kind: "Video" | "Article" | "Project" | "Practice";
}

export interface Phase {
  n: number;
  title: string;
  schedule: string;
  steps: Step[];
}

export interface SkillBar {
  name: string;
  type: "must" | "nice";
  you: number;
  required: number;
}

export interface Persona {
  id: "rafid" | "nusrat" | "tanvir";
  name: string;
  subtitle: string;
  skills: string[];
}

export interface RoleSuggestion {
  id: string;
  title: string;
  note: string;
  fit: number;
}

export const ROADMAP: Phase[] = [
  {
    n: 1,
    title: "SQL foundations → advanced",
    schedule: "Weeks 1–2 · 16 h · prerequisite for everything else",
    steps: [
      { id: "sql-1", title: "SQL from zero: SELECT, JOIN, GROUP BY", detail: "Video · 42 min · free", difficulty: "easy", kind: "Video" },
      { id: "sql-2", title: "Window functions & CTEs in practice", detail: "Article · 25 min read · free", difficulty: "medium", kind: "Article" },
      { id: "sql-3", title: "Build: sales analysis in pure SQL", detail: "Project · 90 min · GitHub submission", difficulty: "medium", kind: "Project" },
    ],
  },
  {
    n: 2,
    title: "Python for data work",
    schedule: "Weeks 3–4 · 16 h · builds on phase 1",
    steps: [
      { id: "py-1", title: "Pandas fundamentals: load, filter, group", detail: "Video series · 55 min", difficulty: "easy", kind: "Video" },
      { id: "py-2", title: "Cleaning a messy real dataset", detail: "Tutorial + notebook · 70 min read", difficulty: "medium", kind: "Article" },
      { id: "py-3", title: "Statistics refresher for analysts", detail: "Course · 3 h · free audit", difficulty: "hard", kind: "Video" },
    ],
  },
  {
    n: 3,
    title: "Visualise & tell the story",
    schedule: "Weeks 5–6 · 16 h",
    steps: [
      { id: "bi-1", title: "Power BI in one afternoon", detail: "Video · 60 min", difficulty: "easy", kind: "Video" },
      { id: "bi-2", title: "Dashboard storytelling: 5 layouts that work", detail: "Article · 18 min read", difficulty: "medium", kind: "Article" },
    ],
  },
  {
    n: 4,
    title: "Interview evidence",
    schedule: "Weeks 7–8 · 12 h",
    steps: [
      { id: "iv-1", title: "End-to-end case study: raw data → boardroom slide", detail: "Project · 4 h · portfolio piece", difficulty: "hard", kind: "Project" },
      { id: "iv-2", title: "Analyst interview question bank (BD market)", detail: "Practice set · 20 questions", difficulty: "medium", kind: "Practice" },
    ],
  },
];

export const DEFAULT_DONE = ["sql-1", "sql-2", "py-1", "bi-1"] as const;

export const SKILL_BARS: SkillBar[] = [
  { name: "SQL", type: "must", you: 78, required: 82 },
  { name: "Python · Pandas", type: "must", you: 46, required: 75 },
  { name: "Data visualisation", type: "must", you: 52, required: 70 },
  { name: "Statistics", type: "must", you: 58, required: 72 },
  { name: "Excel / Sheets", type: "nice", you: 88, required: 60 },
  { name: "Git", type: "nice", you: 74, required: 55 },
  { name: "Power BI", type: "nice", you: 18, required: 60 },
];

export const QUICK_WINS = [
  { title: "Advanced SQL: window functions", note: "2 focused sessions · lifts the must-have score by ~6 points" },
  { title: "One Power BI dashboard, published", note: "Weekend project · gives the missing visualisation evidence" },
  { title: "Pandas cleaning notebook on GitHub", note: "Reusable repo · proves the Python gap is closed" },
];

export const PERSONAS: Persona[] = [
  {
    id: "rafid",
    name: "Rafid · CSE '26",
    subtitle: "Web dev → data",
    skills: ["JavaScript", "React", "Node.js", "SQL", "Git", "REST APIs", "TypeScript"],
  },
  {
    id: "nusrat",
    name: "Nusrat · Analyst",
    subtitle: "Excel → BI",
    skills: ["Python", "Pandas", "SQL", "Excel", "Statistics", "Power BI"],
  },
  {
    id: "tanvir",
    name: "Tanvir · Fresh grad",
    subtitle: "EEE · career switch",
    skills: ["HTML", "CSS", "JavaScript", "Figma", "Communication"],
  },
];

export const ROLE_SUGGESTIONS: RoleSuggestion[] = [
  { id: "frontend", title: "Frontend Engineer", note: "1–1.5 yrs experience needed · 240 openings this month", fit: 81 },
  { id: "data", title: "Data Analyst", note: "SQL + Python gap is closable in 6 weeks", fit: 68 },
  { id: "product", title: "Product Engineer", note: "Strong fit for startup teams · portfolio matters", fit: 63 },
];

export const ROLE_MATCH: { name: string; pct: number }[] = [
  { name: "Frontend Engineer", pct: 81 },
  { name: "Product Engineer", pct: 74 },
  { name: "Data Analyst", pct: 68 },
  { name: "ML Engineer", pct: 41 },
];

export const DEFAULT_NOTES = [
  {
    topic: "Window functions",
    text: "ROW_NUMBER vs RANK — RANK leaves gaps on ties. Remember OVER (PARTITION BY … ORDER BY …).",
  },
  {
    topic: "Pandas merge",
    text: "Always check row counts before/after a merge — silent duplication is the classic mistake.",
  },
];

export interface SavedRoadmap {
  id: string;
  role: string;
  company: string;
  score: number;
  progress: number;
  date: string;
  source?: string;
}

export const DEFAULT_HISTORY: SavedRoadmap[] = [
  {
    id: "rm_8f31c2",
    role: "Senior Data Analyst",
    company: "Fintech company · Dhaka",
    score: 72,
    progress: 38,
    date: "Saved 2 days ago",
  },
  {
    id: "rm_2a91d4",
    role: "Frontend Engineer",
    company: "Product startup · Remote",
    score: 81,
    progress: 64,
    date: "Saved 5 days ago",
  },
  {
    id: "rm_77c0e1",
    role: "Data Science bridge",
    company: "PathHive plan · 8 weeks",
    score: 45,
    progress: 12,
    date: "Saved 1 week ago",
    source: "From PathHive",
  },
];

export const ROADMAPS = [
  "Senior Data Analyst — Fintech, Dhaka",
  "Frontend Engineer — Product startup, Dhaka",
  "Data Science track — PathHive plan",
];

export const TOTAL_STEPS = ROADMAP.reduce((n, p) => n + p.steps.length, 0);