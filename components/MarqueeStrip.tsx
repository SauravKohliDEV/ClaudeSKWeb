"use client";

const words = [
  "Founder",
  "AI Builder",
  "Product Maker",
  "Problem Solver",
  "Startup Builder",
  "AI-First Thinker",
  "0→1 Expert",
  "Tech Visionary",
  "Entrepreneur",
  "Maker",
];

export default function MarqueeStrip() {
  const doubled = [...words, ...words];

  return (
    <div
      className="w-full overflow-hidden py-5 border-y"
      style={{ borderColor: "var(--border)", background: "var(--bg-secondary)" }}
    >
      <div className="flex whitespace-nowrap marquee-inner">
        {doubled.map((word, i) => (
          <span key={i} className="inline-flex items-center gap-5 px-5">
            <span
              className="text-xs font-medium tracking-widest uppercase"
              style={{ color: "var(--text-muted)" }}
            >
              {word}
            </span>
            <span style={{ color: "var(--brand)", fontSize: "6px" }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
