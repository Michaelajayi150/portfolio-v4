import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center mt-16 mb-8"
    >
      <div className="editorial-panel rounded-3xl p-8 sm:p-14 relative overflow-hidden">
        <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-3 font-semibold">
          Initiate Collaboration
        </span>
        <h2
          id="contact-heading"
          className="font-display text-3xl sm:text-5xl font-bold text-ink tracking-tight mb-4"
        >
          LET’S BUILD SOMETHING RESILIENT.
        </h2>
        <p className="max-w-xl mx-auto text-sm sm:text-base text-inkSecondary leading-relaxed mb-8">
          Whether you are an engineering team looking for a software engineer to execute on mobile, full-stack, or applied AI products, let’s discuss how I can contribute.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:ajayimichael150@gmail.com"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-btnPrimaryBg text-btnPrimaryText text-xs font-mono font-semibold hover:bg-btnPrimaryHover transition-all duration-200"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>ajayimichael150@gmail.com</span>
          </a>
          <a
            href="https://github.com/Michaelajayi150"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-surface2 text-ink border border-borderSubtle text-xs font-mono font-medium hover:border-borderStrong hover:text-accent transition-colors"
          >
            <span>Inspect GitHub Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
