import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

/**
 * Marginal-heading layout, like the margin notes of a legal brief:
 * the title sits in a narrow left column (sticky on desktop), content on the right.
 */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-marino/10 dark:border-white/10">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-16 sm:py-20 grid-cols-[minmax(0,1fr)] md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12">
        <h2 className="font-display text-3xl leading-tight text-marino sm:text-[2.125rem] md:sticky md:top-24 md:self-start dark:text-oro-claro">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
