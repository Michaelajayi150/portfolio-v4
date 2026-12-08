import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, FolderKanban } from "lucide-react";

export const NotFound: React.FC = () => {
  return (
    <div className="pt-36 pb-20 max-w-3xl mx-auto px-5 sm:px-8 text-center">
      <div className="editorial-panel rounded-3xl p-10 sm:p-14">
        <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-3 font-semibold">
          Error 404 // Route Not Found
        </span>
        <h1 className="font-display text-4xl sm:text-6xl font-bold text-ink tracking-tight mb-4">
          PAGE NOT FOUND.
        </h1>
        <p className="text-sm sm:text-base text-inkSecondary max-w-md mx-auto leading-relaxed mb-8">
          The route you requested does not exist or has been moved. Return to the overview or browse the engineering archive.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-btnPrimaryBg text-btnPrimaryText text-xs font-mono font-semibold hover:bg-btnPrimaryHover transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Overview</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface2 text-ink border border-borderSubtle text-xs font-mono font-medium hover:border-borderStrong hover:text-accent transition-colors"
          >
            <FolderKanban className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Browse Projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
