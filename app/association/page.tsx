import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { MagneticButton } from "@/components/MagneticButton";
import { bureau } from "@/lib/data/team";
import { siteConfig } from "@/lib/siteConfig";
import { buildMetadata } from "@/lib/seo";
import { Plane, Wrench, Users2, BookOpen, Camera, GraduationCap, ArrowUpRight, User } from "lucide-react";

export const metadata = buildMetadata({
  title: "L'Association",
  description:
    "Créée le 23 mai 2014, l'Association Morbihan Aero Musée (MAM) agit pour la préservation et la transmission du patrimoine aéronautique. Association loi 1901, RNA W563005103, reconnue d'intérêt général depuis 2017.",
  path: "/association",
});

const missions = [
  {
    icon: Plane,
    title: "Préserver les aéronefs",
    body: "Conserver et restaurer aéronefs, aérostats, planeurs et accessoires aéronautiques historiques.",
  },
  {
    icon: Wrench,
    title: "Transmettre les techniques",
    body: "Présenter les techniques de construction, de maintenance et de pilotage aux visiteurs.",
  },
  {
    icon: BookOpen,
    title: "Faire de la recherche",
    body: "Mener des recherches historiques sur l'aérodrome de Vannes et l'aéronautique régionale.",
  },
  {
    icon: Camera,
    title: "Collecter la mémoire",
    body: "Recueillir documents, photographies et témoignages aéronautiques bretons.",
  },
  {
    icon: Users2,
    title: "Organiser des événements",
    body: "Expositions, conférences, visites et journées portes ouvertes pour le grand public.",
  },
  {
    icon: GraduationCap,
    title: "Éduquer la jeunesse",
    body: "Ateliers aéro-loisirs, parcours scolaires, transmission de la passion aux nouvelles générations.",
  },
];

export default function AssociationPage() {
  return (
    <>
      <PageHero
        eyebrow="L'association"
        title="Une association de passionnés au service du patrimoine."
        description={`Créée le 23 mai ${siteConfig.legal.foundedYear}, l'Association Morbihan Aero Musée agit pour la préservation et la transmission du patrimoine aéronautique lié à l'aérodrome de Vannes et à l'aviation en Bretagne.`}
        breadcrumbs={[
          { name: "L'Association", path: "/association" },
        ]}
        backgroundImage="/images/association/groupe-sikorsky.jpg"
        backgroundAlt="Les bénévoles du Morbihan Aéro Musée devant le Sikorsky H-34"
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-5">
              <p className="eyebrow">Présentation</p>
              <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                Conserver, restaurer, valoriser.
              </h2>
            </SectionReveal>

            <SectionReveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <p className="fluid-lead text-pretty text-metal-dark">
                Le Morbihan Aero Musée (MAM) fonctionne grâce à une équipe de
                bénévoles passionnés. Mécaniciens, historiens, anciens pilotes,
                photographes, médiateurs : chacun apporte ses compétences pour
                faire vivre les collections et accueillir les visiteurs dans
                les meilleures conditions.
              </p>
              <p className="mt-6 text-metal-dark">
                Au-delà de la simple présentation d'avions, l'association mène
                un véritable travail de recherche historique, de restauration
                patrimoniale et de transmission de la mémoire aéronautique
                bretonne.
              </p>
            </SectionReveal>
          </div>

          <SectionReveal delay={0.2} className="mt-16 grid gap-4 lg:grid-cols-2">
            <figure className="relative aspect-[16/9] overflow-hidden rounded-lg">
              <Image
                src="/images/association/groupe-sikorsky.jpg"
                alt="Les bénévoles du MAM réunis devant le Sikorsky H-34"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent p-6 text-sm text-ivory">
                Réunion des bénévoles devant le Sikorsky H-34.
              </figcaption>
            </figure>
            <figure className="relative aspect-[16/9] overflow-hidden rounded-lg">
              <Image
                src="/images/association/groupe-alcyon.jpg"
                alt="L'équipe du MAM accueille le Morane-Saulnier MS.733 Alcyon"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent p-6 text-sm text-ivory">
                Arrivée du Morane-Saulnier MS.733 Alcyon dans la collection.
              </figcaption>
            </figure>
          </SectionReveal>
        </div>
      </section>

      <section className="grain bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-2xl">
            <p className="eyebrow">Nos missions</p>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              Six missions au cœur de notre engagement.
            </h2>
          </SectionReveal>

          <StaggerReveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {missions.map((m) => (
              <StaggerItem key={m.title}>
                <div className="group h-full rounded-lg border border-sky-deep/8 bg-ivory p-8 transition hover:border-copper/40 hover:shadow-[var(--shadow-soft)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-deep text-copper transition-transform duration-500 group-hover:rotate-12">
                    <m.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-xl text-sky-deep">
                    {m.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-metal-dark">
                    {m.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-2xl">
            <p className="eyebrow">Le bureau</p>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              Une équipe au service du projet associatif.
            </h2>
          </SectionReveal>

          <StaggerReveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bureau.map((member) => (
              <StaggerItem key={member.name + member.role}>
                <div className="group h-full rounded-lg border border-sky-deep/8 bg-cream p-6 transition hover:border-copper/40 hover:shadow-[var(--shadow-soft)]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-deep text-copper transition-transform duration-500 group-hover:rotate-12">
                    <User className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-xl text-sky-deep">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-xs uppercase tracking-[0.15em] text-copper">
                    {member.role}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="grain bg-sky-deep py-24 text-ivory lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-5">
              <p className="eyebrow text-copper">Statut administratif</p>
              <h2 className="fluid-h2 mt-4 font-display text-balance">
                Association loi 1901, reconnue d'intérêt général.
              </h2>
            </SectionReveal>

            <SectionReveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <dl className="space-y-6 divide-y divide-ivory/10">
                <Detail term="Forme juridique" desc="Association loi 1901" />
                <Detail
                  term="Date de création"
                  desc={`23 mai ${siteConfig.legal.foundedYear}`}
                />
                <Detail term="Numéro RNA" desc={siteConfig.legal.rna} />
                <Detail term="Numéro SIRET" desc={siteConfig.legal.siret} />
                <Detail
                  term="Reconnue d'intérêt général"
                  desc={`Depuis ${siteConfig.legal.interestGeneralYear} — dons défiscalisables`}
                />
                <Detail term="Affiliation" desc={siteConfig.legal.federation} />
                <Detail
                  term="Siège social"
                  desc={`${siteConfig.address.name}, ${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}`}
                />
              </dl>

              <div className="mt-12 flex flex-wrap gap-3">
                <MagneticButton
                  href="/association/adherer"
                  variant="secondary"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Adhérer à l'association
                </MagneticButton>
                <MagneticButton href="/soutenir" variant="outline">
                  Faire un don
                </MagneticButton>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Detail({ term, desc }: { term: string; desc: string }) {
  return (
    <div className="flex flex-col gap-1 pt-6 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between">
      <dt className="text-xs uppercase tracking-[0.2em] text-copper">{term}</dt>
      <dd className="font-display text-lg text-ivory">{desc}</dd>
    </div>
  );
}
