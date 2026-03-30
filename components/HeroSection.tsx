"use client";

import { motion } from "framer-motion";

const item = {
  hidden: { opacity: 0, y: 20 },
  show:  { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center relative" style={{ background: "var(--gradient-hero)" }}>
      <div className="max-w-5xl mx-auto px-6 pt-24 pb-20 w-full">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">

          {/* Status */}
          <motion.div variants={item} className="flex items-center gap-2 mb-10">
            <span className="dot-status" style={{ background: "#22c55e" }} />
            <span className="text-sm" style={{ color: "var(--text-muted)" }}>
              Open to new ventures
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.06] mb-8"
            style={{ color: "var(--text-primary)" }}
          >
            Founder.
            <br />
            <span style={{ color: "var(--brand)" }}>AI Builder.</span>
            <br />
            Saurav Kohli.
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={item}
            className="text-lg leading-relaxed max-w-xl mb-10"
            style={{ color: "var(--text-secondary)" }}
          >
            I build products at the intersection of AI and entrepreneurship.
            From first idea to shipped product — fast, focused, and built to last.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex items-center gap-4 flex-wrap">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-full transition-all duration-200 hover:opacity-90"
              style={{ background: "var(--brand)", color: "#fff" }}
            >
              See my work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-full transition-all duration-200"
              style={{
                background: "var(--bg-secondary)",
                color: "var(--text-primary)",
                border: "1px solid var(--border)",
              }}
            >
              Get in touch
            </a>
          </motion.div>

        </motion.div>

        {/* Scroll line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ color: "var(--text-muted)" }}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 5v14M5 12l7 7 7-7"/>
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
