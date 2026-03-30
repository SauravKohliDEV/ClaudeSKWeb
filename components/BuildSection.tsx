"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    title: "Project Alpha",
    category: "AI / SaaS",
    description: "An AI-powered platform built from scratch. Solving [placeholder problem] with a novel approach.",
    tags: ["AI", "SaaS"],
    status: "Live",
    statusColor: "#22c55e",
    year: "2025",
    href: "#",
  },
  {
    title: "Project Beta",
    category: "Developer Tool",
    description: "A tool that reduces [X] time by [Y%]. Used by teams who care about developer experience.",
    tags: ["Dev Tools", "API"],
    status: "Live",
    statusColor: "#22c55e",
    year: "2024",
    href: "#",
  },
  {
    title: "Project Gamma",
    category: "AI Research",
    description: "Pushing the boundaries of what AI can do in [placeholder domain]. Research-driven, product-minded.",
    tags: ["Research", "AI"],
    status: "In Progress",
    statusColor: "#f59e0b",
    year: "2026",
    href: "#",
  },
  {
    title: "Project Delta",
    category: "Startup",
    description: "Disrupting [market] with a new approach to [problem]. Currently in stealth.",
    tags: ["B2B", "Startup"],
    status: "Stealth",
    statusColor: "#a3a3a3",
    year: "2026",
    href: "#",
  },
];

export default function BuildSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="work" ref={ref} className="py-28">
      <div className="max-w-5xl mx-auto px-6">
        <div className="divider mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-medium tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
              Work
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-2xl font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Selected projects
          </motion.h2>
        </div>

        {/* Project list */}
        <div className="space-y-4">
          {projects.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.href}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group card block p-6 rounded-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="text-xs uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
                      {project.category}
                    </span>
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>·</span>
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>{project.year}</span>
                  </div>
                  <h3 className="text-base font-semibold mb-2 group-hover:opacity-70 transition-opacity" style={{ color: "var(--text-primary)" }}>
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="flex-shrink-0 flex items-center gap-1.5 pt-1">
                  <span className="dot-status" style={{ background: project.statusColor }} />
                  <span className="text-xs whitespace-nowrap" style={{ color: "var(--text-muted)" }}>
                    {project.status}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
