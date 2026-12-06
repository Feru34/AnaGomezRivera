import type { Dictionary } from "@/i18n/get-dictionary";
import { Section } from "@/components/ui/section";

export function Experience({ dict }: { dict: Dictionary["experience"] }) {
  return (
    <Section id="experience" title={dict.title}>
      <div className="space-y-12">
        {dict.items.map((item) => (
          <article key={item.org} className="max-w-[68ch]">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-display text-2xl text-tinta dark:text-white">{item.org}</h3>
              <p className="text-sm tabular-nums text-niebla dark:text-bruma">{item.dates}</p>
            </div>
            <p className="mt-1 text-niebla dark:text-bruma">
              {item.institution}, {item.place}
            </p>
            <p className="mt-1 font-medium text-oro-oscuro dark:text-oro-claro">{item.role}</p>
            <ul className="mt-5 space-y-3">
              {item.bullets.map((bullet) => (
                <li key={bullet.slice(0, 24)} className="relative pl-6 leading-relaxed">
                  <span aria-hidden className="absolute left-0.5 top-[0.6em] h-1.5 w-1.5 rotate-45 bg-oro" />
                  {bullet}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
