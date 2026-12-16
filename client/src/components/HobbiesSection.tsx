import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Film,
  Gamepad2,
  Music,
  PenLine,
  Trophy,
} from "lucide-react";
import { HOBBIES, HOBBIES_SECTION, type HobbyIconName } from "@/data/hobbies";
import { SafeExternalLink } from "./SafeExternalLink";

const ICON_MAP: Record<HobbyIconName, typeof Film> = {
  film: Film,
  trophy: Trophy,
  book: BookOpen,
  music: Music,
  gamepad: Gamepad2,
  compass: Compass,
};

export function HobbiesSection() {
  const hasPlaceholders = HOBBIES.some((card) => card.isPlaceholder);

  return (
    <section id="hobbies" className="border-b border-border bg-card/35 py-16 sm:py-22">
      <div className="editorial-container">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-border pb-6 mb-10">
          <div>
            <p className="font-meta text-xs uppercase text-primary mb-2">
              {HOBBIES_SECTION.eyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              {HOBBIES_SECTION.heading}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground leading-relaxed">
              {HOBBIES_SECTION.intro}
            </p>
          </div>

          {hasPlaceholders && (
            <div className="inline-flex items-center gap-2 self-start md:self-auto rounded-sm border border-dashed border-primary/50 bg-accent/60 px-3 py-1.5 font-meta text-[11px] text-accent-foreground">
              <PenLine className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Editable corner · client/src/data/hobbies.ts</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HOBBIES.map((card, idx) => {
            const Icon = ICON_MAP[card.icon] ?? Compass;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.16) }}
                className={`flex flex-col justify-between rounded-sm p-6 transition-colors ${
                  card.isPlaceholder
                    ? "border border-dashed border-border bg-surface-elevated/75 hover:border-primary/50"
                    : "border border-border bg-surface-elevated hover:border-primary/55"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-2 font-meta text-[11px] uppercase text-primary">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{card.category}</span>
                    </span>
                    <span className="font-meta text-[11px] text-muted-foreground">
                      {card.index}
                    </span>
                  </div>

                  <h3 className="font-editorial text-xl text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-border/80 pt-4">
                    {card.items.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className={`flex items-start gap-2 text-xs sm:text-[13px] ${
                          card.isPlaceholder
                            ? "text-muted-foreground/85 italic"
                            : "text-foreground/90"
                        }`}
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-3 border-t border-border/70 flex items-center justify-between">
                  {card.linkUrl ? (
                    <SafeExternalLink
                      href={card.linkUrl}
                      className="inline-flex items-center gap-1 font-meta text-[11px] uppercase text-primary hover:underline underline-offset-4"
                    >
                      <span>{card.linkLabel ?? "Explore"}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </SafeExternalLink>
                  ) : card.isPlaceholder ? (
                    <span className="font-meta text-[10.5px] uppercase text-muted-foreground">
                      Template · Ready to personalize
                    </span>
                  ) : (
                    <span className="font-meta text-[10.5px] uppercase text-muted-foreground">
                      Personal Pick
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
