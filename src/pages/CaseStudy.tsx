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
    <div className="pt-28 md:pt-36 max-w-4xl mx-auto px-4 sm:px-6 mb-32">
      {/* Back Link */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-xs font-mono text-inkSecondary hover:text-accent transition-colors mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Back to Projects Archive</span>
      </Link>

      {/* Case Study Header */}
      <div className="pb-8 border-b border-borderSubtle mb-10">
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
      </div>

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

      {/* Main Narrative Structure */}
      <div className="space-y-12 text-inkSecondary leading-relaxed">
        {/* Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="editorial-panel p-6 rounded-2xl">
            <h2 className="font-display text-lg font-bold text-ink mb-2.5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accentAmber" />
              The Problem & Operational Need
            </h2>
            <p className="text-sm text-inkSecondary leading-relaxed">{project.problem}</p>
          </div>

          <div className="editorial-panel p-6 rounded-2xl">
            <h2 className="font-display text-lg font-bold text-ink mb-2.5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              The Engineering Solution
            </h2>
            <p className="text-sm text-inkSecondary leading-relaxed">{project.solution}</p>
          </div>
        </div>

        {/* System Architecture SVG Diagram */}
        <ArchitectureDiagram projectId={project.id} />

        {/* System Architecture Section */}
        <div className="editorial-panel p-6 sm:p-8 rounded-2xl">
          <h2 className="font-display text-xl font-bold text-ink mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5 text-accent" aria-hidden="true" />
            System Architecture & Decisions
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

        {/* My Exact Implementation Scope */}
        <div className="editorial-panel p-6 sm:p-8 rounded-2xl">
          <h2 className="font-display text-xl font-bold text-ink mb-4 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-accentAmber" aria-hidden="true" />
            Personally Authored Implementation Scope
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

        {/* External Links & Verification */}
        <div className="pt-8 border-t border-borderSubtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-mono text-inkMuted">
            Verification: {project.verificationStatus}
          </div>
          <div className="flex items-center gap-3">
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
    </div>
  );
};
