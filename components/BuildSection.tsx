"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    id: "01",
    title: "Project Alpha",
    category: "AI / SaaS",
    description:
      "An AI-powered platform that [placeholder]. Built from scratch, scaled to [X] users in [Y] weeks.",
    tags: ["AI", "SaaS", "Automation"],
    status: "Live",
    statusColor: "#00ff88",
    year: "2025",
  },
  {
    id: "02",
    title: "Project Beta",
    category: "Product / Tool",
    description:
      "A developer tool that solves [placeholder problem]. Reduces [X] time by [Y%]. Used by teams at [Z].",
    tags: ["Developer Tools", "Productivity", "API"],
    status: "Live",
    statusColor: "#00ff88",
    year: "2024",
  },
  {
    id: "03",
    title: "Project Gamma",
    category: "AI Research",
    description:
      "Exploring [placeholder area] with AI. A research-driven project pushing the boundaries of [topic].",
    tags: ["Research", "AI", "Experimental"],
    status: "Building",
    statusColor: "#00f5ff",
    year: "2026",
  },
  {
    id: "04",
    title: "Project Delta",
    category: "Startup",
    description:
      "Venture into [market]. Building [product] to disrupt [industry] using a novel approach to [problem].",
    tags: ["Startup", "B2B", "Market"],
    status: "Stealth",
    statusColor: "#7c3aed",
    year: "2026",
  },
];

export default function BuildSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="build" className="relative py-32" ref={ref}>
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
              02 / What I Build
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-[#00f5ff]/30 to-transparent" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-100">
            Products that{" "}
            <span className="shimmer-text">actually matter</span>
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card p-8 group cursor-pointer relative overflow-hidden"
            >
              {/* Corner ID */}
              <div className="absolute top-6 right-6 font-mono text-4xl font-bold text-[#00f5ff]/5 select-none">
                {project.id}
              </div>

              {/* Top row */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs tracking-widest text-slate-500 uppercase">
                  {project.category}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ backgroundColor: project.statusColor }}
                  />
                  <span
                    className="font-mono text-xs tracking-widest uppercase"
                    style={{ color: project.statusColor }}
                  >
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-slate-100 mb-3 group-hover:text-[#00f5ff] transition-colors duration-300">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 border border-[#00f5ff]/15 text-[#00f5ff]/60 text-xs font-mono tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Year */}
              <div className="absolute bottom-6 right-6 font-mono text-xs text-slate-600">
                {project.year}
              </div>

              {/* Hover line */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#00f5ff] to-[#0066ff] group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-600 text-sm font-mono">
            More projects coming. Always building.{" "}
            <span className="text-[#00f5ff] animate-pulse">_</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
