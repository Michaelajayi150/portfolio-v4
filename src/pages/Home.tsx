import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, Download, Lock, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS, CONTRIBUTIONS } from "../data/projects";
import { EXPERIENCES } from "../data/experience";

gsap.registerPlugin(ScrollTrigger);

export const Home: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineLine1Ref = useRef<HTMLSpanElement>(null);
  const headlineLine2Ref = useRef<HTMLSpanElement>(null);
  const heroDetailsRef = useRef<HTMLDivElement>(null);
  const heroLedgerRef = useRef<HTMLDivElement>(null);
  const philosophySectionRef = useRef<HTMLElement>(null);
  const flagshipSpreadRef = useRef<HTMLDivElement>(null);

  const flagshipJollof = PROJECTS.find((p) => p.id === "jollofspace");
  const flagshipTrace = PROJECTS.find((p) => p.id === "trace");

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.to([headlineLine1Ref.current, headlineLine2Ref.current], {
        y: "0%",
        opacity: 1,
        duration: 1.05,
        stagger: 0.14,
      })
        .to(
          heroDetailsRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.55"
        )
        .to(
          heroLedgerRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.6"
        );

      // Editorial Philosophy Word-Reveal on Scroll (WCAG large-text compliant floor)
      if (philosophySectionRef.current) {
        const words = philosophySectionRef.current.querySelectorAll(".philosophy-word");
        gsap.fromTo(
          words,
          { opacity: 0.52, y: 4 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.04,
            scrollTrigger: {
              trigger: philosophySectionRef.current,
              start: "top 80%",
              end: "bottom 60%",
              scrub: 0.5,
            },
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="pt-28 md:pt-36">
      {/* 1. HERO SECTION: Full-Width Editorial Architectural Layout */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 mb-24 md:mb-36">
        {/* Top Metadata Rail */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-borderSubtle">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-borderSubtle w-fit">
            <span className="w-2 h-2 rounded-full bg-accentRose animate-pulse" />
            <span className="text-xs font-mono text-inkSecondary">
              Available for Full-Stack, Mobile & Systems Roles
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-inkMuted">
            <span>Lagos, NG · Remote</span>
            <span aria-hidden="true">/</span>
            <span>B.Tech CS (FUTA)</span>
          </div>
        </div>

        {/* Monumental Full-Span Architectural Headline */}
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[86px] font-bold tracking-tight text-ink leading-[0.94] mb-10 md:mb-14">
          <span className="mask-reveal">
            <span ref={headlineLine1Ref} className="mask-reveal-inner block">
              ENGINEERING
            </span>
          </span>
          <span className="mask-reveal mt-1">
            <span
              ref={headlineLine2Ref}
              className="mask-reveal-inner block text-inkSecondary"
            >
              HIGH-INTEGRITY SYSTEMS.
            </span>
          </span>
        </h1>

        {/* Asymmetric Editorial Narrative + Hairline Specification Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-8 border-t border-borderSubtle items-start">
          {/* Left Column: Bio & Direct Actions (7 Cols) */}
          <div ref={heroDetailsRef} className="lg:col-span-7 opacity-0 translate-y-4">
            <p className="max-w-xl text-base sm:text-lg text-inkSecondary font-normal leading-relaxed mb-8">
              I am <strong className="text-ink font-semibold">Ajayi Michael</strong>, a software engineer delivering production cross-platform mobile applications, enterprise monorepos, fintech loan and ledger systems, deterministic forensic algorithms, and applied AI.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#flagship-showcase"
                className="px-6 py-3 rounded-full bg-btnPrimaryBg text-btnPrimaryText text-xs font-mono font-semibold hover:bg-btnPrimaryHover transition-all duration-200"
              >
                Explore Dual Flagships ↓
              </a>
              <Link
                to="/experience"
                className="px-6 py-3 rounded-full bg-surface text-ink border border-borderSubtle text-xs font-mono font-medium hover:border-borderStrong hover:text-accent transition-all"
              >
                Commercial Track Record →
              </Link>
              <a
                href="/Ajayi-Michael-CV.pdf"
                download="Ajayi-Michael-CV.pdf"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-surface2 text-inkSecondary border border-borderSubtle text-xs font-mono font-medium hover:border-borderStrong hover:text-ink transition-all"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Editorial Specification Ledger (5 Cols) */}
          <div
            ref={heroLedgerRef}
            className="lg:col-span-5 opacity-0 translate-y-4 divide-y divide-borderSubtle border-t lg:border-t-0 border-borderSubtle"
          >
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-wider text-inkMuted">
                Current Role
              </span>
              <span className="font-display font-semibold text-sm sm:text-base text-ink text-right">
                Petrong Software Solutions
              </span>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-wider text-inkMuted">
                Previous Role
              </span>
              <span className="font-display font-semibold text-sm sm:text-base text-ink text-right">
                3DHabits · Sep–Oct 2026
              </span>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-wider text-inkMuted">
                Dual Flagships
              </span>
              <span className="font-display font-semibold text-sm sm:text-base text-ink text-right">
                JollofSpace & TRACE
              </span>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-wider text-inkMuted">
                Core Stack
              </span>
              <span className="font-display font-semibold text-sm sm:text-base text-accent text-right">
                TS · Expo · NestJS · Postgres
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLAGSHIP SHOWCASE: Editorial Spread (JollofSpace) */}
      <section
        id="flagship-showcase"
        ref={flagshipSpreadRef}
        className="max-w-6xl mx-auto px-5 sm:px-8 mb-28 md:mb-40"
      >
        <div className="flex items-end justify-between mb-10 pb-4 border-b border-borderSubtle">
          <div>
            <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-1">
              01 // Flagship Implementation
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Primary System Architecture
            </h2>
          </div>
          <Link
            to="/projects/jollofspace"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-inkSecondary hover:text-accent transition-colors"
          >
            Full Engineering Case Study <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {flagshipJollof && (
          <div className="editorial-panel rounded-3xl p-6 sm:p-10 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded bg-surface2 text-accent text-xs font-mono border border-borderSubtle font-medium">
                    TURBOREPO MONOREPO
                  </span>
                  <span className="px-2.5 py-1 rounded bg-chipBg text-chipText text-xs font-mono border border-chipBorder">
                    EXPO 54 + NESTJS 10
                  </span>
                  <span className="px-2.5 py-1 rounded bg-chipBg text-chipText text-xs font-mono border border-chipBorder">
                    180+ COMMITS
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-bold text-ink mb-4">
                  {flagshipJollof.title}
                </h3>
                <p className="text-sm sm:text-base text-inkSecondary leading-relaxed mb-6 font-normal">
                  {flagshipJollof.summary}
                </p>

                <div className="space-y-3 mb-8">
                  {flagshipJollof.architectureNotes.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-ink">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/projects/jollofspace"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-btnPrimaryBg text-btnPrimaryText text-xs font-mono font-semibold hover:bg-btnPrimaryHover transition-colors"
                  >
                    Read Architectural Case Study
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href="https://jollofspace.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-inkSecondary hover:text-accent transition-colors underline-offset-4 hover:underline"
                  >
                    Visit jollofspace.com
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-inkMuted">
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    Private Org Repo
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 bg-surface2 rounded-2xl p-6 border border-borderSubtle font-mono text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-borderSubtle mb-4 text-inkSecondary">
                  <span className="font-semibold">SYSTEM METRICS</span>
                  <span className="text-accent font-semibold">VERIFIED AUDIT</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <span className="text-xs text-inkMuted block mb-0.5">CODEBASE STRUCTURE</span>
                    <span className="text-ink font-medium">5 Applications / 4 Shared Packages</span>
                  </div>
                  <div>
                    <span className="text-xs text-inkMuted block mb-0.5">CORE DEPENDENCIES</span>
                    <span className="text-inkSecondary">React Native 0.81.5, NativeWind, Stripe, Socket.io</span>
                  </div>
                  <div>
                    <span className="text-xs text-inkMuted block mb-0.5">DISPATCH SETTLEMENT</span>
                    <span className="text-inkSecondary">Uber Direct Courier Protocol + MongoDB</span>
                  </div>
                  <div>
                    <span className="text-xs text-inkMuted block mb-0.5">AUTHOR ATTRIBUTION</span>
                    <span className="text-ink font-semibold">180+ Personally Authored Git Commits</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 3. SECONDARY FLAGSHIP (TRACE) */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 mb-28 md:mb-40">
        <div className="flex items-end justify-between mb-10 pb-4 border-b border-borderSubtle">
          <div>
            <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-1">
              02 // Applied AI & Forensic Algorithms
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Deterministic Graph Reconciliation
            </h2>
          </div>
          <Link
            to="/projects/trace"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-inkSecondary hover:text-accent transition-colors"
          >
            Full Engineering Case Study <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {flagshipTrace && (
          <div className="editorial-panel rounded-3xl p-6 sm:p-10 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded bg-surface2 text-accent text-xs font-mono border border-borderSubtle font-medium">
                    FORENSIC FINANCIAL GRAPH
                  </span>
                  <span className="px-2.5 py-1 rounded bg-chipBg text-chipText text-xs font-mono border border-chipBorder">
                    WEB SPEECH API
                  </span>
                  <span className="px-2.5 py-1 rounded bg-chipBg text-chipText text-xs font-mono border border-chipBorder">
                    SUB-MS RECONCILIATION
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-bold text-ink mb-4">
                  {flagshipTrace.title}
                </h3>
                <p className="text-sm sm:text-base text-inkSecondary leading-relaxed mb-6 font-normal">
                  {flagshipTrace.summary}
                </p>

                <div className="space-y-3 mb-8">
                  {flagshipTrace.architectureNotes.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-ink">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <Link
                    to="/projects/trace"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-btnPrimaryBg text-btnPrimaryText text-xs font-mono font-semibold hover:bg-btnPrimaryHover transition-colors"
                  >
                    Read Architectural Case Study
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-surface2 rounded-2xl p-6 border border-borderSubtle font-mono text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-borderSubtle mb-4 text-inkSecondary">
                  <span className="font-semibold">AUDIT TRAIL</span>
                  <span className="text-accent font-semibold">DETERMINISTIC</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <span className="text-xs text-inkMuted block mb-0.5">VOICE PIPELINE</span>
                    <span className="text-ink font-medium">Browser-Native Web Speech API</span>
                  </div>
                  <div>
                    <span className="text-xs text-inkMuted block mb-0.5">NORMALIZATION</span>
                    <span className="text-inkSecondary">Phonetic Nigerian Currency Parsing</span>
                  </div>
                  <div>
                    <span className="text-xs text-inkMuted block mb-0.5">GRAPH RECONCILIATION</span>
                    <span className="text-inkSecondary">Directed Acyclic Transaction Verification</span>
                  </div>
                  <div>
                    <span className="text-xs text-inkMuted block mb-0.5">LATENCY PROFILE</span>
                    <span className="text-ink font-semibold">Zero-Cloud Dependency (Client Edge)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 4. EDITORIAL PHILOSOPHY (Scroll-driven Word Reveal) */}
      <section
        ref={philosophySectionRef}
        className="max-w-4xl mx-auto px-5 sm:px-8 py-20 mb-28 md:mb-40 border-y border-borderSubtle"
      >
        <span className="text-xs font-mono text-inkMuted uppercase tracking-wider block mb-6">
          // Engineering Principle
        </span>
        <blockquote className="font-display text-2xl sm:text-4xl md:text-5xl font-normal leading-[1.25] text-ink">
          {"Code should be deterministic, architectures should be resilient under stress, and user experience should feel natural, responsive, and grounded in genuine technical integrity."
            .split(" ")
            .map((word, i) => (
              <span key={i} className="philosophy-word inline-block mr-2.5">
                {word}
              </span>
            ))}
        </blockquote>
      </section>

      {/* 5. CONDENSED COMMERCIAL EXPERIENCE TIMELINE */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 mb-28 md:mb-40">
        <div className="flex items-end justify-between mb-10 pb-4 border-b border-borderSubtle">
          <div>
            <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-1">
              Commercial Track Record
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Engineering Positions
            </h2>
          </div>
          <Link
            to="/experience"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-inkSecondary hover:text-accent transition-colors"
          >
            Full Chronology & Details <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-4">
          {EXPERIENCES.slice(0, 3).map((exp) => (
            <div
              key={exp.id}
              className="p-6 rounded-2xl bg-surface border border-borderSubtle hover:border-borderStrong transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-display font-semibold text-lg text-ink">
                    {exp.company}
                  </h3>
                  <span className="text-xs font-mono text-inkMuted">
                    ({exp.role})
                  </span>
                </div>
                <p className="text-sm text-inkSecondary max-w-2xl font-normal leading-relaxed">
                  {exp.summary}
                </p>
              </div>
              <div className="flex md:flex-col items-center md:items-end justify-between gap-1 text-xs font-mono text-inkMuted shrink-0">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {exp.period}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {exp.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. VERIFIABLE PUBLIC PROOF (ODK Central PR #1346) */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 mb-16">
        <div className="p-8 sm:p-10 rounded-3xl bg-surface border border-borderSubtle shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-borderSubtle mb-6">
            <span className="text-xs font-mono uppercase text-accent font-semibold tracking-wider">
              Open-Source & Verifiable Contributions
            </span>
            <Link
              to="/contributions"
              className="text-xs font-mono text-inkSecondary hover:text-accent transition-colors"
            >
              View Pull Request Details →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONTRIBUTIONS.map((contrib) => (
              <div
                key={contrib.id}
                className="p-5 rounded-2xl bg-surface2 border border-borderSubtle"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="font-display font-bold text-ink text-base">
                    {contrib.title}
                  </h3>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-chipBg text-chipText border border-chipBorder">
                    {contrib.status}
                  </span>
                </div>
                <p className="text-sm text-inkSecondary leading-relaxed mb-3">
                  {contrib.summary}
                </p>
                <div className="text-xs font-mono text-inkMuted break-all">
                  Artifact / PR:{" "}
                  <a
                    href={contrib.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-ink hover:text-accent underline underline-offset-4"
                  >
                    {contrib.url}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
