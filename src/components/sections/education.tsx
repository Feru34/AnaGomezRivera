import type { Dictionary } from "@/i18n/get-dictionary";
import { Section } from "@/components/ui/section";

/** Reverse-chronological timeline: the content really is a sequence. */
export function Education({ dict }: { dict: Dictionary["education"] }) {
  return (
    <Section id="education" title={dict.title}>
      <ol className="ml-1.5 max-w-[68ch] space-y-10 border-l border-oro/60">
        {dict.items.map((item) => (
          <li key={item.org} className="relative pl-8">
            <span
              aria-hidden
              className="absolute -left-[7px] top-2 h-3 w-3 rounded-full border border-oro bg-papel dark:bg-noche"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-display text-xl text-tinta dark:text-white">{item.title}</h3>
              <p className="text-sm tabular-nums text-niebla dark:text-bruma">{item.dates}</p>
            </div>
            <p className="mt-1 text-niebla dark:text-bruma">
              {item.org}
              {item.place && `, ${item.place}`}
            </p>
            {item.details.length > 0 && (
              <ul className="mt-3 space-y-1.5 leading-relaxed">
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
