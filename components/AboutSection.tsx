"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="py-28">
      <div className="max-w-5xl mx-auto px-6">
        <div className="divider mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-medium tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
              About
            </span>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5"
          >
            <p className="text-lg font-medium leading-relaxed" style={{ color: "var(--text-primary)" }}>
              I&apos;m Saurav Kohli — a founder and builder based in Germany.
            </p>
            <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              My work sits at the intersection of AI and product development. I take ideas
              from zero to working product, obsessing over the details that make things
              actually work in the real world.
            </p>
            <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              I believe in building fast, thinking clearly, and staying focused on what
              matters. AI isn&apos;t a buzzword in my world — it&apos;s the core of everything
              I build.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-6">
              {[
                { label: "Location", value: "Germany" },
                { label: "Focus", value: "AI & Products" },
                { label: "Status", value: "Building" },
                { label: "Available", value: "For ventures" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>
                    {item.label}
                  </div>
                  <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
