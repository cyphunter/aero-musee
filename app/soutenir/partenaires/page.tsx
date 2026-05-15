import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { MagneticButton } from "@/components/MagneticButton";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { partnerCategories } from "@/lib/data/partners";
import { ArrowUpRight } from "lucide-react";

export const metadata = buildMetadata({
  title: "Nos partenaires",
  description:
    "Le Morbihan Aéro Musée est soutenu par la Ville de Monterblanc, Vannes agglomération, le Département du Morbihan, la Région Bretagne, l'Armée de l'Air, la FFA, l'ONACVG, Socomore et un réseau d'une vingtaine de musées et associations aéronautiques bretons.",
  path: "/soutenir/partenaires",
});

export default function PartenairesPage() {
  const totalPartners = partnerCategories.reduce(
    (acc, cat) => acc + cat.partners.length,
    0,
  );

  return (
    <>
      <PageHero
        eyebrow="Soutenir"
        title="Nos partenaires."
        description={`Le rayonnement du Morbihan Aéro Musée repose sur le soutien fidèle de ${totalPartners} partenaires : collectivités, services de l'État, mécènes et associations culturelles qui partagent notre passion pour la mémoire aéronautique.`}
        breadcrumbs={[
          { name: "Soutenir", path: "/soutenir" },
          { name: "Nos partenaires", path: "/soutenir/partenaires" },
        ]}
        backgroundImage="/images/avions/transall-c-160.jpg"
        backgroundAlt="Transall C-160"
      />

      {partnerCategories.map((cat, i) => (
        <section
          key={cat.slug}
          className={`${i % 2 === 0 ? "bg-ivory" : "grain bg-cream"} py-24 lg:py-32`}
        >
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <SectionReveal className="mb-16 max-w-2xl">
              <p className="eyebrow">
                {String(i + 1).padStart(2, "0")} · {cat.partners.length}{" "}
                {cat.partners.length > 1 ? "partenaires" : "partenaire"}
              </p>
              <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                {cat.label}
              </h2>
              <p className="mt-6 text-pretty text-metal-dark">
                {cat.description}
              </p>
            </SectionReveal>

            <StaggerReveal className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {cat.partners.map((p) => {
                const card = (
                  <div className="group h-full rounded-lg border border-sky-deep/8 bg-ivory p-6 transition hover:border-copper/40 hover:shadow-[var(--shadow-soft)]">
                    <div className="relative flex h-20 w-full items-center justify-center">
                      <Image
                        src={p.logo}
                        alt={`Logo ${p.name}`}
                        width={200}
                        height={100}
                        className="max-h-20 w-auto object-contain transition group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-6 text-center text-xs font-medium text-sky-deep text-balance">
                      {p.name}
                    </p>
                  </div>
                );
                return (
                  <StaggerItem key={p.name}>
                    {p.link ? (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visiter ${p.name} (nouvel onglet)`}
                        className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-ivory rounded-lg"
                      >
                        {card}
                      </a>
                    ) : (
                      card
                    )}
                  </StaggerItem>
                );
              })}
            </StaggerReveal>
          </div>
        </section>
      ))}

      <section className="grain bg-sky-deep py-24 text-ivory lg:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
          <SectionReveal>
            <p className="eyebrow text-copper">Devenir partenaire</p>
            <h2 className="fluid-h2 mt-4 font-display text-balance">
              Associez votre nom à un siècle d'histoire aéronautique.
            </h2>
            <p className="mt-6 text-pretty text-ivory/75">
              Le mécénat permet à votre entreprise de soutenir un projet
              culturel fort tout en bénéficiant d'une réduction d'impôt de 60%.
              Partenariats sur mesure, visibilité auprès des visiteurs,
              événements dédiés.
            </p>
            <div className="mt-10">
              <MagneticButton
                href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Proposition de partenariat")}`}
                external
                variant="secondary"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                Discuter d'un partenariat
              </MagneticButton>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
