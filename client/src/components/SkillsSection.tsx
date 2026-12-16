import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/experience";

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-border py-16 sm:py-22">
      <div className="editorial-container">
        <div className="border-b border-border pb-6 mb-10">
          <p className="font-meta text-xs uppercase text-primary mb-2">
            04 / CAPABILITIES
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
            Technical <span className="italic">Stack</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-sm border border-border bg-surface-elevated p-6"
            >
              <div className="flex items-baseline justify-between border-b border-border pb-3 mb-4">
                <h3 className="font-editorial text-xl text-foreground">
                  {group.title}
                </h3>
                <span className="font-meta text-xs text-primary">{group.index}</span>
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground mb-5">
                {group.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-sm border border-border bg-card px-2.5 py-1 font-meta text-[11px] text-foreground transition-colors hover:border-primary/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
