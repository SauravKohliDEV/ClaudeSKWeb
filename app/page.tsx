"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import BuildSection from "@/components/BuildSection";
import StackSection from "@/components/StackSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const CyberGrid = dynamic(() => import("@/components/CyberGrid"), { ssr: false });
const Cursor = dynamic(() => import("@/components/Cursor"), { ssr: false });

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#020408] overflow-x-hidden">
      {/* Animated background canvas */}
      <CyberGrid />

      {/* Custom cursor */}
      <Cursor />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <BuildSection />
        <StackSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
