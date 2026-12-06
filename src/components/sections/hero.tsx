import Image from "next/image";
import { profile } from "@/content/profile";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LineArt } from "@/components/ui/line-art";
import { DownloadIcon, MailIcon, MapPinIcon } from "@/components/ui/icons";

type HeroProps = {
  dict: Dictionary["hero"];
  photoAlt: string;
};

export function Hero({ dict, photoAlt }: HeroProps) {
  return (
    <section
      className="relative overflow-hidden bg-noche pt-16 text-white"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 60% 70% at 72% 85%, rgb(198 161 91 / 0.10), transparent 70%), linear-gradient(180deg, #0c1b33 0%, #0a1629 100%)",
      }}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-end gap-10 px-6 pt-12 sm:pt-20 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
        <div className="order-2 md:order-1">
          <h1 className="font-display text-[clamp(2.75rem,7.5vw,5.5rem)] leading-[1.02] tracking-[0.01em]">
            <span className="block">Ana María</span>
            <span className="block">Gómez Rivera</span>
          </h1>
          <p className="mt-6 max-w-[40ch] text-lg text-oro-claro sm:text-xl">{dict.role}</p>
          <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-bruma sm:text-lg">{dict.intro}</p>
          <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-bruma">
            <MapPinIcon width={16} height={16} />
            {dict.location}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-sm bg-oro px-5 py-3 text-sm font-semibold text-noche transition-colors hover:bg-oro-claro"
            >
              <DownloadIcon width={18} height={18} />
              {dict.ctaCv}
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-sm border border-oro/60 px-5 py-3 text-sm font-semibold text-oro-claro transition-colors hover:border-oro-claro hover:text-white"
            >
              <MailIcon width={18} height={18} />
              {dict.ctaContact}
            </a>
          </div>
        </div>

        {/* Arched frame: echoes the portico of the line art */}
        <div className="order-1 justify-self-start md:order-2 md:justify-self-end">
          <div className="w-40 rounded-t-full border border-oro/70 p-1.5 sm:w-52 md:w-64">
            <Image
              src={profile.photo.src}
              alt={photoAlt}
              width={profile.photo.width}
              height={profile.photo.height}
              priority
              sizes="(max-width: 640px) 160px, (max-width: 768px) 208px, 256px"
              className="aspect-[3/4] w-full rounded-t-full object-cover object-[50%_30%]"
            />
          </div>
        </div>
      </div>

      <LineArt className="mt-6 block h-[150px] w-full sm:mt-2 sm:h-auto" />
    </section>
  );
}
