"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stack = [
  { category: "AI & ML", items: ["OpenAI / GPT-4", "Anthropic Claude", "LangChain", "Python", "PyTorch"] },
  { category: "Frontend",  items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend",   items: ["Node.js", "FastAPI", "PostgreSQL", "Supabase", "AWS"] },
  { category: "Tools",     items: ["Figma", "Linear", "Notion", "GitHub", "Docker"] },
];

export default function StackSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="stack" ref={ref} className="py-28">
      <div className="max-w-5xl mx-auto px-6">
        <div className="divider mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-medium tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
              Stack
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-2xl font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Tools I build with
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px" style={{ background: "var(--border)" }}>
          {stack.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="p-8"
              style={{ background: "var(--bg)" }}
            >
              <div className="text-xs font-medium uppercase tracking-widest mb-5" style={{ color: "var(--text-muted)" }}>
                {group.category}
              </div>
              <div className="space-y-2.5">
                {group.items.map((item) => (
                  <div key={item} className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
