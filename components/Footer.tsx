"use client";

export default function Footer() {
  return (
    <footer className="py-8">
      <div className="max-w-5xl mx-auto px-6">
        <div className="divider mb-8" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
            Saurav Kohli
          </span>
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>
            © 2026 — Building the future.
          </span>
          <a
            href="#"
            className="text-xs transition-colors hover:opacity-70"
            style={{ color: "var(--text-muted)" }}
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
