import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { FOOTER_CONFIG } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import { SafeExternalLink } from "./SafeExternalLink";

export function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-14 sm:py-16">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end border-b border-border pb-10">
          <div className="md:col-span-7">
            <p className="font-meta text-xs uppercase text-primary mb-2">
              COLOPHON &amp; CONTACT
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-normal leading-snug text-foreground max-w-xl">
              {FOOTER_CONFIG.colophonTitle}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              {PROFILE.location} ·{" "}
              <SafeExternalLink
                href={`mailto:${PROFILE.email}`}
                className="text-foreground underline decoration-border underline-offset-4 hover:decoration-primary hover:text-primary transition-colors"
              >
                {PROFILE.email}
              </SafeExternalLink>
            </p>
          </div>

          <div className="md:col-span-5 flex flex-wrap md:justify-end gap-2.5">
            <SafeExternalLink
              href="https://github.com/Masseinull"
              className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface-elevated px-3.5 py-2 text-xs font-medium text-foreground hover:border-primary/60 hover:text-primary transition-colors"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </SafeExternalLink>

            <SafeExternalLink
              href="https://www.linkedin.com/in/mharsln/"
              className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface-elevated px-3.5 py-2 text-xs font-medium text-foreground hover:border-primary/60 hover:text-primary transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </SafeExternalLink>

            <SafeExternalLink
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface-elevated px-3.5 py-2 text-xs font-medium text-foreground hover:border-primary/60 hover:text-primary transition-colors"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </SafeExternalLink>

            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3.5 py-2 font-meta text-[11px] uppercase text-muted-foreground hover:border-foreground/40 hover:text-foreground transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-meta text-[11px] text-muted-foreground">
          <p>
            © {year} {PROFILE.firstName} ({PROFILE.preferredName}) {PROFILE.lastName} ·{" "}
            {FOOTER_CONFIG.targetDomain} · @Masseinull · Massein · Masseinal
          </p>
          <p>{FOOTER_CONFIG.builtWithNote}</p>
        </div>
      </div>
    </footer>
  );
}
