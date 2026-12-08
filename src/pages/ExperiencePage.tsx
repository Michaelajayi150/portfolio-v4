import React from "react";
import { Link } from "react-router-dom";
import { Briefcase, Calendar, Download, MapPin, ExternalLink, ArrowRight } from "lucide-react";
import { EXPERIENCES, Experience } from "../data/experience";
import { PROJECTS } from "../data/projects";

export const ExperiencePage: React.FC = () => {
  return (
    <div className="pt-28 md:pt-36 max-w-4xl mx-auto px-4 sm:px-6 mb-32">
      {/* Page Header */}
      <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-2">
            Career History & Track Record
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink mb-4">
            Professional Experience
          </h1>
          <p className="text-sm sm:text-base text-inkSecondary max-w-2xl leading-relaxed">
            Commercial and collaborative engineering experience across fintech, SaaS, health-tech, e-commerce, and cross-platform mobile systems.
          </p>
        </div>
        <a
          href="/Ajayi-Michael-CV.pdf"
          download="Ajayi-Michael-CV.pdf"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-btnPrimaryBg text-btnPrimaryText text-xs font-mono font-semibold hover:bg-btnPrimaryHover transition-colors w-fit shrink-0"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Download CV (PDF)</span>
        </a>
      </div>

      {/* Experience Timeline */}
      <div className="relative border-l border-borderStrong pl-6 sm:pl-8 space-y-12 ml-2 sm:ml-4">
        {EXPERIENCES.map((exp: Experience) => {
          const associatedProjects = exp.associatedProjectIds
            ? PROJECTS.filter((p) => exp.associatedProjectIds?.includes(p.id))
            : [];

          return (
            <div key={exp.id} className="relative group">
              {/* Timeline Pin Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-canvas border-2 border-accent group-hover:bg-accent transition-colors" />

              <div className="editorial-panel p-6 sm:p-8 rounded-2xl transition-all hover:border-borderStrong">
                {/* Role & Company Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-ink flex flex-wrap items-center gap-2">
                      <span>{exp.role}</span>
                      {exp.isCurrent && (
                        <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-surface2 text-accent border border-borderSubtle font-medium">
                          Current Role
                        </span>
                      )}
                      {exp.isDiscontinued && (
                        <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-chipBg text-chipText border border-chipBorder font-normal">
                          Acquired / Discontinued
                        </span>
                      )}
                    </h2>
                    <div className="flex items-center gap-2 text-sm font-semibold text-accent mt-1">
                      <span>{exp.company}</span>
                      {exp.website && (
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noreferrer"
                          className="text-inkMuted hover:text-accent transition-colors inline-flex items-center"
                          aria-label={`${exp.company} website`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Period & Location Metadata */}
                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 sm:gap-1 text-xs font-mono text-inkMuted">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-accentAmber" aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-inkMuted" aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm text-inkSecondary leading-relaxed mb-6">
                  {exp.summary}
                </p>

                {/* Key Achievements & Responsibilities */}
                <div className="mb-6">
                  <span className="text-xs font-mono uppercase text-inkMuted block mb-2.5 font-semibold">
                    Core Work & Implementation Scope:
                  </span>
                  <ul className="space-y-2.5">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-inkSecondary leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills Chips */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-mono px-2.5 py-1 rounded-full bg-chipBg text-chipText border border-chipBorder"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Associated Project Case Studies */}
                {associatedProjects.length > 0 && (
                  <div className="pt-4 border-t border-borderSubtle">
                    <span className="text-xs font-mono text-inkMuted block mb-2.5 uppercase">
                      Associated Project Case Studies:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {associatedProjects.map((p) => (
                        <Link
                          key={p.id}
                          to={`/projects/${p.id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface2 hover:border-borderStrong text-xs font-mono text-ink hover:text-accent border border-borderSubtle transition-all"
                        >
                          <Briefcase className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                          <span>{p.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Education & Verified Credentials */}
      <div className="mt-16 pt-12 border-t border-borderSubtle">
        <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-2">
          Education & Certifications
        </span>
        <div className="editorial-panel p-6 sm:p-8 rounded-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">
                Bachelor of Technology (B.Tech) in Computer Science
              </h2>
              <p className="text-sm text-inkSecondary mt-0.5">
                Federal University of Technology Akure (FUTA)
              </p>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-chipBg text-chipText border border-chipBorder w-fit">
              CGPA: 4.13 / 5.0 (Second Class Upper)
            </span>
          </div>
          <div className="flex flex-wrap gap-2 pt-4 border-t border-borderSubtle">
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-surface2 text-inkSecondary border border-borderSubtle">
              Frontend Development Finalist — HNGi9 Internship
            </span>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-surface2 text-inkSecondary border border-borderSubtle">
              JavaScript Algorithms and Data Structures — FreeCodeCamp
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
