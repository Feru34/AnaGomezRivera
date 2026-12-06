import Image from "next/image";
import { certificateImage } from "@/content/profile";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Section } from "@/components/ui/section";

/** The first item (the tax law diploma) is the one with a scanned certificate. */
export function Certifications({ dict }: { dict: Dictionary["certifications"] }) {
  return (
    <Section id="certifications" title={dict.title}>
      <ul className="divide-y divide-marino/10 dark:divide-white/10">
        {dict.items.map((item, index) => (
          <li
            key={item.name}
            className={`grid gap-6 py-7 first:pt-0 last:pb-0 ${index === 0 ? "md:grid-cols-[minmax(0,1fr)_15rem]" : ""}`}
          >
            <div className="max-w-[60ch]">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-xl text-tinta dark:text-white">{item.name}</h3>
                {item.date && (
                  <p className="text-sm tabular-nums text-niebla dark:text-bruma">{item.date}</p>
                )}
              </div>
              <p className="mt-1 text-niebla dark:text-bruma">{item.issuer}</p>
              <p className="mt-2 leading-relaxed">{item.detail}</p>
            </div>
            {index === 0 && (
              <a
                href={certificateImage.src}
                target="_blank"
                rel="noopener noreferrer"
                className="group block self-start"
              >
                <Image
                  src={certificateImage.src}
                  alt={`${dict.viewCertificate}: ${item.name}`}
                  width={certificateImage.width}
                  height={certificateImage.height}
                  sizes="240px"
                  className="w-full rounded-sm border border-marino/15 shadow-sm transition-colors group-hover:border-oro dark:border-white/15"
                />
                <span className="mt-2 inline-block text-sm font-medium text-oro-oscuro underline decoration-oro/50 underline-offset-4 group-hover:decoration-oro dark:text-oro-claro">
                  {dict.viewCertificate}
                </span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
