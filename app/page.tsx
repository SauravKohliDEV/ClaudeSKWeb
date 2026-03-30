import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeStrip from "@/components/MarqueeStrip";
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import BuildSection from "@/components/BuildSection";
import StackSection from "@/components/StackSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <MarqueeStrip />
      <AboutSection />
      <StatsSection />
      <BuildSection />
      <StackSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
