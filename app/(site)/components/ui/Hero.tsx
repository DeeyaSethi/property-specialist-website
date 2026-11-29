import Image from "next/image";
import type { ReactNode } from "react";

type Stat = { value: string; label: string };

type HeroProps = {
  /** Background image path under /public. */
  image: string;
  imageAlt?: string;
  badge?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  /** CTA buttons. */
  children?: ReactNode;
  /** Small line under the CTAs (e.g. a phone number). */
  note?: ReactNode;
  stats?: Stat[];
  align?: "left" | "center";
  /** "tall" for the homepage, "default" for inner pages. */
  size?: "default" | "tall";
};

// Immersive hero: a full-bleed background photo under a navy gradient, with
// white text on top. Used across the site so every page opens with a visual,
// on mobile and desktop alike.
export default function Hero({
  image,
  imageAlt = "",
  badge,
  title,
  subtitle,
  children,
  note,
  stats,
  align = "left",
  size = "default",
}: HeroProps) {
  const centered = align === "center";
  const pad = size === "tall" ? "py-24 sm:py-32 lg:py-40" : "py-20 sm:py-28";

  return (
    <section className="relative isolate overflow-hidden bg-(--color-navy)">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Navy wash for legible white text over any photo. */}
      <div className="absolute inset-0 bg-gradient-to-br from-(--color-navy)/95 via-(--color-navy)/85 to-(--color-navy)/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-(--color-navy)/70 via-transparent to-transparent" />

      <div className={`relative mx-auto max-w-6xl px-6 ${pad}`}>
        <div className={centered ? "max-w-2xl mx-auto text-center" : "max-w-2xl"}>
          {badge && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-(--color-royal-gold)" aria-hidden />
              {badge}
            </span>
          )}

          <h1 className="font-serif font-bold text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-5">
            {title}
          </h1>

          {subtitle && (
            <p className={`text-lg leading-relaxed text-white/85 mb-8 max-w-xl ${centered ? "mx-auto" : ""}`}>
              {subtitle}
            </p>
          )}

          {children && (
            <div className={`flex flex-col sm:flex-row gap-3 ${centered ? "justify-center" : ""}`}>
              {children}
            </div>
          )}

          {note && <p className="mt-5 text-sm text-white/70">{note}</p>}

          {stats && stats.length > 0 && (
            <div
              className={`mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-3 ${
                centered ? "justify-center" : ""
              }`}
            >
              {stats.map((s) => (
                <div key={s.label} className="flex items-baseline gap-2">
                  <span className="font-serif text-2xl font-bold text-(--color-royal-gold)">
                    {s.value}
                  </span>
                  <span className="text-sm text-white/70">{s.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
