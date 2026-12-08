import React from "react";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-borderSubtle bg-footerBg py-12 px-4 md:px-8 mt-16 transition-colors duration-200">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="font-display font-bold tracking-tight text-ink">AJAYI MICHAEL</span>
            <span className="text-xs text-inkSecondary">/ Software Engineer</span>
          </div>
          <p className="text-xs text-inkMuted mt-1 font-mono">
            Full-Stack Product Engineering · Mobile Architecture · Applied AI
          </p>
        </div>

        {/* Social / Direct Action Links */}
        <div className="flex items-center gap-5 text-xs font-mono">
          <a
            href="https://github.com/Michaelajayi150"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-inkSecondary hover:text-accent transition-colors"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/ajayi-michael-692bb6203/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-inkSecondary hover:text-accent transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href="mailto:ajayimichael150@gmail.com"
            className="flex items-center gap-1.5 text-inkSecondary hover:text-accent transition-colors"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Email</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-borderSubtle flex flex-col sm:flex-row items-center justify-between text-xs text-inkMuted font-mono gap-2">
        <span>© {new Date().getFullYear()} Ajayi Michael. All rights reserved.</span>
        <span>Evidence-Backed Engineering Architecture · Built with React & Vite</span>
      </div>
    </footer>
  );
};
