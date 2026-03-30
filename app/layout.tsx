import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saurav Kohli — Founder & AI Visionary",
  description:
    "Saurav Kohli — Building the future. Founder, AI Visionary & Product Builder pushing the boundaries of what's possible.",
  keywords: ["Saurav Kohli", "Founder", "AI", "Tech Visionary", "Builder", "Startup"],
  authors: [{ name: "Saurav Kohli" }],
  openGraph: {
    title: "Saurav Kohli — Founder & AI Visionary",
    description: "Building the future. One product at a time.",
    url: "https://sauravkohli.com",
    siteName: "Saurav Kohli",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saurav Kohli — Founder & AI Visionary",
    description: "Building the future. One product at a time.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head />
      <body className="bg-[#020408] text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
