import type { Dictionary } from "@/i18n/get-dictionary";
import { Section } from "@/components/ui/section";

export function About({ dict }: { dict: Dictionary["about"] }) {
  const [lead, ...rest] = dict.paragraphs;
  return (
    <Section id="about" title={dict.title}>
      <div className="max-w-[64ch] space-y-5">
        <p className="text-xl leading-relaxed text-marino dark:text-white">{lead}</p>
        {rest.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="text-[1.0625rem] leading-relaxed text-tinta/90 dark:text-[#dfe5ee]">
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}
