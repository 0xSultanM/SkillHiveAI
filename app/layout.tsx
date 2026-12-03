import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { ToastHost } from "@/components/ui/toast-host";

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://skillhive-ai.vercel.app"),
  title: {
    default: "SkillHive — Know your fit. Close the gap. Get hired.",
    template: "%s · SkillHive",
  },
  description:
    "SkillHive turns your resume, GitHub and a job post into an explainable fit score and a free, streak-tracked learning roadmap. Built for Bangladesh's graduates.",
  applicationName: "SkillHive",
  authors: [{ name: "SkillHive" }],
  keywords: ["SkillHive", "job fit", "learning roadmap", "Bangladesh", "SDG 4.4", "career"],
  category: "education",
  openGraph: {
    type: "website",
    siteName: "SkillHive",
    title: "SkillHive — Know your fit. Close the gap. Get hired.",
    description:
      "Explainable job-fit score, free learning roadmap, streaks and career planning for Bangladesh's graduates.",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "SkillHive — Know your fit. Close the gap. Get hired. Aethermind 2026.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SkillHive — Know your fit. Close the gap. Get hired.",
    description: "Explainable job-fit score + free learning roadmap · SDG 4.4 · Aethermind 2026",
    images: ["/og.png"],
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem('sh:theme');t=t?JSON.parse(t):null;var d=window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=t||(d?'dark':'light')}catch(e){document.documentElement.dataset.theme='light'}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sora.variable} ${inter.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body data-page="app" className="antialiased">
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteNav />
        {children}
        <SiteFooter />
        <ToastHost />
      </body>
    </html>
  );
}