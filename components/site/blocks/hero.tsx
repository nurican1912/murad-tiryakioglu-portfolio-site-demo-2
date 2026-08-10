// Sunucu bileşeni — yalnızca portre kutusu tarayıcı adası.
import Link from "next/link";
import { FileText } from "lucide-react";
import { HeroPortrait } from "@/components/site/blocks/hero-portrait";
import { AcademicProfileButtons } from "@/components/site/shared/academic-profiles";
import { Reveal } from "@/components/site/shared/reveal";
import { routeFor } from "@/data/site-v2";
import { getProfile, getTexts } from "@/lib/content";
import type { Locale } from "@/data/types";

export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTexts(locale);
  const profile = await getProfile();
  return (
    <section className="relative min-h-screen border-b border-ink/15 pb-16 pt-28 sm:pt-36">
      <div className="pointer-events-none absolute -right-44 top-16 size-[34rem] rounded-full border border-rust/15" />
      <div className="container-editorial relative">
        <div className="grid grid-cols-12 gap-x-4 gap-y-8">
          <div className="col-span-12 border-b border-ink/15 pb-4 lg:col-span-8">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-rust">
              {profile.title[locale]}
            </span>
          </div>

          <HeroPortrait
            src={profile.portrait}
            alt={t.portraitAlt}
            caption={profile.institution[locale]}
          />

          <Reveal className="col-span-12 mt-2 lg:col-span-9 lg:mt-10">
            <h1 className="font-display text-[clamp(4.5rem,10vw,9.5rem)] font-medium leading-[0.76] tracking-[-0.055em]">
              <span className="block">Murad</span>
              <span className="block lg:ml-[8%]">Tiryakioğlu</span>
            </h1>
          </Reveal>

          <Reveal
            className="col-span-12 mt-3 sm:col-span-8 lg:col-span-6 lg:col-start-2 lg:mt-8"
            delay={0.12}
          >
            <p className="font-display text-3xl leading-[1.08] sm:text-4xl">
              {profile.focus[locale]}
            </p>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-ink/70 sm:text-base sm:leading-8">
              {t.shortBio}
            </p>
            <Link
              href={routeFor(locale, "about")}
              className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-ink text-xs font-bold uppercase tracking-[0.09em]"
            >
              {t.biography}
              <FileText size={15} />
            </Link>
          </Reveal>

          <Reveal className="col-span-12 mt-5 lg:col-span-8" delay={0.2}>
            <AcademicProfileButtons />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
