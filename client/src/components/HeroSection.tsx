import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Check, Copy, FileText, Github, Linkedin, Mail } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/data/profile";
import { SafeExternalLink } from "./SafeExternalLink";

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success(`Copied ${PROFILE.email}`);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.info(`Email: ${PROFILE.email}`);
    }
  };

  return (
    <section id="top" className="border-b border-border py-14 sm:py-20 lg:py-24">
      <div className="editorial-container">
        {/* Top Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4"
        >
          <p className="font-meta text-[11px] sm:text-xs uppercase text-muted-foreground">
            {PROFILE.eyebrow}
          </p>
          <span className="font-meta text-[11px] uppercase text-primary">
            {PROFILE.domain}
          </span>
        </motion.div>

        {/* Asymmetric 12-column Editorial Spread */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Column: Primary Identity & Positioning (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="lg:col-span-7"
          >
            <p className="font-meta text-xs uppercase text-primary mb-3">
              {PROFILE.roleTitle}
            </p>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.06] tracking-tight text-foreground">
              {PROFILE.firstName}{" "}
              <span className="italic text-primary">({PROFILE.preferredName})</span>{" "}
              {PROFILE.lastName}
            </h1>

            <p className="mt-5 font-editorial text-xl sm:text-2xl leading-snug text-foreground/90">
              {PROFILE.headlineLead}{" "}
              <span className="italic text-muted-foreground">{PROFILE.headlineEmphasis}</span>
            </p>

            <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-muted-foreground">
              {PROFILE.bio}
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-92"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <SafeExternalLink
                href="https://github.com/Masseinull"
                className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </SafeExternalLink>

              <SafeExternalLink
                href="https://www.linkedin.com/in/mharsln/"
                className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </SafeExternalLink>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-sm border border-border bg-transparent px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
                title="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span className="text-foreground">Copied</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">{PROFILE.email}</span>
                    <span className="sm:hidden">Copy Email</span>
                    <Copy className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </>
                )}
              </button>

              {PROFILE.cvDownloadUrl && (
                <SafeExternalLink
                  href={PROFILE.cvDownloadUrl}
                  className="inline-flex items-center gap-2 rounded-sm border border-border bg-transparent px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>CV (PDF)</span>
                </SafeExternalLink>
              )}
            </div>
          </motion.div>

          {/* Right Column: Swiss Dossier Metadata Ledger (5 cols) */}
          <motion.aside
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            aria-label="Profile dossier summary"
            className="lg:col-span-5 rounded-sm border border-border bg-card/70 p-6 sm:p-7"
          >
            <div className="flex items-center gap-4 border-b border-border pb-4 mb-4">
              {PROFILE.portraitUrl && (
                <div className="h-[74px] w-[74px] sm:h-[82px] sm:w-[82px] shrink-0 overflow-hidden rounded-sm border border-border bg-muted">
                  <img
                    src={PROFILE.portraitUrl}
                    alt={PROFILE.portraitAlt}
                    width={164}
                    height={164}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <span className="block font-meta text-[10.5px] uppercase text-muted-foreground">
                  DOSSIER · INDEX
                </span>
                <p className="mt-0.5 font-editorial text-lg leading-snug text-foreground truncate">
                  {PROFILE.preferredName} {PROFILE.lastName}
                </p>
                {PROFILE.status.active && (
                  <span className="mt-1.5 inline-flex items-center gap-2 font-meta text-[11px] text-foreground">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                    </span>
                    <span>Active Co-op</span>
                  </span>
                )}
              </div>
            </div>

            <dl className="divide-y divide-border/80">
              {PROFILE.dossier.map((item) => (
                <div key={item.label} className="py-3.5 first:pt-1 last:pb-1">
                  <dt className="font-meta text-[11px] uppercase text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">
                    {item.value}
                  </dd>
                  {item.detail && (
                    <dd className="mt-0.5 text-xs text-muted-foreground">
                      {item.detail}
                    </dd>
                  )}
                </div>
              ))}
            </dl>

            <div className="mt-5 border-t border-border pt-3.5">
              <p className="font-meta text-[11px] text-muted-foreground leading-relaxed">
                {PROFILE.status.label}
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
