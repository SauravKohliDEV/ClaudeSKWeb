"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stackCategories = [
  {
    category: "AI & ML",
    icon: "⬡",
    color: "#00f5ff",
    items: ["OpenAI / GPT-4", "Anthropic Claude", "LangChain", "Hugging Face", "Python", "PyTorch"],
  },
  {
    category: "Frontend",
    icon: "◈",
    color: "#0066ff",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"],
  },
  {
    category: "Backend & Cloud",
    icon: "⬟",
    color: "#7c3aed",
    items: ["Node.js", "FastAPI", "PostgreSQL", "Supabase", "Vercel", "AWS"],
  },
  {
    category: "Product & Build",
    icon: "◇",
    color: "#00ff88",
    items: ["Figma", "Linear", "Notion", "GitHub", "Docker", "CI/CD"],
  },
];

const mindset = [
  { label: "Ship Fast", value: 95 },
  { label: "Build for Impact", value: 90 },
  { label: "AI-First Thinking", value: 98 },
  { label: "Product Sense", value: 88 },
  { label: "Founder Mindset", value: 97 },
];

export default function StackSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stack" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background glow */}
      <div className="absolute right-0 top-1/2 w-96 h-96 bg-[#7c3aed]/4 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs tracking-[0.3em] text-[#00f5ff] uppercase">
              03 / Stack
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-[#00f5ff]/30 to-transparent" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-100">
            Tools of a{" "}
            <span className="shimmer-text">modern builder</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stack Grid */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {stackCategories.map((cat, i) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-card p-6 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl" style={{ color: cat.color }}>
                    {cat.icon}
                  </span>
                  <h3 className="font-semibold text-slate-200 tracking-wide">
                    {cat.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs text-slate-500 font-mono hover:text-slate-300 transition-colors duration-200 cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div
                  className="mt-4 h-px w-0 group-hover:w-full transition-all duration-500"
                  style={{ backgroundColor: cat.color, opacity: 0.3 }}
                />
              </motion.div>
            ))}
          </div>

          {/* Mindset bars */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass-card p-6"
          >
            <h3 className="font-semibold text-slate-200 mb-6 tracking-wide flex items-center gap-2">
              <span className="text-[#00f5ff]">◈</span> Mindset
            </h3>
            <div className="space-y-5">
              {mindset.map((item, i) => (
                <div key={item.label}>
                  <div className="flex justify-between mb-2">
                    <span className="text-xs text-slate-400 font-mono">{item.label}</span>
                    <span className="text-xs text-[#00f5ff] font-mono">{item.value}%</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${item.value}%` } : {}}
                      transition={{ duration: 1.2, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{
                        background:
                          i % 2 === 0
                            ? "linear-gradient(90deg, #00f5ff, #0066ff)"
                            : "linear-gradient(90deg, #0066ff, #7c3aed)",
                        boxShadow: "0 0 8px rgba(0,245,255,0.5)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#00f5ff]/10">
              <p className="text-xs text-slate-600 font-mono leading-relaxed">
                <span className="text-[#00f5ff]">{"// "}</span>Not measured in years of experience.
                Measured in problems solved and products shipped.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
