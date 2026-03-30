"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socials = [
  {
    label: "Twitter / X",
    handle: "@SauravKohli",
    href: "#",
    icon: "𝕏",
  },
  {
    label: "LinkedIn",
    handle: "in/sauravkohli",
    href: "#",
    icon: "in",
  },
  {
    label: "GitHub",
    handle: "github.com/sauravkohli",
    href: "#",
    icon: "⌥",
  },
  {
    label: "Email",
    handle: "hello@sauravkohli.com",
    href: "mailto:hello@sauravkohli.com",
    icon: "@",
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Large glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[400px] bg-[#00f5ff]/3 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#00f5ff]/30" />
            <span className="font-mono text-xs tracking-[0.3em] text-[#00f5ff] uppercase">
              04 / Contact
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#00f5ff]/30" />
          </div>

          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-slate-100">Got an idea?</span>
            <br />
            <span className="shimmer-text">Let&apos;s make it real.</span>
          </h2>

          <p className="text-slate-500 text-lg leading-relaxed max-w-xl mx-auto mb-12">
            Whether it&apos;s a wild startup idea, an AI project, or you just want to connect —
            my inbox is open. I reply fast.
          </p>

          {/* Main CTA */}
          <motion.a
            href="mailto:hello@sauravkohli.com"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block mb-16 px-10 py-5 text-[#020408] bg-[#00f5ff] font-bold text-sm tracking-[0.2em] uppercase relative overflow-hidden group"
            style={{ boxShadow: "0 0 40px rgba(0,245,255,0.4), 0 0 80px rgba(0,245,255,0.15)" }}
          >
            <span className="relative z-10">Send a Message</span>
            <motion.div
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
          </motion.a>

          {/* Socials */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {socials.map((social, i) => (
              <motion.a
                key={social.label}
                href={social.href}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="glass-card p-4 text-center group"
              >
                <div className="text-xl text-[#00f5ff] mb-2 font-mono">{social.icon}</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest mb-1">
                  {social.label}
                </div>
                <div className="text-xs text-slate-600 font-mono truncate group-hover:text-[#00f5ff] transition-colors">
                  {social.handle}
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
