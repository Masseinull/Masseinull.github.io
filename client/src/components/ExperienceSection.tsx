import { motion } from "framer-motion";
import { EXPERIENCES } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-border py-16 sm:py-22">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <p className="font-meta text-xs uppercase text-primary mb-2">
              02 / EXPERIENCE
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              Industry &amp; <span className="italic">Teaching</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Production LLM integration engineering alongside five years of computer science teaching assistantships across systems, algorithms, and cryptography.
            </p>
          </div>

          {/* Right Editorial Timeline */}
          <div className="lg:col-span-8 divide-y divide-border border-t border-border lg:border-t-0">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={`${exp.organization}-${exp.role}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="py-7 first:pt-7 lg:first:pt-0 last:pb-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-meta text-[11px] uppercase px-2 py-0.5 rounded-sm border border-border bg-card text-foreground">
                    {exp.type}
                  </span>
                  <span className="font-meta text-xs text-muted-foreground">
                    {exp.period}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl font-normal text-foreground">
                  {exp.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-primary">
                  {exp.organization}{" "}
                  <span className="text-muted-foreground font-normal">
                    · {exp.location}
                  </span>
                </p>

                <ul className="mt-4 space-y-2 text-sm text-muted-foreground list-disc pl-4 marker:text-primary/70">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
