import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saurav Kohli — Founder & AI Builder",
  description: "Saurav Kohli — Founder, AI Builder and product maker. Building what comes next.",
  keywords: ["Saurav Kohli", "Founder", "AI", "Builder", "Startup", "Product"],
  authors: [{ name: "Saurav Kohli" }],
  openGraph: {
    title: "Saurav Kohli — Founder & AI Builder",
    description: "Building what comes next.",
    url: "https://sauravkohli.com",
    siteName: "Saurav Kohli",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saurav Kohli — Founder & AI Builder",
    description: "Building what comes next.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var saved = localStorage.getItem('theme') || 'light';
                document.documentElement.setAttribute('data-theme', saved);
              })();
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
