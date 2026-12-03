import type { Metadata } from "next";
import { FitCapture } from "@/components/fit/fit-capture";

export const metadata: Metadata = {
  title: "FitHive — Check your job fit",
  description:
    "Upload a resume, add a job and see an explainable fit score with a free learning roadmap.",
};

export default function FitPage() {
  return (
    <main className="page" id="main">
      <div className="wrap">
        <FitCapture />
      </div>
    </main>
  );
}