"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "3+",    label: "Startups built",      description: "From idea to product" },
  { value: "10k+",  label: "Users reached",        description: "Across all products" },
  { value: "5+",    label: "AI products shipped",  description: "In production" },
  { value: "100%",  label: "Founder mindset",      description: "Always building" },
];

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div
          className="rounded-2xl p-10 sm:p-14"
          style={{ background: "var(--brand-light)", border: "1px solid rgba(99,102,241,0.15)" }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div
                  className="text-4xl sm:text-5xl font-semibold tracking-tight mb-1"
                  style={{ color: "var(--brand)" }}
                >
                  {s.value}
                </div>
                <div className="text-sm font-medium mb-1" style={{ color: "var(--text-primary)" }}>
                  {s.label}
                </div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {s.description}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
