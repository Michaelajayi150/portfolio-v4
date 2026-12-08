import React, { useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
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

const ScrollToTop: React.FC<{ lenisRef: React.MutableRefObject<Lenis | null> }> = ({
  lenisRef,
}) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector<HTMLElement>(hash);
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: -80 });
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }
    }

    // Reset both Lenis internal scroll state and native window scroll immediately
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.documentElement.scrollTop = 0;

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(t);
  }, [pathname, hash, lenisRef]);

  return null;
};

const PageWithContact: React.FC = () => (
  <>
    <Outlet />
    <ContactSection />
  </>
);

export const App: React.FC = () => {
  const lenisRef = useRef<Lenis | null>(null);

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

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop lenisRef={lenisRef} />
        <div className="relative min-h-screen bg-canvas text-ink flex flex-col font-body transition-colors duration-200 selection:bg-accent/20 selection:text-accent">
          <AmbientCodeBackdrop />
          <Navbar />
          <main className="relative z-10 flex-1">
            <Routes>
              <Route element={<PageWithContact />}>
                <Route path="/" element={<Home />} />
                <Route path="/experience" element={<ExperiencePage />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:id" element={<CaseStudy />} />
                <Route path="/contributions" element={<Contributions />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
