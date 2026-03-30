"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socials = [
  { label: "Twitter / X", href: "#", handle: "@SauravKohli" },
  { label: "LinkedIn",    href: "#", handle: "in/sauravkohli" },
  { label: "GitHub",      href: "#", handle: "github/sauravkohli" },
];

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={ref} className="py-28">
      <div className="max-w-5xl mx-auto px-6">
        <div className="divider mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-medium tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
              Contact
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="text-3xl sm:text-4xl font-semibold leading-tight mb-6" style={{ color: "var(--text-primary)" }}>
              Got an idea?
              <br />
              Let&apos;s make it real.
            </h2>
            <p className="text-sm leading-relaxed mb-8" style={{ color: "var(--text-secondary)" }}>
              Whether it&apos;s a new venture, a collaboration, or just a conversation —
              I&apos;m open. I reply fast.
            </p>

            <a
              href="mailto:hello@sauravkohli.com"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-full transition-all duration-200 hover:opacity-80 mb-12"
              style={{ background: "var(--accent)", color: "var(--bg)" }}
            >
              hello@sauravkohli.com
            </a>

            <div className="space-y-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="flex items-center justify-between py-3 group"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{s.label}</span>
                  <span className="text-sm flex items-center gap-2 group-hover:opacity-60 transition-opacity" style={{ color: "var(--text-muted)" }}>
                    {s.handle}
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17L17 7M17 7H7M17 7v10"/>
                    </svg>
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
