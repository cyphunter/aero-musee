import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Plane,
  Rocket,
  Building2,
  Sparkles,
} from "lucide-react";
import { ParallaxHero } from "@/components/ParallaxHero";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { AircraftCard } from "@/components/AircraftCard";
import { MagneticButton } from "@/components/MagneticButton";
import { Counter } from "@/components/Counter";
import { featuredAircraft } from "@/lib/data/aircraft";
import { hangars } from "@/lib/data/hangars";
import { featuredNews } from "@/lib/data/news";
import { siteConfig } from "@/lib/siteConfig";
import { formatDate } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: `${siteConfig.name} — Musée aéronautique et spatial à Vannes`,
  description: siteConfig.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <ParallaxHero />

      {/* Introduction + stats */}
      <section className="relative bg-ivory py-24 lg:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionReveal>
                <p className="eyebrow">Le musée</p>
                <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                  L'un des principaux musées aéronautiques de Bretagne.
                </h2>
              </SectionReveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <SectionReveal delay={0.1}>
                <p className="fluid-lead text-pretty text-metal-dark">
                  Sur l'aérodrome de Vannes-Monterblanc, le Morbihan Aéro Musée
                  occupe trois hangars historiques construits en 1940-1941.
                  Aviation militaire et civile, conquête spatiale, mécanique du
                  vol : nos collections couvrent un siècle d'aventure
                  aéronautique, préservées et présentées par une équipe de
                  bénévoles passionnés.
                </p>
                <p className="mt-6 text-base leading-relaxed text-metal-dark">
                  Avions à réaction, hélicoptères, planeurs, maquettes spatiales,
                  moteurs en coupe, instruments de bord : chaque pièce raconte
                  une histoire, celle de pilotes, d'ingénieurs et de
                  constructeurs qui ont fait l'aéronautique d'hier et inspirent
                  celle de demain.
                </p>
                <div className="mt-10">
                  <MagneticButton
                    href="/association"
                    variant="ghost"
                    icon={<ArrowUpRight className="h-4 w-4" />}
                  >
                    Notre association
                  </MagneticButton>
                </div>
              </SectionReveal>
            </div>
          </div>

          <SectionReveal delay={0.3} className="mt-24 lg:mt-32">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-sky-deep/8 lg:grid-cols-4">
              <Stat label="Hangars historiques" value={3} suffix="" />
              <Stat label="Aéronefs exposés" value={20} suffix="+" />
              <Stat label="Bénévoles passionnés" value={50} suffix="+" />
              <Stat label="Année de fondation" value={2014} formatted />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Hangars */}
      <section className="relative grain overflow-hidden bg-sky-deep py-24 text-ivory lg:py-40">
        <div className="tech-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-7">
              <p className="eyebrow text-copper">Les trois hangars</p>
              <h2 className="fluid-h2 mt-4 font-display text-balance">
                Trois bâtiments de 1940, trois univers à explorer.
              </h2>
            </SectionReveal>
            <SectionReveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <p className="text-pretty text-ivory/70">
                Inscrits au patrimoine, les hangars du musée témoignent de
                l'architecture aéronautique de la Seconde Guerre mondiale. Chacun
                accueille aujourd'hui une thématique : histoire, espace,
                technique.
              </p>
            </SectionReveal>
          </div>

          <StaggerReveal className="mt-16 grid gap-4 lg:grid-cols-3">
            {hangars.map((hangar, i) => (
              <StaggerItem key={hangar.slug}>
                <Link
                  href={hangar.href}
                  className="group relative block h-full overflow-hidden rounded-lg border border-ivory/8 bg-sky-mid/30 transition-all duration-500 hover:border-copper/40 hover:bg-sky-mid/50"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={hangar.image}
                      alt={hangar.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover opacity-80 transition-transform duration-[1.4s] ease-out group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sky-deep via-sky-deep/30 to-transparent" />
                    <span className="absolute left-6 top-6 font-display text-xs uppercase tracking-[0.3em] text-copper">
                      Hangar {hangar.number}
                    </span>
                    <span className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-ivory/30 bg-sky-deep/40 backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:border-copper group-hover:bg-copper group-hover:text-sky-deep">
                      {i === 0 ? (
                        <Building2 className="h-4 w-4" />
                      ) : i === 1 ? (
                        <Rocket className="h-4 w-4" />
                      ) : (
                        <Plane className="h-4 w-4" />
                      )}
                    </span>
                  </div>
                  <div className="p-8 lg:p-10">
                    <h3 className="font-display text-3xl text-balance lg:text-4xl">
                      {hangar.title}
                    </h3>
                    <p className="mt-2 text-sm text-copper-bright italic">
                      {hangar.theme}
                    </p>
                    <p className="mt-6 text-sm leading-relaxed text-ivory/70">
                      {hangar.description}
                    </p>
                    <ul className="mt-8 space-y-1.5 text-sm">
                      {hangar.highlights.slice(0, 3).map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-ivory/60"
                        >
                          <span className="h-px w-3 bg-copper" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Featured aircraft */}
      <section className="relative bg-cream py-24 lg:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <SectionReveal className="max-w-2xl">
              <p className="eyebrow">Collection</p>
              <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                Quelques pièces vedettes de la collection.
              </h2>
              <p className="fluid-lead mt-6 text-pretty text-metal-dark">
                Du Noratlas légendaire au Phantom américain, en passant par
                l'Étendard IV de la Marine et le Fouga Magister : nos avions
                racontent l'histoire de l'aviation militaire mondiale.
              </p>
            </SectionReveal>
            <SectionReveal delay={0.2}>
              <MagneticButton
                href="/musee/nos-avions"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                Toute la collection
              </MagneticButton>
            </SectionReveal>
          </div>

          <StaggerReveal className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredAircraft.map((a) => (
              <StaggerItem key={a.slug}>
                <AircraftCard aircraft={a} />
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* News */}
      <section className="relative bg-ivory py-24 lg:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <SectionReveal className="lg:col-span-7">
              <p className="eyebrow">À l'affiche</p>
              <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                L'actualité du musée.
              </h2>
            </SectionReveal>
            <SectionReveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
              <MagneticButton
                href="/actualite"
                variant="ghost"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                Toutes les actualités
              </MagneticButton>
            </SectionReveal>
          </div>

          <StaggerReveal className="mt-16 grid gap-8 md:grid-cols-2">
            {featuredNews.map((item) => (
              <StaggerItem key={item.slug}>
                <article className="group relative h-full overflow-hidden rounded-lg border border-sky-deep/8 bg-cream transition-all duration-500 hover:border-copper/40 hover:shadow-[var(--shadow-soft)]">
                  {item.image && (
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-8 lg:p-10">
                    <div className="flex items-center gap-3">
                      {item.category === "event" ? (
                        <Sparkles className="h-4 w-4 text-copper" />
                      ) : (
                        <Calendar className="h-4 w-4 text-copper" />
                      )}
                      <span className="text-xs uppercase tracking-[0.2em] text-copper">
                        {formatDate(item.date)}
                      </span>
                    </div>
                    <h3 className="fluid-h3 mt-6 font-display text-sky-deep text-balance">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-metal-dark">
                      {item.excerpt}
                    </p>
                    <div className="mt-8">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-sky-deep transition group-hover:text-copper">
                        Lire la suite
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Practical infos */}
      <section className="relative grain overflow-hidden bg-sky-deep py-24 text-ivory lg:py-40">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-copper/10 blur-[120px]" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-sky-light/20 blur-[120px]" />

        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-5">
              <p className="eyebrow text-copper">Préparer sa visite</p>
              <h2 className="fluid-h2 mt-4 font-display text-balance">
                Tout ce qu'il faut savoir avant de venir.
              </h2>
              <p className="mt-8 text-pretty text-ivory/70">
                Le musée est ouvert {siteConfig.hours.season.toLowerCase()},
                tous les jours de {siteConfig.hours.opening.replace(":", "h")}
                {" à "}
                {siteConfig.hours.closing.replace(":", "h")}. La billetterie
                ferme à {siteConfig.hours.ticketClose.replace(":", "h")}. Prévoyez
                environ 2 heures pour parcourir les trois hangars.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <MagneticButton
                  href="/visiter/horaires-tarifs"
                  variant="secondary"
                >
                  Horaires & tarifs
                </MagneticButton>
                <MagneticButton href="/visiter/acces" variant="outline">
                  Accès
                </MagneticButton>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.2} className="lg:col-span-6 lg:col-start-7">
              <div className="grid gap-6 sm:grid-cols-2">
                <InfoCard
                  icon={<Clock />}
                  title="Horaires"
                  lines={[
                    siteConfig.hours.season,
                    "Tous les jours",
                    `${siteConfig.hours.opening.replace(":", "h")} – ${siteConfig.hours.closing.replace(":", "h")}`,
                  ]}
                />
                <InfoCard
                  icon={<MapPin />}
                  title="Accès"
                  lines={[
                    "Aérodrome",
                    "Vannes-Monterblanc",
                    "Parking gratuit",
                  ]}
                />
                <InfoCard
                  icon={<Sparkles />}
                  title="Tarifs"
                  lines={["Adulte 8 €", "Enfant 7-12 ans 5 €", "Moins de 7 ans gratuit"]}
                />
                <InfoCard
                  icon={<Plane />}
                  title="Visite"
                  lines={[
                    "Couverte intégralement",
                    "Accessible PMR",
                    "Durée ≈ 2 heures",
                  ]}
                />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Centenaire CTA */}
      <section className="relative bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal>
            <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-sky-deep via-sky-mid to-sky-deep p-10 text-ivory lg:p-16">
              <div className="tech-grid absolute inset-0 opacity-20" />
              <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-copper/30 blur-[120px]" />

              <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className="eyebrow text-copper-bright">
                    26 & 27 septembre 2026 · Événement
                  </p>
                  <h2 className="fluid-h2 mt-4 font-display text-balance">
                    Centenaire de l'aérodrome de Vannes.
                  </h2>
                  <p className="fluid-lead mt-6 max-w-xl text-ivory/80">
                    Un week-end exceptionnel pour célébrer 100 ans d'aviation à
                    Vannes. Animations, expositions, rencontres avec d'anciens
                    pilotes et avions visiteurs. Programme complet à venir.
                  </p>
                </div>
                <div className="lg:col-span-4 lg:justify-self-end">
                  <MagneticButton
                    href="/actualite"
                    variant="secondary"
                    icon={<ArrowUpRight className="h-4 w-4" />}
                  >
                    En savoir plus
                  </MagneticButton>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}

function Stat({
  label,
  value,
  suffix,
  formatted,
}: {
  label: string;
  value: number;
  suffix?: string;
  formatted?: boolean;
}) {
  return (
    <div className="bg-ivory p-8 lg:p-10">
      <div className="font-display text-5xl text-sky-deep lg:text-6xl">
        {formatted ? value : <Counter to={value} suffix={suffix} />}
      </div>
      <div className="mt-3 text-xs uppercase tracking-[0.2em] text-metal-dark">
        {label}
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  lines,
}: {
  icon: React.ReactNode;
  title: string;
  lines: string[];
}) {
  return (
    <div className="group relative overflow-hidden rounded-lg border border-ivory/10 bg-sky-mid/20 p-6 transition-all duration-500 hover:border-copper/40 hover:bg-sky-mid/40">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-copper/15 text-copper-bright transition-transform duration-500 group-hover:scale-110">
        <span className="[&_svg]:h-4 [&_svg]:w-4">{icon}</span>
      </div>
      <h3 className="mt-6 font-display text-xl">{title}</h3>
      <ul className="mt-3 space-y-1 text-sm text-ivory/70">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  );
}
