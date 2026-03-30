"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const ROLES = ["Founder", "Builder", "AI Visionary", "Product Maker", "Future Architect"];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];

    if (!isDeleting && charIndex <= currentRole.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplayText(currentRole.slice(0, charIndex));
        setCharIndex((c) => c + 1);
      }, 80);
    } else if (!isDeleting && charIndex > currentRole.length) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && charIndex > 0) {
      timeoutRef.current = setTimeout(() => {
        setDisplayText(currentRole.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, 45);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [charIndex, isDeleting, roleIndex]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15, delayChildren: 0.4 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#00f5ff]/4 blur-[120px] pointer-events-none animate-glow-pulse" />
      <div
        className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-[#0066ff]/5 blur-[100px] pointer-events-none animate-glow-pulse"
        style={{ animationDelay: "1.5s" }}
      />
      <div
        className="absolute top-1/2 right-1/3 w-60 h-60 rounded-full bg-[#7c3aed]/4 blur-[80px] pointer-events-none animate-glow-pulse"
        style={{ animationDelay: "3s" }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 text-center"
      >
        {/* Status badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-xs tracking-widest uppercase text-[#00f5ff]/80">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-pulse" />
            Available for new ventures
          </div>
        </motion.div>

        {/* Name */}
        <motion.div variants={itemVariants} className="mb-4">
          <span className="font-mono text-sm tracking-[0.4em] text-slate-500 uppercase">
            Hello, I&apos;m
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] font-bold tracking-tight leading-none mb-6"
        >
          <span className="text-slate-100">SAURAV</span>
          <br />
          <span className="shimmer-text">KOHLI</span>
        </motion.h1>

        {/* Typing role */}
        <motion.div variants={itemVariants} className="mb-8 h-12 flex items-center justify-center">
          <span className="font-mono text-xl sm:text-2xl text-slate-400">
            I am a{" "}
            <span className="text-[#00f5ff] glow-cyan font-medium">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="max-w-2xl mx-auto text-slate-500 text-lg leading-relaxed mb-12"
        >
          I don&apos;t just follow trends — I build what comes next.
          From 0 to product, from idea to impact. Obsessed with AI, startups, and
          technology that actually changes things.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#build"
            className="group relative px-8 py-4 bg-[#00f5ff] text-[#020408] font-semibold text-sm tracking-widest uppercase overflow-hidden transition-all duration-300 hover:scale-105"
            style={{ boxShadow: "0 0 30px rgba(0,245,255,0.3), 0 0 60px rgba(0,245,255,0.1)" }}
          >
            <span className="relative z-10">See What I Build</span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
          </a>

          <a
            href="#contact"
            className="cta-btn px-8 py-4 border border-[#00f5ff]/30 text-slate-300 font-medium text-sm tracking-widest uppercase hover:text-[#00f5ff] hover:border-[#00f5ff]/70 transition-all duration-300"
          >
            Get In Touch
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
        >
          <span className="font-mono text-xs tracking-widest text-slate-500 uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-[#00f5ff]/60 to-transparent"
          />
        </motion.div>
      </motion.div>

      {/* Corner decorations */}
      <div className="absolute top-24 left-6 opacity-20 hidden lg:block">
        <div className="font-mono text-xs text-[#00f5ff] space-y-1">
          <div>&lt;saurav.kohli&gt;</div>
          <div className="ml-4">version: 2026</div>
          <div className="ml-4">mode: building</div>
        </div>
      </div>

      <div className="absolute top-24 right-6 opacity-20 hidden lg:block">
        <div className="font-mono text-xs text-[#00f5ff] text-right space-y-1">
          <div>EST. 1997</div>
          <div>GERMANY</div>
          <div>GLOBAL REACH</div>
        </div>
      </div>
    </section>
  );
}
