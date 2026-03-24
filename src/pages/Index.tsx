import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import CursorEffect from "@/components/CursorEffect";
import SectionTransition from "@/components/SectionTransition";
import SplashScreen from "@/components/SplashScreen";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import JourneySection from "@/components/JourneySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Index() {
  const [loaded, setLoaded] = useState(false);

  const handleSplashComplete = useCallback(() => setLoaded(true), []);

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence>
        {!loaded && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>

      {loaded && (
        <>
          <CursorEffect />
          <SectionTransition />
          <Navbar />
          <HeroSection />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ServicesSection />
          <ProjectsSection />
          <JourneySection />
          <ContactSection />
          <Footer />
        </>
      )}
    </div>
  );
}
