import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { AircraftCard } from "@/components/AircraftCard";
import { AircraftGallery } from "@/components/AircraftGallery";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { aircraft, aircraftCategories, getAircraft } from "@/lib/data/aircraft";
import { buildAircraftJsonLd, buildMetadata } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return aircraft.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const a = getAircraft(slug);
  if (!a) {
    return buildMetadata({
      title: "Avion introuvable",
      description: "Cet aéronef ne fait pas partie de la collection.",
      path: `/musee/nos-avions/${slug}`,
    });
  }
  return buildMetadata({
    title: `${a.name}${a.nickname ? ` — « ${a.nickname} »` : ""}`,
    description: a.description,
    path: `/musee/nos-avions/${a.slug}`,
    image: a.image,
    imageAlt: a.name,
    type: "article",
    keywords: [
      a.name,
      a.manufacturer,
      a.origin,
      `aviation ${a.era}`,
      "Morbihan Aéro Musée",
      "musée aéronautique Bretagne",
    ],
  });
}

export default async function AircraftDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const a = getAircraft(slug);
  if (!a) notFound();

  const category = aircraftCategories[a.category];
  const related = aircraft
    .filter((x) => x.slug !== a.slug && x.category === a.category)
    .slice(0, 3);
  const fallback = aircraft.filter((x) => x.slug !== a.slug).slice(0, 3);
  const others = related.length >= 2 ? related : fallback;
  const jsonLd = buildAircraftJsonLd(a);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow={`Le musée · ${category.label}`}
        title={a.name}
        description={a.description}
        breadcrumbs={[
          { name: "Nos avions", path: "/musee/nos-avions" },
          { name: a.name, path: `/musee/nos-avions/${a.slug}` },
        ]}
        backgroundImage={a.image}
        backgroundAlt={a.name}
      >
        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-ivory/70">
          {a.nickname && (
            <span className="rounded-full border border-copper/40 bg-copper/15 px-3 py-1 text-copper-bright">
              « {a.nickname} »
            </span>
          )}
          <span className="rounded-full border border-ivory/15 bg-sky-deep/40 px-3 py-1 backdrop-blur">
            {a.manufacturer}
          </span>
          <span className="rounded-full border border-ivory/15 bg-sky-deep/40 px-3 py-1 backdrop-blur">
            {a.origin}
          </span>
          <span className="rounded-full border border-ivory/15 bg-sky-deep/40 px-3 py-1 backdrop-blur">
            Premier vol {a.firstFlight}
          </span>
          <span className="rounded-full border border-ivory/15 bg-sky-deep/40 px-3 py-1 backdrop-blur">
            {a.era}
          </span>
        </div>
      </PageHero>

      {/* Description + specs */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-7">
              <p className="eyebrow">Histoire & contexte</p>
              <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                {a.name}
                {a.nickname && (
                  <span className="block text-base font-normal italic text-copper">
                    « {a.nickname} »
                  </span>
                )}
              </h2>
              <div className="mt-8 space-y-6">
                {a.longDescription.map((p, i) => (
                  <p
                    key={i}
                    className="text-pretty text-base leading-relaxed text-metal-dark lg:text-lg"
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div className="mt-12">
                <a
                  href={a.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-sky-deep transition hover:text-copper"
                >
                  Voir la fiche d'origine sur morbihan-aero-musee.fr
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 rounded-lg border border-sky-deep/10 bg-cream p-8 lg:p-10">
                <p className="eyebrow">Caractéristiques</p>
                <h3 className="mt-2 font-display text-2xl text-sky-deep">
                  Fiche technique
                </h3>
                <dl className="mt-8 divide-y divide-sky-deep/10">
                  {a.specs.map((s) => (
                    <div
                      key={s.label}
                      className="grid grid-cols-5 gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <dt className="col-span-2 text-xs uppercase tracking-[0.15em] text-metal-dark">
                        {s.label}
                      </dt>
                      <dd className="col-span-3 text-sm font-medium text-sky-deep">
                        {s.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {a.gallery.length > 0 && (
        <section className="grain bg-cream py-24 lg:py-32">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <SectionReveal className="mb-12 max-w-3xl">
              <p className="eyebrow">Galerie</p>
              <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                L'appareil sous toutes ses coutures.
              </h2>
              <p className="mt-6 text-pretty text-metal-dark">
                Photographies de l'appareil tel qu'il est présenté au musée, en
                cours de restauration ou en vol historique. Cliquez sur une
                image pour l'agrandir.
              </p>
            </SectionReveal>

            <AircraftGallery images={a.gallery} alt={a.name} />
          </div>
        </section>
      )}

      {/* Related aircraft */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <SectionReveal className="max-w-2xl">
              <p className="eyebrow">Poursuivre la visite</p>
              <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                Découvrir d'autres aéronefs.
              </h2>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <Link
                href="/musee/nos-avions"
                className="inline-flex items-center gap-2 rounded-full border border-sky-deep/20 px-6 py-3 text-sm font-medium uppercase tracking-[0.15em] text-sky-deep transition hover:border-copper hover:text-copper"
              >
                <ArrowLeft className="h-4 w-4" />
                Toute la collection
              </Link>
            </SectionReveal>
          </div>

          <StaggerReveal className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <StaggerItem key={o.slug}>
                <AircraftCard aircraft={o} />
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="relative grain overflow-hidden bg-sky-deep py-20 text-ivory">
        <div className="tech-grid absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal>
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <p className="eyebrow text-copper">Venir voir l'appareil</p>
                <h2 className="fluid-h3 mt-3 font-display text-balance">
                  Le {a.name.split(" ").slice(0, 3).join(" ")} vous attend dans
                  nos hangars.
                </h2>
                <p className="mt-4 max-w-xl text-ivory/70">
                  Le musée est ouvert de mai à septembre, tous les jours de 14h
                  à 18h30. Visite couverte intégralement, accessible PMR.
                </p>
              </div>
              <Link
                href="/visiter/horaires-tarifs"
                className="inline-flex items-center gap-2 rounded-full bg-copper px-7 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-sky-deep transition hover:bg-copper-bright"
              >
                Horaires & tarifs
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
