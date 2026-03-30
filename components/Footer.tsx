"use client";

export default function Footer() {
  return (
    <footer className="relative border-t border-[#00f5ff]/8 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 border border-[#00f5ff]/30 rotate-45 flex items-center justify-center">
            <span className="text-[#00f5ff] text-[8px] font-mono font-bold -rotate-45">SK</span>
          </div>
          <span className="font-mono text-xs text-slate-600 tracking-widest">
            SAURAV KOHLI © 2026
          </span>
        </div>

        <div className="font-mono text-xs text-slate-700 tracking-wide">
          Built with{" "}
          <span className="text-[#00f5ff]/50">Next.js</span>
          {" — "}
          <span className="text-slate-600">Designed to stand out.</span>
        </div>

        <a
          href="#"
          className="font-mono text-xs text-slate-700 hover:text-[#00f5ff] transition-colors tracking-widest uppercase"
        >
          Back to Top ↑
        </a>
      </div>
    </footer>
  );
}
