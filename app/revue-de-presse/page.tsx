import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { press, pressSpecialise } from "@/lib/data/press";
import { formatDate } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";
import { Newspaper, BookOpen } from "lucide-react";

export const metadata = buildMetadata({
  title: "Revue de presse",
  description:
    "Le Morbihan Aéro Musée dans la presse locale et spécialisée : Le Télégramme, Ouest-France, Bulletin Communal de Monterblanc, magazines aéronautiques. Articles et reportages consacrés au MAM.",
  path: "/revue-de-presse",
});

export default function RevueDePressePage() {
  const local = press.filter((p) => p.type === "local").sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHero
        eyebrow="Médias"
        title="Revue de presse."
        description="Articles et reportages consacrés au Morbihan Aéro Musée, à ses avions, à ses événements et à son actualité associative."
        breadcrumbs={[
          { name: "Revue de presse", path: "/revue-de-presse" },
        ]}
        backgroundImage="/images/press/01-rouverture-hangar.jpg"
        backgroundAlt="Article Ouest-France : réouverture du hangar"
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-2xl">
            <div className="flex items-center gap-3">
              <Newspaper className="h-6 w-6 text-copper" />
              <p className="eyebrow">Presse locale</p>
            </div>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              Ils ont parlé du musée.
            </h2>
          </SectionReveal>

          <StaggerReveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {local.map((p) => (
              <StaggerItem key={`${p.outlet}-${p.date}-${p.title ?? ""}`}>
                <article className="group h-full overflow-hidden rounded-lg border border-sky-deep/8 bg-cream transition hover:border-copper/40 hover:shadow-[var(--shadow-soft)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt={p.title ?? p.outlet}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-sky-mid to-sky-deep" />
                        <div className="tech-grid absolute inset-0 opacity-30" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Newspaper className="h-12 w-12 text-copper/40" />
                        </div>
                      </>
                    )}
                    <div className="absolute right-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-sky-deep backdrop-blur">
                      {formatDate(p.date)}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-xs uppercase tracking-[0.2em] text-copper">
                      {p.outlet}
                    </div>
                    {p.title && (
                      <h3 className="mt-3 font-display text-xl text-sky-deep text-balance">
                        {p.title}
                      </h3>
                    )}
                    {p.excerpt && (
                      <p className="mt-3 text-sm leading-relaxed text-metal-dark">
                        {p.excerpt}
                      </p>
                    )}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="grain bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-2xl">
            <div className="flex items-center gap-3">
              <BookOpen className="h-6 w-6 text-copper" />
              <p className="eyebrow">Presse spécialisée</p>
            </div>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              Dans les magazines aéronautiques.
            </h2>
            <p className="mt-6 text-pretty text-metal-dark">
              Plusieurs publications spécialisées dans l'aéronautique ont
              consacré des articles à notre musée. Couvertures, reportages,
              dossiers techniques : la presse experte salue régulièrement le
              travail des bénévoles.
            </p>
          </SectionReveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pressSpecialise.map((p) => (
              <article
                key={`${p.outlet}-${p.date}-${p.title ?? ""}`}
                className="group relative aspect-[3/4] overflow-hidden rounded-lg border border-sky-deep/8 bg-ivory transition hover:border-copper/40 hover:shadow-[var(--shadow-soft)]"
              >
                {p.image && (
                  <Image
                    src={p.image}
                    alt={p.title ?? p.outlet}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 text-ivory">
                  <p className="text-xs uppercase tracking-[0.15em] text-copper-bright">
                    {p.outlet}
                  </p>
                  {p.title && (
                    <p className="mt-2 font-display text-sm leading-snug text-balance">
                      {p.title}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
