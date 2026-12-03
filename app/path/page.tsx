import type { Metadata } from "next";
import { PathChat } from "@/components/path/path-chat";

export const metadata: Metadata = {
  title: "PathHive — AI career advisor",
  description:
    "Chat with PathHive to compare roles, plan a career switch and generate a roadmap from your real skill evidence.",
};

export default function PathPage() {
  return (
    <main className="page" id="main">
      <div className="wrap">
        <PathChat />
      </div>
    </main>
  );
}