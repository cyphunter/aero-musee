import { PageHero } from "@/components/PageHero";
import { AircraftCard } from "@/components/AircraftCard";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { aircraft, aircraftCategories } from "@/lib/data/aircraft";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Nos avions — La collection",
  description:
    "Découvrez la collection complète du Morbihan Aéro Musée : Noratlas, Transall, Étendard IV, Phantom, Fouga Magister, T-33, Sikorsky H-34, Pitts Special, Alcyon, Mauboussin Corsaire, SG-38, Pou du Ciel et Caudron C.800.",
  path: "/musee/nos-avions",
});

export default function NosAvionsPage() {
  const categories = Object.entries(aircraftCategories);

  return (
    <>
      <PageHero
        eyebrow="Le musée"
        title="Nos avions."
        description="Du transport militaire aux jets de chasse, des hélicoptères aux planeurs d'apprentissage : la collection du MAM réunit une vingtaine d'aéronefs qui couvrent près d'un siècle d'aviation française et alliée."
        breadcrumbs={[
          { name: "Nos avions", path: "/musee/nos-avions" },
        ]}
        backgroundImage="/images/avions/noratlas-sunset.jpg"
        backgroundAlt="Nord 2501 Noratlas au coucher de soleil"
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-2xl">
            <h2 className="fluid-h3 font-display text-sky-deep">
              {aircraft.length} aéronefs présentés
            </h2>
            <p className="mt-4 text-metal-dark">
              Notre collection s'enrichit régulièrement grâce aux dons,
              acquisitions et restaurations menées par nos bénévoles. Chaque
              appareil est documenté, présenté et mis en contexte.
            </p>
          </SectionReveal>

          <SectionReveal className="mb-12">
            <div className="flex flex-wrap items-center gap-2">
              <span className="eyebrow mr-3">Catégories</span>
              {categories.map(([key, val]) => (
                <span
                  key={key}
                  className="rounded-full border border-sky-deep/15 bg-cream px-4 py-1.5 text-xs uppercase tracking-[0.15em] text-sky-deep"
                >
                  {val.label}
                </span>
              ))}
            </div>
          </SectionReveal>

          <StaggerReveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {aircraft.map((a) => (
              <StaggerItem key={a.slug}>
                <AircraftCard aircraft={a} />
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="bg-cream py-24">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
          <SectionReveal>
            <h2 className="fluid-h2 font-display text-sky-deep text-balance">
              Une collection qui s'enrichit chaque saison.
            </h2>
            <p className="mt-6 text-pretty text-metal-dark">
              Le musée accepte les dons d'aéronefs, de pièces, de documents
              techniques ou historiques. Si vous souhaitez confier un objet à
              notre collection, contactez-nous : chaque proposition est étudiée
              avec soin par notre commission scientifique.
            </p>
            <a
              href="/soutenir"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-sky-deep px-7 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-ivory transition hover:bg-copper"
            >
              Faire un don au musée
            </a>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
