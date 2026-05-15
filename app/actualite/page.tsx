import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { MagneticButton } from "@/components/MagneticButton";
import { news } from "@/lib/data/news";
import { formatDate } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { Calendar, Sparkles, Hammer, DoorOpen, ArrowUpRight } from "lucide-react";

export const metadata = buildMetadata({
  title: "L'actualité",
  description:
    "Les actualités du Morbihan Aéro Musée : réouverture saison 2026 le 2 mai, achèvement de la restauration du Hangar H2, célébration du centenaire de l'aérodrome les 26 et 27 septembre 2026.",
  path: "/actualite",
});

const categoryConfig = {
  event: { label: "Événement", icon: Sparkles },
  ouverture: { label: "Ouverture", icon: DoorOpen },
  travaux: { label: "Travaux", icon: Hammer },
  expo: { label: "Exposition", icon: Calendar },
} as const;

export default function ActualitePage() {
  const sorted = [...news].sort((a, b) => b.date.localeCompare(a.date));
  const [latest, ...rest] = sorted;

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Actualité du Morbihan Aéro Musée",
    itemListElement: sorted.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "NewsArticle",
        headline: item.title,
        datePublished: item.date,
        description: item.excerpt,
        articleBody: item.body,
        ...(item.image
          ? { image: `${siteConfig.url}${item.image}` }
          : {}),
        url: `${siteConfig.url}/actualite#${item.slug}`,
        publisher: {
          "@type": "Organization",
          "@id": `${siteConfig.url}/#organization`,
          name: siteConfig.legal.associationName,
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <PageHero
        eyebrow="Actualité"
        title="L'actualité du MAM."
        description="Réouverture du musée, restauration du Hangar H2, célébration du centenaire de l'aérodrome : suivez la vie du Morbihan Aéro Musée et de ses bénévoles."
        breadcrumbs={[
          { name: "Actualité", path: "/actualite" },
        ]}
        backgroundImage="/images/actualite/hangar-h2-renove.jpg"
        backgroundAlt="Hangar H2 fraîchement rénové"
      />

      {latest && (
        <section className="bg-ivory py-24 lg:py-32">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <SectionReveal>
              <p className="eyebrow">À la une</p>
              <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-4 w-4 text-copper" />
                    <span className="text-xs uppercase tracking-[0.2em] text-copper">
                      {formatDate(latest.date)} ·{" "}
                      {categoryConfig[latest.category].label}
                    </span>
                  </div>
                  <h2 className="fluid-h1 mt-6 font-display text-sky-deep text-balance">
                    {latest.title}
                  </h2>
                  <p className="fluid-lead mt-8 text-pretty text-metal-dark">
                    {latest.excerpt}
                  </p>
                  <p className="mt-6 text-metal-dark">{latest.body}</p>
                </div>
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-sky-deep lg:col-span-5">
                  {latest.image ? (
                    <Image
                      src={latest.image}
                      alt={latest.title}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-br from-sky-mid via-sky-deep to-ink" />
                      <div className="tech-grid absolute inset-0 opacity-30" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Sparkles className="h-32 w-32 text-copper/30" />
                      </div>
                    </>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
                  <div className="absolute inset-x-8 bottom-8 text-ivory">
                    <p className="font-display text-5xl text-copper-bright">
                      26—27
                    </p>
                    <p className="mt-2 font-display text-2xl">Sept. 2026</p>
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>
        </section>
      )}

      <section className="grain bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-2xl">
            <p className="eyebrow">Toutes les actualités</p>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              Suivez la vie du musée.
            </h2>
          </SectionReveal>

          <StaggerReveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => {
              const cat = categoryConfig[item.category];
              return (
                <StaggerItem key={item.slug}>
                  <article className="group h-full overflow-hidden rounded-lg border border-sky-deep/8 bg-ivory transition hover:border-copper/40 hover:shadow-[var(--shadow-soft)]">
                    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-sky-mid to-sky-deep">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <>
                          <div className="tech-grid absolute inset-0 opacity-30" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <cat.icon className="h-16 w-16 text-copper/30 transition-transform duration-700 group-hover:scale-110 group-hover:text-copper/60" />
                          </div>
                        </>
                      )}
                    </div>
                    <div className="p-8">
                      <div className="flex items-center gap-3">
                        <span className="text-xs uppercase tracking-[0.2em] text-copper">
                          {cat.label}
                        </span>
                        <span className="text-xs text-metal-dark">
                          {formatDate(item.date)}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-2xl text-sky-deep text-balance">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-metal-dark">
                        {item.excerpt}
                      </p>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerReveal>

          <SectionReveal className="mt-16 text-center">
            <MagneticButton
              href="/contact"
              variant="ghost"
              icon={<ArrowUpRight className="h-4 w-4" />}
            >
              S'abonner à la newsletter
            </MagneticButton>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
