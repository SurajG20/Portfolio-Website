import ThemeToggle from "./ui/theme-toggle";
import { personalInfo } from "@/lib/data";
import {
  ArrowUpRight01Icon,
  Cancel01Icon,
  DocumentAttachmentIcon,
  Menu01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { label: "Projects", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
] as const;

export default function GlassHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="w-full border-b border-border bg-background/75 text-foreground backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 md:px-8">
        <a
          className="group flex min-h-11 items-center gap-2.5 font-display text-sm font-semibold tracking-wide"
          href="/"
        >
          <span
            className="h-3 w-3 shrink-0 rounded-[4px] bg-gradient-to-br from-accent to-accent-2 transition-transform duration-300 group-hover:rotate-45"
            aria-hidden="true"
          />
          <span>{personalInfo.name}</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex min-h-11 items-center px-1.5 text-muted-foreground transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 text-foreground">
          <a
            href={personalInfo.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-10 items-center gap-2 rounded-lg border border-border bg-panel/60 px-3 text-sm font-semibold text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:inline-flex"
          >
            <HugeiconsIcon
              icon={DocumentAttachmentIcon}
              className="h-4 w-4"
              strokeWidth={2}
              aria-hidden="true"
            />
            Resume
          </a>
          <ThemeToggle />

          {/* Mobile Menu Button */}
          <button
            type="button"
            ref={menuButton}
            className="inline-flex h-11 w-11 items-center justify-center text-foreground lg:hidden"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            <HugeiconsIcon
              icon={isMenuOpen ? Cancel01Icon : Menu01Icon}
              size={20}
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        className={`grid bg-panel transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:hidden ${
          isMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-0 px-6 py-4 font-display text-2xl font-semibold">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-14 items-center border-b border-border text-foreground transition-transform hover:translate-x-2 hover:text-accent"
                onClick={toggleMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              href={personalInfo.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-between border-b border-border text-foreground transition-transform hover:translate-x-2"
              onClick={toggleMenu}
            >
              <span>Resume</span>
              <span className="flex items-center gap-1.5 rounded-md bg-accent px-2.5 py-1.5 font-sans text-xs font-bold tracking-normal text-white">
                PDF
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  className="h-3.5 w-3.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
