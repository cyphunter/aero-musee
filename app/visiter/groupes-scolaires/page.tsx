import { PageHero } from "@/components/PageHero";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { MagneticButton } from "@/components/MagneticButton";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { Users, GraduationCap, CalendarCheck, BookOpen, Sparkles, ArrowUpRight } from "lucide-react";

export const metadata = buildMetadata({
  title: "Groupes & scolaires",
  description:
    "Le Morbihan Aéro Musée accueille les groupes et scolaires sur rendez-vous toute l'année. Visites guidées, ateliers pédagogiques, parcours adaptés du primaire au lycée.",
  path: "/visiter/groupes-scolaires",
});

export default function GroupesScolairesPage() {
  return (
    <>
      <PageHero
        eyebrow="Visiter"
        title="Groupes & scolaires."
        description="Visites guidées, ateliers, parcours pédagogiques : le musée accueille les groupes constitués et les établissements scolaires sur rendez-vous, toute l'année."
        breadcrumbs={[
          { name: "Visiter", path: "/visiter/horaires-tarifs" },
          { name: "Groupes & scolaires", path: "/visiter/groupes-scolaires" },
        ]}
        backgroundImage="/images/avions/sikorsky-h-34.jpg"
        backgroundAlt="Sikorsky H-34"
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-2">
            <SectionReveal>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-deep text-copper">
                <Users className="h-5 w-5" />
              </div>
              <h2 className="fluid-h2 mt-6 font-display text-sky-deep text-balance">
                Groupes
              </h2>
              <p className="mt-6 text-pretty text-metal-dark">
                À partir de 25 personnes, bénéficiez du tarif groupe et d'un
                accueil personnalisé. Visite libre ou guidée selon vos
                préférences, possibilité de moduler la durée selon votre
                programme.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-metal-dark">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  Tarif groupe : <strong>6 € par personne</strong> (à partir de
                  25)
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  Accueil sur rendez-vous toute l'année
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  Visite guidée possible (en français)
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  Parking autocar gratuit
                </li>
              </ul>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-copper text-ivory">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h2 className="fluid-h2 mt-6 font-display text-sky-deep text-balance">
                Scolaires
              </h2>
              <p className="mt-6 text-pretty text-metal-dark">
                Du primaire au lycée, le musée propose un parcours adapté au
                niveau de la classe. Histoire, sciences physiques, technologie
                : l'aéronautique se prête à de multiples approches
                pédagogiques. Tarifs sur devis personnalisé.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-metal-dark">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  Tarif : <strong>sur devis</strong> selon le projet
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  Parcours du primaire au lycée
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  Ateliers aéro-loisirs en option
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  Dossier pédagogique fourni
                </li>
              </ul>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className="grain bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-2xl">
            <p className="eyebrow">Programme</p>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              Une visite, plusieurs entrées thématiques.
            </h2>
          </SectionReveal>

          <StaggerReveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: CalendarCheck,
                title: "Histoire",
                body: "Un siècle d'aviation à Vannes : pionniers, occupation, libération, aéroclub.",
              },
              {
                icon: BookOpen,
                title: "Sciences",
                body: "Comprendre le vol : portance, propulsion, mécanique, instruments de bord.",
              },
              {
                icon: Sparkles,
                title: "Conquête spatiale",
                body: "Apollo 11, Saturn V, Ariane : les grandes étapes hors atmosphère.",
              },
              {
                icon: Users,
                title: "Métiers",
                body: "Pilote, mécanicien, ingénieur, contrôleur : tous les métiers du ciel.",
              },
            ].map((t) => (
              <StaggerItem key={t.title}>
                <div className="h-full rounded-lg border border-sky-deep/8 bg-ivory p-6 transition hover:border-copper/40 hover:shadow-[var(--shadow-soft)]">
                  <t.icon className="h-5 w-5 text-copper" />
                  <h3 className="mt-6 font-display text-xl text-sky-deep">
                    {t.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-metal-dark">
                    {t.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>

          <SectionReveal className="mt-16 text-center">
            <MagneticButton
              href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Demande de visite groupe / scolaire")}`}
              external
              icon={<ArrowUpRight className="h-4 w-4" />}
            >
              Demander un devis
            </MagneticButton>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
