import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ThemeProvider } from "./context/ThemeContext";
import { Navbar } from "./components/Navbar";
import { AmbientCodeBackdrop } from "./components/AmbientCodeBackdrop";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { ExperiencePage } from "./pages/ExperiencePage";
import { Projects } from "./pages/Projects";
import { CaseStudy } from "./pages/CaseStudy";
import { Contributions } from "./pages/Contributions";
import { NotFound } from "./pages/NotFound";

gsap.registerPlugin(ScrollTrigger);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    // Refresh ScrollTrigger measurements when route height changes
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return null;
};

export const App: React.FC = () => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    // Sync Lenis with GSAP ScrollTrigger per best practices
    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
    };
  }, []);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="relative min-h-screen bg-canvas text-ink flex flex-col font-body transition-colors duration-200 selection:bg-accent/20 selection:text-accent">
          <AmbientCodeBackdrop />
          <Navbar />
          <main className="relative z-10 flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<CaseStudy />} />
              <Route path="/contributions" element={<Contributions />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <ContactSection />
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
