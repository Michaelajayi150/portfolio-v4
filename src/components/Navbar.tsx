import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Overview", path: "/" },
    { label: "Experience", path: "/experience" },
    { label: "Projects", path: "/projects" },
    { label: "Contributions", path: "/contributions" },
  ];

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-4 md:py-6 transition-all duration-300">
      <div
        className={`w-full max-w-6xl rounded-full border transition-all duration-300 px-5 md:px-7 py-3 flex items-center justify-between backdrop-blur-xl ${
          isScrolled
            ? "bg-surface/95 border-borderStrong shadow-lg"
            : "bg-surface/90 border-borderSubtle shadow-sm"
        }`}
      >
        {/* Brand / Identity */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-accent" />
          </div>
          <span className="font-display font-bold tracking-tight text-sm md:text-base text-ink group-hover:text-accent transition-colors">
            AJAYI MICHAEL
          </span>
          <span className="hidden lg:inline-block text-xs font-mono px-2.5 py-0.5 rounded-full bg-chipBg text-chipText border border-chipBorder">
            Full-Stack & Mobile
          </span>
        </Link>

        {/* Desktop Navigation with Active Pill */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 bg-surface2 border border-borderSubtle p-1.5 rounded-full"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              aria-current={isActive(link.path) ? "page" : undefined}
              className={`relative px-4 py-1.5 text-xs font-mono transition-all duration-200 rounded-full ${
                isActive(link.path)
                  ? "bg-btnPrimaryBg text-btnPrimaryText font-semibold shadow-sm"
                  : "text-inkSecondary hover:text-ink hover:bg-surface"
              }`}
            >
              {link.label}
              {isActive(link.path) && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accentRose" />
              )}
            </Link>
          ))}
        </nav>

        {/* Theme Toggle, Action Button & Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={theme === "light"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface2 border border-borderSubtle text-ink hover:border-borderStrong hover:text-accent transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-semibold rounded-full bg-btnPrimaryBg text-btnPrimaryText hover:bg-btnPrimaryHover transition-all duration-200"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full bg-surface2 border border-borderSubtle text-ink hover:border-borderStrong"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-24 bg-surface border border-borderStrong backdrop-blur-2xl rounded-2xl p-5 shadow-2xl flex flex-col gap-2 z-50">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-3 rounded-xl text-sm font-mono transition-colors flex items-center justify-between ${
                isActive(link.path)
                  ? "bg-surface2 text-ink font-semibold border border-borderSubtle"
                  : "text-inkSecondary hover:text-ink hover:bg-surface2"
              }`}
            >
              <span>{link.label}</span>
              {isActive(link.path) && <span className="w-2 h-2 rounded-full bg-accentRose" />}
            </Link>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-3 flex items-center justify-between px-4 py-3 rounded-xl text-sm font-mono bg-btnPrimaryBg text-btnPrimaryText font-semibold"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
};
