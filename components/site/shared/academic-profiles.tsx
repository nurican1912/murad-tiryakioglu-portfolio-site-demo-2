// Sunucu bileşeni — dış bağlantı listesi, etkileşim yok.
import {
  BookOpenText,
  ExternalLink,
  Fingerprint,
  GraduationCap,
  Landmark,
  Linkedin,
} from "lucide-react";
import { getProfile } from "@/lib/content";

const academicProfiles = [
  { key: "orcid", label: "ORCID", icon: Fingerprint },
  { key: "scholar", label: "Google Scholar", icon: GraduationCap },
  { key: "dergipark", label: "DergiPark", icon: BookOpenText },
  { key: "yok", label: "YÖK Akademik", icon: Landmark },
  { key: "linkedin", label: "LinkedIn", icon: Linkedin },
] as const;

export async function AcademicProfileButtons() {
  const profile = await getProfile();
  return (
    <div className="grid grid-cols-2 gap-2 lg:grid-cols-5">
      {academicProfiles.map(({ key, label, icon: Icon }) => (
        <a
          key={key}
          href={profile.links[key]}
          target="_blank"
          rel="noreferrer"
          className="group flex min-h-14 items-center gap-3 border border-ink/20 bg-paper-light/45 px-3 text-xs font-bold transition-all last:col-span-2 last:justify-center hover:-translate-y-0.5 hover:border-rust hover:bg-rust hover:text-white lg:last:col-span-1 lg:last:justify-start"
        >
          <Icon size={18} />
          <span>{label}</span>
          <ExternalLink size={12} className="ml-auto opacity-45 group-hover:opacity-100" />
        </a>
      ))}
    </div>
  );
}
