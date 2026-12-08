import React from "react";
import { ArrowUpRight, ShieldCheck, GitPullRequest, Award } from "lucide-react";
import { CONTRIBUTIONS } from "../data/projects";

export const Contributions: React.FC = () => {
  return (
    <div className="pt-28 md:pt-36 max-w-4xl mx-auto px-4 sm:px-6 mb-32">
      {/* Header */}
      <div className="mb-12">
        <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-2">
          Public Proof
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink mb-4">
          Contributions & Technical Milestones
        </h1>
        <p className="text-sm sm:text-base text-inkSecondary max-w-2xl leading-relaxed">
          Verifiable open-source participation, external pull requests, and competitive engineering milestones.
        </p>
      </div>

      {/* Featured Open-Source Spotlight: ODK Central */}
      <div className="space-y-8">
        {CONTRIBUTIONS.map((item) => (
          <div key={item.id} className="editorial-panel p-6 sm:p-8 rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <GitPullRequest className="w-4 h-4 text-accent" aria-hidden="true" />
                <span className="text-xs font-mono font-semibold text-ink">{item.project}</span>
              </div>
              <span className="text-xs font-mono text-inkMuted">{item.date}</span>
            </div>

            <h2 className="font-display text-2xl font-bold text-ink mb-2">
              {item.title}
            </h2>
            <p className="text-sm text-inkSecondary leading-relaxed mb-6">
              {item.summary}
            </p>

            <div className="space-y-4 text-sm leading-relaxed">
              <div className="p-4 rounded-xl bg-surface2 border border-borderSubtle">
                <span className="text-xs text-accent font-mono font-semibold block mb-1">
                  Technical Problem & Proposed Solution:
                </span>
                <p className="text-inkSecondary">{item.technicalDetails}</p>
              </div>

              <div className="p-4 rounded-xl bg-surface2 border border-borderSubtle">
                <span className="text-xs text-accentAmber font-mono font-semibold block mb-1">
                  Code Review Experience & Lessons Learned:
                </span>
                <p className="text-inkSecondary">{item.lessonsLearned}</p>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-borderSubtle flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs font-mono text-inkMuted">Status: {item.status}</span>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-btnPrimaryBg text-btnPrimaryText text-xs font-semibold hover:bg-btnPrimaryHover transition-colors"
              >
                <span>Inspect PR #1346 on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}

        {/* HNG & Accelerator Achievements */}
        <div className="editorial-panel p-6 sm:p-8 rounded-2xl">
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-4 h-4 text-accentAmber" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-ink">
              HNG Accelerator & Engineering Sprints
            </h2>
          </div>
          <p className="text-sm text-inkSecondary leading-relaxed mb-4">
            Participated in intensive fast-paced sprints under the HNG Internship accelerator program. Delivered production-tested features across team repositories under aggressive multi-week release deadlines, working alongside multidisciplinary engineering cohorts.
          </p>
          <div className="flex items-center gap-2 text-xs font-mono text-inkMuted">
            <ShieldCheck className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>Verified GitHub Org Membership: @hngi</span>
          </div>
        </div>
      </div>
    </div>
  );
};
