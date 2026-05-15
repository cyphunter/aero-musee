import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { MagneticButton } from "@/components/MagneticButton";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { Clock, Ticket, Users, Accessibility, ArrowUpRight, Info } from "lucide-react";

export const metadata = buildMetadata({
  title: "Horaires & tarifs",
  description:
    "Le Morbihan Aéro Musée est ouvert de mai à septembre, tous les jours de 14h à 18h30. Tarifs : adulte 8 €, enfant 7-12 ans 5 €, moins de 7 ans gratuit, PMR 6 €, groupes 6 € par personne.",
  path: "/visiter/horaires-tarifs",
});

const tarifs = [
  { label: "Adulte", price: "8 €", note: "Tarif standard" },
  { label: "Enfant 7-12 ans", price: "5 €", note: "Avec justificatif" },
  { label: "Moins de 7 ans", price: "Gratuit", note: "" },
  { label: "Personne à mobilité réduite", price: "6 €", note: "PMR" },
  { label: "Groupe (25+)", price: "6 € / pers.", note: "Sur réservation" },
  { label: "Scolaires", price: "Sur devis", note: "Nous contacter" },
];

export default function HorairesTarifsPage() {
  return (
    <>
      <PageHero
        eyebrow="Visiter"
        title="Horaires & tarifs."
        description="Le musée est ouvert de mai à septembre, tous les jours de 14h à 18h30. Les groupes et scolaires sont accueillis sur rendez-vous toute l'année."
        breadcrumbs={[
          { name: "Horaires & tarifs", path: "/visiter/horaires-tarifs" },
        ]}
        backgroundImage="/images/avions/nord-2501-noratlas.jpg"
        backgroundAlt="Nord 2501 Noratlas devant le hangar"
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-5">
              <div className="rounded-lg border border-sky-deep/8 bg-cream p-10">
                <Clock className="h-10 w-10 text-copper" />
                <h2 className="fluid-h3 mt-6 font-display text-sky-deep">
                  Horaires d'ouverture
                </h2>
                <div className="mt-6 space-y-4 border-t border-sky-deep/10 pt-6 text-sky-deep">
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-metal-dark">
                      Saison
                    </div>
                    <div className="mt-1 font-display text-2xl">
                      {siteConfig.hours.season}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-metal-dark">
                      Tous les jours
                    </div>
                    <div className="mt-1 font-display text-3xl text-copper">
                      {siteConfig.hours.opening.replace(":", "h")} –{" "}
                      {siteConfig.hours.closing.replace(":", "h")}
                    </div>
                  </div>
                  <div className="flex items-start gap-2 rounded-md bg-sky-deep/5 p-4 text-sm text-metal-dark">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    <span>
                      Dernière entrée à{" "}
                      <strong className="text-sky-deep">
                        {siteConfig.hours.ticketClose.replace(":", "h")}
                      </strong>
                      . Comptez environ 2 heures de visite.
                    </span>
                  </div>
                </div>

                <div className="mt-8 rounded-md border border-copper/30 bg-copper/5 p-4 text-sm">
                  <strong className="text-copper">
                    Groupes & scolaires :
                  </strong>{" "}
                  <span className="text-metal-dark">
                    accueil sur rendez-vous toute l'année.
                  </span>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <Ticket className="h-10 w-10 text-copper" />
              <h2 className="fluid-h3 mt-6 font-display text-sky-deep">
                Tarifs d'entrée
              </h2>
              <ul className="mt-8 divide-y divide-sky-deep/8 border-y border-sky-deep/8">
                {tarifs.map((t) => (
                  <li
                    key={t.label}
                    className="flex items-baseline justify-between gap-6 py-5"
                  >
                    <div>
                      <div className="font-display text-xl text-sky-deep">
                        {t.label}
                      </div>
                      {t.note && (
                        <div className="mt-0.5 text-xs text-metal-dark">
                          {t.note}
                        </div>
                      )}
                    </div>
                    <div className="font-display text-2xl text-copper">
                      {t.price}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap gap-3">
                <MagneticButton
                  href="/visiter/groupes-scolaires"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Groupes & scolaires
                </MagneticButton>
                <MagneticButton href="/contact" variant="ghost">
                  Nous contacter
                </MagneticButton>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12 lg:items-center">
            <SectionReveal className="lg:col-span-5">
              <p className="eyebrow">Calendrier d'ouverture</p>
              <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                Quand venir ?
              </h2>
              <p className="mt-6 text-pretty text-metal-dark">
                Le musée est ouvert d'avril à fin septembre. En mai, juin et
                septembre : mercredis, samedis et dimanches. En juillet et août :
                tous les jours sauf le lundi.
              </p>
              <p className="mt-4 text-sm text-metal-dark">
                Hors saison, les groupes et scolaires sont accueillis sur
                rendez-vous toute l'année.
              </p>
            </SectionReveal>

            <SectionReveal delay={0.1} className="lg:col-span-7">
              <div className="overflow-hidden rounded-lg border border-sky-deep/8 bg-ivory p-6 shadow-[var(--shadow-soft)]">
                <Image
                  src="/images/visiter/calendrier-ouverture.jpg"
                  alt="Calendrier d'ouverture du Morbihan Aéro Musée"
                  width={820}
                  height={300}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className="grain bg-sky-deep py-24 text-ivory lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-2xl">
            <p className="eyebrow text-copper">Bon à savoir</p>
            <h2 className="fluid-h2 mt-4 font-display text-balance">
              Une visite confortable, pour tous.
            </h2>
          </SectionReveal>

          <StaggerReveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Accessibility,
                title: "Accessibilité PMR",
                body: "L'intégralité du musée est accessible aux personnes à mobilité réduite.",
              },
              {
                icon: Users,
                title: "Visites guidées",
                body: "Sur demande pour les groupes constitués, en français.",
              },
              {
                icon: Clock,
                title: "Durée moyenne",
                body: "Comptez 2 heures pour parcourir les trois hangars sans précipitation.",
              },
              {
                icon: Info,
                title: "Parking gratuit",
                body: "Stationnement libre devant le musée, autocars bienvenus.",
              },
            ].map((f) => (
              <StaggerItem key={f.title}>
                <div className="h-full rounded-lg border border-ivory/10 bg-sky-mid/20 p-6 transition hover:border-copper/40 hover:bg-sky-mid/40">
                  <f.icon className="h-5 w-5 text-copper" />
                  <h3 className="mt-6 font-display text-xl">{f.title}</h3>
                  <p className="mt-3 text-sm text-ivory/70">{f.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>
    </>
  );
}
