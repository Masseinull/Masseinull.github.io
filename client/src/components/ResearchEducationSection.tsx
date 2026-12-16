import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { COURSEWORK, EDUCATION, RESEARCH } from "@/data/experience";
import { SafeExternalLink } from "./SafeExternalLink";

export function ResearchEducationSection() {
  return (
    <section id="research" className="border-b border-border bg-card/40 py-16 sm:py-22">
      <div className="editorial-container">
        <div className="border-b border-border pb-6 mb-10">
          <p className="font-meta text-xs uppercase text-primary mb-2">
            03 / ACADEMIC MONOGRAPH
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
            Research &amp; <span className="italic">Education</span>
          </h2>
        </div>

        {/* Research Theses */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 mb-12">
          {RESEARCH.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-sm border border-border bg-surface-elevated p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-meta text-[11px] uppercase text-primary bg-accent px-2.5 py-0.5 rounded-sm">
                    {item.badge}
                  </span>
                  <span className="font-meta text-xs text-muted-foreground">
                    {item.period}
                  </span>
                </div>

                <p className="font-meta text-[11px] uppercase text-muted-foreground">
                  {item.role}
                </p>
                <h3 className="mt-1 font-editorial text-2xl font-normal text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                  {item.institution} · {item.supervisor}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-muted-foreground list-disc pl-4 marker:text-primary/70">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

              {item.linkUrl && (
                <div className="mt-6 pt-4 border-t border-border">
                  <SafeExternalLink
                    href={item.linkUrl}
                    className="inline-flex items-center gap-1.5 font-meta text-xs uppercase text-primary hover:underline underline-offset-4"
                  >
                    <span>{item.linkLabel ?? "View Research Link"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </SafeExternalLink>
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Education Degrees + Coursework */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h3 className="font-meta text-xs uppercase text-muted-foreground mb-4 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Academic Degrees</span>
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-sm border border-border bg-surface-elevated p-5"
                >
                  <p className="font-meta text-[11px] text-muted-foreground">
                    {edu.period}
                  </p>
                  <h4 className="mt-1.5 font-editorial text-xl text-foreground">
                    {edu.degree}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-foreground/85">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-muted-foreground">{edu.location}</p>

                  <div className="mt-4 pt-3 border-t border-border flex flex-col gap-1">
                    <span className="font-meta text-xs text-primary font-medium">
                      GPA: {edu.gpa}
                    </span>
                    <span className="text-xs text-muted-foreground">{edu.notes}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-meta text-xs uppercase text-muted-foreground mb-4">
              Selected Coursework
            </h3>
            <div className="rounded-sm border border-border bg-surface-elevated p-5">
              <ul className="space-y-2.5">
                {COURSEWORK.map((course) => (
                  <li
                    key={course}
                    className="flex items-start gap-2.5 text-sm text-foreground/90"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
