import React, { useEffect, useRef } from "react";

interface CodeGlyph {
  symbol: string;
  xPercent: number; // horizontal anchor across full viewport width
  yRatio: number; // initial vertical distribution [0..1]
  speed: number; // parallax multiplier relative to scrollY
  swayAmp: number; // gentle horizontal sine drift (px)
  swayFreq: number; // drift speed
  baseRotate: number;
  sizeClass: string;
  accent?: boolean;
  centerBand?: boolean;
  hideOnMobile?: boolean;
}

// Balanced full-width distribution (18 glyphs) with multi-layer parallax speeds
const GLYPHS: CodeGlyph[] = [
  // Left band (3% - 14%)
  { symbol: "</>", xPercent: 6, yRatio: 0.10, speed: 0.30, swayAmp: 11, swayFreq: 0.0007, baseRotate: 8, sizeClass: "text-sm md:text-base", accent: true },
  { symbol: "{ }", xPercent: 3, yRatio: 0.34, speed: 0.18, swayAmp: 8, swayFreq: 0.0006, baseRotate: -10, sizeClass: "text-xs md:text-sm" },
  { symbol: "//", xPercent: 11, yRatio: 0.58, speed: 0.24, swayAmp: 9, swayFreq: 0.00055, baseRotate: -6, sizeClass: "text-sm md:text-base", accent: true },
  { symbol: "::", xPercent: 5, yRatio: 0.84, speed: 0.16, swayAmp: 7, swayFreq: 0.0005, baseRotate: -8, sizeClass: "text-xs md:text-sm", hideOnMobile: true },

  // Inner-left band (18% - 34%)
  { symbol: "=>", xPercent: 22, yRatio: 0.18, speed: 0.22, swayAmp: 9, swayFreq: 0.00065, baseRotate: 6, sizeClass: "text-xs md:text-sm", centerBand: true, hideOnMobile: true },
  { symbol: "[ ]", xPercent: 28, yRatio: 0.44, speed: 0.32, swayAmp: 10, swayFreq: 0.00075, baseRotate: -7, sizeClass: "text-xs", centerBand: true, hideOnMobile: true },
  { symbol: "&&", xPercent: 19, yRatio: 0.72, speed: 0.15, swayAmp: 8, swayFreq: 0.0005, baseRotate: 9, sizeClass: "text-xs md:text-sm", centerBand: true, hideOnMobile: true },
  { symbol: "( )", xPercent: 33, yRatio: 0.92, speed: 0.27, swayAmp: 9, swayFreq: 0.0006, baseRotate: -5, sizeClass: "text-xs", centerBand: true, hideOnMobile: true },

  // Center band (42% - 58%)
  { symbol: "< >", xPercent: 46, yRatio: 0.08, speed: 0.20, swayAmp: 10, swayFreq: 0.0006, baseRotate: -4, sizeClass: "text-xs md:text-sm", centerBand: true },
  { symbol: "01", xPercent: 54, yRatio: 0.32, speed: 0.14, swayAmp: 7, swayFreq: 0.0005, baseRotate: 5, sizeClass: "text-xs", centerBand: true, hideOnMobile: true },
  { symbol: "</>", xPercent: 48, yRatio: 0.62, speed: 0.29, swayAmp: 12, swayFreq: 0.0007, baseRotate: 10, sizeClass: "text-sm", accent: true, centerBand: true },
  { symbol: "...", xPercent: 56, yRatio: 0.86, speed: 0.19, swayAmp: 8, swayFreq: 0.00055, baseRotate: -6, sizeClass: "text-xs md:text-sm", centerBand: true, hideOnMobile: true },

  // Inner-right band (66% - 82%)
  { symbol: "{ }", xPercent: 68, yRatio: 0.22, speed: 0.26, swayAmp: 9, swayFreq: 0.00065, baseRotate: 7, sizeClass: "text-xs md:text-sm", centerBand: true, hideOnMobile: true },
  { symbol: "!=", xPercent: 76, yRatio: 0.50, speed: 0.17, swayAmp: 8, swayFreq: 0.0005, baseRotate: -9, sizeClass: "text-xs", centerBand: true, hideOnMobile: true },
  { symbol: "=>", xPercent: 71, yRatio: 0.78, speed: 0.34, swayAmp: 11, swayFreq: 0.00075, baseRotate: 11, sizeClass: "text-xs md:text-sm", accent: true, centerBand: true, hideOnMobile: true },

  // Right band (86% - 95%)
  { symbol: "</>", xPercent: 91, yRatio: 0.14, speed: 0.31, swayAmp: 10, swayFreq: 0.0007, baseRotate: 8, sizeClass: "text-sm md:text-base", accent: true },
  { symbol: "( )", xPercent: 87, yRatio: 0.42, speed: 0.16, swayAmp: 8, swayFreq: 0.00055, baseRotate: -5, sizeClass: "text-xs md:text-sm", hideOnMobile: true },
  { symbol: "[ ]", xPercent: 93, yRatio: 0.70, speed: 0.25, swayAmp: 10, swayFreq: 0.00065, baseRotate: 9, sizeClass: "text-xs md:text-sm" },
];

export const AmbientCodeBackdrop: React.FC = () => {
  const glyphRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const railFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let smoothScroll = window.scrollY;
    let rafId = 0;

    const updateFrame = (time: number) => {
      const targetScroll = window.scrollY;
      // Inertial smoothing so glyphs glide with weight even after scroll stops
      smoothScroll += (targetScroll - smoothScroll) * (prefersReducedMotion ? 1 : 0.09);

      const vh = window.innerHeight || 900;
      const wrapSpan = vh + 120;

      // Update subtle right-edge scroll progress hairline
      if (railFillRef.current) {
        const docMax = Math.max(document.documentElement.scrollHeight - vh, 1);
        const progress = Math.min(Math.max(smoothScroll / docMax, 0), 1);
        railFillRef.current.style.transform = `scaleY(${progress})`;
      }

      GLYPHS.forEach((g, idx) => {
        const el = glyphRefs.current[idx];
        if (!el) return;

        // Continuous wrapping vertical parallax as you scroll anywhere on the page
        const rawY = g.yRatio * wrapSpan - smoothScroll * g.speed;
        const wrappedY = (((rawY % wrapSpan) + wrapSpan) % wrapSpan) - 60;

        const swayX = prefersReducedMotion
          ? 0
          : Math.sin(time * g.swayFreq + idx * 1.7) * g.swayAmp;
        const rot = prefersReducedMotion
          ? g.baseRotate
          : g.baseRotate + smoothScroll * 0.015 * (idx % 2 === 0 ? 1 : -1);

        el.style.transform = `translate3d(${swayX.toFixed(1)}px, ${wrappedY.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
      });

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(updateFrame);
      }
    };

    if (prefersReducedMotion) {
      // Position once and update cleanly on scroll without continuous RAF
      updateFrame(0);
      const onScroll = () => updateFrame(0);
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    rafId = requestAnimationFrame(updateFrame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    >
      {/* Ultra-thin whole-page scroll progress rail on the right edge */}
      <div className="hidden lg:block fixed right-4 top-28 bottom-12 w-[1px] bg-borderSubtle/60">
        <div
          ref={railFillRef}
          className="w-full h-full bg-accent/70 origin-top will-change-transform"
          style={{ transform: "scaleY(0)" }}
        />
      </div>

      {/* Sparse floating code glyphs that flow continuously on scroll */}
      {GLYPHS.map((glyph, idx) => (
        <span
          key={idx}
          ref={(el) => {
            glyphRefs.current[idx] = el;
          }}
          style={{ left: `${glyph.xPercent}%`, top: 0 }}
          className={`absolute font-mono ${glyph.sizeClass} tracking-widest will-change-transform ${
            glyph.accent
              ? glyph.centerBand
                ? "text-accent opacity-[0.26]"
                : "text-accent opacity-[0.42]"
              : glyph.centerBand
              ? "text-inkMuted opacity-[0.22]"
              : "text-inkMuted opacity-[0.36]"
          } ${glyph.hideOnMobile ? "hidden md:inline-block" : "inline-block"}`}
        >
          {glyph.symbol}
        </span>
      ))}
    </div>
  );
};
