// Sunucu bileşeni — yalnızca dış sarmalayıcısı (Reveal) tarayıcı adası.
import { Reveal } from "@/components/site/shared/reveal";

export function SectionHeading({
  title,
  intro,
  level = "h2",
}: {
  title: string;
  intro?: string;
  level?: "h1" | "h2";
}) {
  const Heading = level;
  return (
    <Reveal className="grid gap-6 border-b border-ink/15 pb-8 lg:grid-cols-[1fr_.7fr] lg:items-end">
      <div>
        <Heading className="font-display text-[clamp(3rem,6vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.035em]">
          {title}
        </Heading>
      </div>
      {intro && <p className="max-w-xl text-base leading-8 text-ink/70 sm:text-lg">{intro}</p>}
    </Reveal>
  );
}
