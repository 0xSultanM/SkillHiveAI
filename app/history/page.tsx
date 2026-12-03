import type { Metadata } from "next";
import { HistoryClient } from "@/components/history/history-client";

export const metadata: Metadata = {
  title: "History — Saved roadmaps",
  description: "Your saved SkillHive analyses and roadmaps, stored only in this browser.",
};

export default function HistoryPage() {
  return (
    <main className="page" id="main">
      <div className="wrap">
        <HistoryClient />
      </div>
    </main>
  );
}