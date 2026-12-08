import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck, Filter } from "lucide-react";
import { PROJECTS, Project, ProjectCategory } from "../data/projects";

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: "all", label: "All Work" },
    { id: "featured", label: "Featured" },
    { id: "mobile", label: "Mobile Applications" },
    { id: "fullstack", label: "Full-Stack Systems" },
    { id: "ai", label: "AI & Intelligent Systems" },
    { id: "web-ecommerce", label: "Web & E-Commerce" },
    { id: "professional", label: "Client & Professional" },
    { id: "experiments", label: "Experiments" },
  ];

  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  return (
    <div className="pt-28 md:pt-36 max-w-5xl mx-auto px-4 sm:px-6 mb-24">
      {/* Header */}
      <div className="mb-12">
        <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-2">
          Engineering Archive
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink mb-4">
          Software Projects & Architectures
        </h1>
        <p className="text-sm sm:text-base text-inkSecondary max-w-2xl leading-relaxed">
          Comprehensive project case studies covering commercial client systems, full-stack monorepos, cross-platform mobile apps, deterministic forensic engines, and applied AI.
        </p>

        {/* Filter Bar */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2 mt-8 pt-4 border-t border-borderSubtle"
        >
          <span className="text-xs font-mono text-inkMuted flex items-center gap-1.5 mr-2">
            <Filter className="w-3.5 h-3.5" aria-hidden="true" />
            FILTER:
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={activeCategory === cat.id}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                activeCategory === cat.id
                  ? "bg-btnPrimaryBg text-btnPrimaryText font-semibold shadow-sm"
                  : "bg-surface text-inkSecondary hover:text-ink border border-borderSubtle hover:border-borderStrong"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project: Project) => (
          <div
            key={project.id}
            className={`editorial-panel editorial-panel-hover rounded-2xl p-6 md:p-8 flex flex-col justify-between ${
              project.isFlagship ? "border-accent/50" : ""
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-surface2 text-accent border border-borderSubtle font-medium">
                  {project.isFlagship ? "FLAGSHIP // " : ""}
                  {project.role}
                </span>
                <span className="text-xs font-mono text-inkMuted">{project.timeline}</span>
              </div>

              <h2 className="font-display text-2xl font-bold text-ink mb-1.5">
                {project.title}
              </h2>
              {project.company && (
                <span className="text-xs font-mono text-accentAmber block mb-2 font-medium">
                  At {project.company}
                </span>
              )}
              <p className="text-xs font-mono text-accent mb-3 font-medium">
                {project.tagline}
              </p>
              <p className="text-sm text-inkSecondary leading-relaxed mb-6">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2.5 py-0.5 rounded bg-chipBg text-chipText border border-chipBorder"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-borderSubtle flex items-center justify-between gap-2">
              <span className="text-xs font-mono text-inkMuted flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                {project.verificationStatus}
              </span>
              <Link
                to={`/projects/${project.id}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-accent transition-colors"
              >
                <span>Read Full Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
