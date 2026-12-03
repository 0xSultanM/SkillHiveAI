import type { Metadata } from "next";
import { StudyHive } from "@/components/study/study-hive";

export const metadata: Metadata = {
  title: "StudyHive — Track your roadmap",
  description: "Streaks, daily goals, progress and notes for your SkillHive learning roadmap.",
};

export default function StudyPage() {
  return (
    <main className="page" id="main">
      <div className="wrap">
        <StudyHive />
      </div>
    </main>
  );
}