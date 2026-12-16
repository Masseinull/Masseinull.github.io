import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import { useTheme } from "@/contexts/ThemeContext";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when pressing Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-background/92 backdrop-blur-md border-b border-border"
          : "bg-background border-b border-border/60"
      }`}
    >
      <div className="editorial-container flex h-16 items-center justify-between gap-4">
        {/* Editorial Monogram Wordmark */}
        <a
          href="#top"
          className="group flex items-baseline gap-2.5 focus-visible:outline-2"
          aria-label={`${PROFILE.preferredName} ${PROFILE.lastName} — Back to top`}
        >
          <span className="font-editorial text-2xl font-medium tracking-tight text-foreground">
            {PROFILE.monogram}
            <span className="text-primary">.</span>
          </span>
          <span className="hidden sm:inline-block font-meta text-[11px] uppercase text-muted-foreground group-hover:text-foreground transition-colors">
            {PROFILE.githubHandle}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`group relative py-1 text-sm transition-colors ${
                  isActive
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="font-meta text-[11px] text-primary/80 mr-1.5">
                  {item.index}
                </span>
                <span>{item.label}</span>
                <span
                  className={`absolute left-0 right-0 -bottom-[1.15rem] h-[2px] bg-primary transition-transform duration-200 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Controls: Theme Switcher + Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to bright mode" : "Switch to dark mode"}
            aria-pressed={theme === "dark"}
            className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span className="font-meta uppercase text-[11px]">Bright</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span className="font-meta uppercase text-[11px]">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-surface-elevated text-foreground hover:border-primary/60"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-border bg-background px-5 py-4 shadow-sm"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-border/70">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3 text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-meta text-xs text-primary">{item.index}</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
