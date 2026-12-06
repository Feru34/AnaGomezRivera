import type { Dictionary } from "@/i18n/get-dictionary";

/** The thesis gets its own night-blue band: it is the most distinctive item in the profile. */
export function Thesis({ dict }: { dict: Dictionary["thesis"] }) {
  return (
    <section id="thesis" className="scroll-mt-16 bg-noche text-white dark:bg-noche-2">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-16 sm:py-24 grid-cols-[minmax(0,1fr)] md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12">
        <h2 className="font-display text-3xl leading-tight text-oro-claro sm:text-[2.125rem] md:sticky md:top-24 md:self-start">
          {dict.title}
        </h2>
        <div className="min-w-0">
          <p className="text-sm text-bruma">{dict.term}</p>
          <blockquote className="font-display mt-4 max-w-[30ch] text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.25]">
            {dict.question}
          </blockquote>
          <div aria-hidden className="my-8 h-px w-16 bg-oro" />
          <p className="max-w-[60ch] text-lg font-medium text-oro-claro">{dict.topic}</p>
          <p className="mt-3 max-w-[62ch] leading-relaxed text-bruma">{dict.summary}</p>
        </div>
      </div>
    </section>
  );
}
