"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "∞", label: "Ideas Brewing" },
  { value: "AI", label: "Core Focus" },
  { value: "0→1", label: "Mindset" },
  { value: "24/7", label: "Building Mode" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background accent */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-3/4 bg-gradient-to-b from-transparent via-[#00f5ff]/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-xs tracking-[0.3em] text-[#00f5ff] uppercase">
                01 / About
              </span>
              <div className="flex-1 h-px bg-gradient-to-r from-[#00f5ff]/30 to-transparent" />
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-slate-100 leading-tight">
              Not just another{" "}
              <span className="shimmer-text">tech person</span>
            </h2>

            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                I&apos;m Saurav Kohli — someone who gets obsessed with building things that matter.
                While others talk about the future, I&apos;m in the trenches engineering it.
              </p>
              <p>
                My world sits at the intersection of AI, product development, and entrepreneurship.
                I believe the most powerful thing you can do is take an idea from zero to something
                real — and do it fast.
              </p>
              <p>
                Every problem I touch, I approach like an architect: structure first, then build,
                then push the limits of what&apos;s possible.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 text-[#00f5ff] text-sm tracking-widest uppercase font-medium"
              >
                <span>Let&apos;s Build Together</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </a>
            </div>
          </motion.div>

          {/* Right: Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass-card rounded-none p-8 text-center group"
              >
                <div
                  className="text-4xl font-bold mb-2 text-[#00f5ff] glow-cyan"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-slate-500 tracking-widest uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}

            {/* Identity card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="col-span-2 glass-card rounded-none p-6 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00f5ff]/3 blur-3xl" />
              <div className="font-mono text-xs text-slate-500 mb-3">
                <span className="text-[#00f5ff]">const</span> saurav = &#123;
              </div>
              <div className="font-mono text-xs space-y-1 ml-4 text-slate-400">
                <div>
                  <span className="text-slate-500">role:</span>{" "}
                  <span className="text-[#00ff88]">&quot;Founder & AI Builder&quot;</span>
                </div>
                <div>
                  <span className="text-slate-500">passion:</span>{" "}
                  <span className="text-[#00ff88]">&quot;Creating the future&quot;</span>
                </div>
                <div>
                  <span className="text-slate-500">location:</span>{" "}
                  <span className="text-[#00ff88]">&quot;Germany 🌍&quot;</span>
                </div>
                <div>
                  <span className="text-slate-500">status:</span>{" "}
                  <span className="text-[#00f5ff]">building()</span>
                </div>
              </div>
              <div className="font-mono text-xs text-slate-500 mt-3">&#125;</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
