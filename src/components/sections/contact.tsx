import { profile } from "@/content/profile";
import type { Dictionary } from "@/i18n/get-dictionary";
import { DownloadIcon, LinkedInIcon } from "@/components/ui/icons";

type ContactProps = {
  dict: Dictionary["contact"];
  rights: string;
};

const secondaryLink =
  "inline-flex items-center gap-2 rounded-sm border border-oro/60 px-5 py-3 text-sm font-semibold text-oro-claro transition-colors hover:border-oro-claro hover:text-white";

export function Contact({ dict, rights }: ContactProps) {
  return (
    <footer id="contact" className="scroll-mt-16 border-t border-oro/30 bg-noche text-white dark:bg-noche-2">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 pb-10 pt-16 sm:pt-24 grid-cols-[minmax(0,1fr)] md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12">
        <h2 className="font-display text-3xl leading-tight text-oro-claro sm:text-[2.125rem]">{dict.title}</h2>
        <div className="min-w-0">
          <p className="max-w-[52ch] text-lg leading-relaxed text-bruma">{dict.text}</p>
          <a
            href={`mailto:${profile.email}`}
            className="font-display mt-6 inline-block text-[clamp(1.05rem,4.7vw,2.25rem)] [overflow-wrap:anywhere] text-white underline decoration-oro/50 decoration-1 underline-offset-8 transition-colors hover:decoration-oro"
          >
            {profile.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.cv} download className={secondaryLink}>
              <DownloadIcon width={18} height={18} />
              {dict.cv}
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={secondaryLink}>
                <LinkedInIcon width={18} height={18} />
                {dict.linkedin}
              </a>
            )}
          </div>
          {dict.cvNote && <p className="mt-3 text-sm text-bruma">{dict.cvNote}</p>}
        </div>
      </div>
      <div className="mx-auto max-w-6xl border-t border-white/10 px-6 py-6 text-sm text-bruma">
        © {new Date().getFullYear()} {profile.name}. {rights}
      </div>
    </footer>
  );
}
