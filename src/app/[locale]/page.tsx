import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Thesis } from "@/components/sections/thesis";
import { Education } from "@/components/sections/education";
import { Certifications } from "@/components/sections/certifications";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";

type PageProps = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-papel focus:px-4 focus:py-2 focus:text-noche"
      >
        {dict.a11y.skipToContent}
      </a>
      <Header locale={locale} nav={dict.nav} a11y={dict.a11y} />
      <main id="main">
        <Hero dict={dict.hero} photoAlt={dict.a11y.photoOf} />
        <About dict={dict.about} />
        <Experience dict={dict.experience} />
        <Thesis dict={dict.thesis} />
        <Education dict={dict.education} />
        <Certifications dict={dict.certifications} />
        <Skills dict={dict.skills} />
      </main>
      <Contact dict={dict.contact} rights={dict.footer.rights} />
    </>
  );
}
