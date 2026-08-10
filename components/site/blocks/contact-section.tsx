// Sunucu bileşeni — yalnızca form tarayıcı adası.
import { Building2, Clock3, Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/site/blocks/contact-form";
import { Reveal } from "@/components/site/shared/reveal";
import { getProfile, getTexts } from "@/lib/content";
import type { Locale } from "@/data/types";

export async function ContactSection({
  locale,
  standalone = false,
}: {
  locale: Locale;
  standalone?: boolean;
}) {
  const t = await getTexts(locale);
  const profile = await getProfile();
  const Heading = standalone ? "h1" : "h2";
  return (
    <section
      className={`bg-rust text-white ${
        standalone ? "pb-20 pt-32 sm:pb-28 sm:pt-40" : "section-space"
      }`}
    >
      <div className="container-editorial grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
            <Reveal>
              <Heading className="font-display text-5xl sm:text-6xl">{t.contact}</Heading>
              <p className="mt-5 max-w-md text-base leading-8 text-white/85">
                {t.contactPageIntro}
              </p>
              <dl className="mt-10 space-y-7">
                <ContactLine icon={<Mail size={18} />} label={t.email}>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </ContactLine>
                <ContactLine icon={<Phone size={18} />} label={t.phone}>
                  <a href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}>{profile.phone}</a>
                </ContactLine>
                <ContactLine icon={<Clock3 size={18} />} label={t.officeHours}>
                  {profile.officeHours[locale]}
                </ContactLine>
                <ContactLine icon={<Building2 size={18} />} label={t.institution}>
                  {profile.institution[locale]}
                </ContactLine>
              </dl>
            </Reveal>
            <Reveal delay={0.08}>
              <ContactForm
                labels={{
                  name: t.name,
                  email: t.email,
                  subject: t.subject,
                  message: t.message,
                  send: t.send,
                  success: t.formSuccess,
                }}
              />
            </Reveal>
      </div>
    </section>
  );
}

function ContactLine({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[28px_1fr] gap-3 border-b border-white/20 pb-5">
      <span className="text-white/85">{icon}</span>
      <div>
        <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/85">
          {label}
        </dt>
        <dd className="mt-2 text-sm font-semibold">{children}</dd>
      </div>
    </div>
  );
}
