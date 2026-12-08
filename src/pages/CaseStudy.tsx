import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Terminal,
  Layers,
  Building2,
  Lock,
  BookOpen,
} from "lucide-react";
import { PROJECTS, Project } from "../data/projects";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram";

export const CaseStudy: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project: Project | undefined = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="pt-36 max-w-4xl mx-auto px-4 text-center">
        <h1 className="font-display text-2xl font-bold text-ink mb-4">Case Study Not Found</h1>
        <p className="text-sm text-inkSecondary mb-6">
          The requested engineering case study does not exist or has been archived.
        </p>
        <Link
          to="/projects"
          className="text-xs font-mono text-accent hover:underline inline-flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Return to Projects Index</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="pt-28 md:pt-36 max-w-4xl mx-auto px-4 sm:px-6 mb-24">
      {/* Back Link */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-xs font-mono text-inkSecondary hover:text-accent transition-colors mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Back to Projects Archive</span>
      </Link>

      {/* Case Study Header */}
      <header className="pb-8 border-b border-borderSubtle mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-surface2 text-accent border border-borderSubtle font-medium">
            {project.role}
          </span>
          {project.company && (
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-surface text-accentAmber border border-borderSubtle flex items-center gap-1 font-medium">
              <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
              {project.company}
            </span>
          )}
          <span className="text-xs font-mono text-inkMuted">{project.timeline}</span>
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-surface text-inkSecondary border border-borderSubtle flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            {project.verificationStatus}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-bold text-ink tracking-tight mb-3">
          {project.title}
        </h1>
        <p className="text-base sm:text-lg text-accent font-mono mb-6 font-medium">
          {project.tagline}
        </p>

        {/* Stack Chips */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-2.5 py-1 rounded bg-chipBg text-chipText border border-chipBorder"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* Live Website Screenshot (for publicly accessible live deployments) */}
      {project.screenshot && (
        <figure className="mb-12">
          <div className="editorial-panel rounded-2xl overflow-hidden">
            {/* Browser Chrome Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-surface2 border-b border-borderSubtle">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-borderStrong" />
                <span className="w-2.5 h-2.5 rounded-full bg-borderStrong" />
                <span className="w-2.5 h-2.5 rounded-full bg-borderStrong" />
              </div>
              <span className="text-xs font-mono text-inkMuted truncate px-3">
                {project.screenshot.urlLabel}
              </span>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-mono text-accent hover:underline inline-flex items-center gap-1"
                >
                  <span>Live</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              ) : (
                <span className="w-8" />
              )}
            </div>
            <img
              src={project.screenshot.src}
              alt={project.screenshot.alt}
              loading="lazy"
              className="w-full h-auto block object-cover"
            />
          </div>
          <figcaption className="mt-3 text-xs font-mono text-inkMuted text-center">
            {project.screenshot.caption}
          </figcaption>
        </figure>
      )}

      {/* Technical Highlights Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-12">
        {project.technicalHighlights.map((th, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-surface border border-borderSubtle shadow-sm"
          >
            <span className="block text-xs font-mono text-inkMuted uppercase">{th.label}</span>
            <span className="font-display font-semibold text-sm text-ink mt-1 block">
              {th.detail}
            </span>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="space-y-12 text-inkSecondary leading-relaxed">
        {/* Blog-Style First-Person Engineering Write-Up */}
        {project.story.length > 0 && (
          <section className="editorial-panel p-6 sm:p-10 rounded-2xl">
            <div className="flex items-center gap-2 pb-4 mb-6 border-b border-borderSubtle">
              <BookOpen className="w-4 h-4 text-accent" aria-hidden="true" />
              <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
                Engineering Notes // My Role &amp; Decisions
              </span>
            </div>

            <div className="space-y-8 max-w-3xl">
              {project.story.map((section, idx) => (
                <div key={idx}>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-3 tracking-tight">
                    {section.heading}
                  </h2>
                  <div className="space-y-4">
                    {section.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm sm:text-base text-inkSecondary leading-[1.8]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Problem & Solution Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="editorial-panel p-6 rounded-2xl">
            <h2 className="font-display text-lg font-bold text-ink mb-2.5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accentAmber" />
              The Problem &amp; Operational Need
            </h2>
            <p className="text-sm text-inkSecondary leading-relaxed">{project.problem}</p>
          </div>

          <div className="editorial-panel p-6 rounded-2xl">
            <h2 className="font-display text-lg font-bold text-ink mb-2.5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              The Engineering Approach
            </h2>
            <p className="text-sm text-inkSecondary leading-relaxed">{project.solution}</p>
          </div>
        </div>

        {/* SVG Architecture Blueprint (Public / Personal Projects Only) */}
        {project.showArchitectureDiagram && <ArchitectureDiagram projectId={project.id} />}

        {/* Personally Authored Implementation Scope */}
        <div className="editorial-panel p-6 sm:p-8 rounded-2xl">
          <h2 className="font-display text-xl font-bold text-ink mb-4 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-accentAmber" aria-hidden="true" />
            Personally Authored Scope &amp; Deliverables
          </h2>
          <ul className="space-y-3">
            {project.keyContributions.map((contrib, index) => (
              <li key={index} className="flex items-start gap-2.5 text-sm text-inkSecondary">
                <span className="w-1.5 h-1.5 rounded-full bg-accentAmber shrink-0 mt-2" />
                <span>{contrib}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technical Stack & Highlights */}
        <div className="editorial-panel p-6 sm:p-8 rounded-2xl">
          <h2 className="font-display text-xl font-bold text-ink mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5 text-accent" aria-hidden="true" />
            Technical Highlights
          </h2>
          <ul className="space-y-3">
            {project.architectureNotes.map((note, index) => (
              <li key={index} className="flex items-start gap-2.5 text-sm text-inkSecondary">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* External Links & Verification */}
        <div className="pt-8 border-t border-borderSubtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-mono text-inkMuted">
            Verification: {project.verificationStatus}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-btnPrimaryBg text-btnPrimaryText text-xs font-semibold hover:bg-btnPrimaryHover transition-colors"
              >
                <span>Visit Live Platform</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface text-ink border border-borderSubtle text-xs font-medium hover:border-borderStrong hover:text-accent transition-colors"
              >
                <span>Inspect Repository</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : project.isPrivateRepo ? (
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface2 text-inkSecondary border border-borderSubtle text-xs font-mono">
                <Lock className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Private Repo · Walkthrough on Request</span>
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
};
