import type { Metadata } from "next";
import { FitResult } from "@/components/fit/fit-result";

export const metadata: Metadata = {
  title: "Fit result — Senior Data Analyst",
  description: "Explainable fit score, evidence, quick wins and a free learning roadmap.",
  robots: { index: false },
};

export default function FitResultPage() {
  return (
    <main className="page" id="main">
      <div className="wrap">
        <FitResult />
      </div>
    </main>
  );
}