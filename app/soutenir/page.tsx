import { PageHero } from "@/components/PageHero";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { MagneticButton } from "@/components/MagneticButton";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { Heart, Building2, Package, HandHeart, ArrowUpRight, Receipt } from "lucide-react";

export const metadata = buildMetadata({
  title: "Soutenir le musée",
  description:
    "Quatre façons de soutenir le Morbihan Aéro Musée : don particulier (réduction d'impôt 66%), mécénat entreprise (60%), don d'objets aéronautiques, bénévolat. L'association est reconnue d'intérêt général.",
  path: "/soutenir",
});

const options = [
  {
    icon: Heart,
    title: "Don particulier",
    fiscal: "Réduction d'impôt de 66%",
    body: "Vos dons financent la restauration des aéronefs, l'entretien des collections et la transmission de la passion aéronautique aux nouvelles générations.",
    benefits: [
      "Restauration et conservation des avions",
      "Entretien des trois hangars historiques",
      "Médiation culturelle et accueil du public",
      "Reçu fiscal délivré",
    ],
  },
  {
    icon: Building2,
    title: "Mécénat d'entreprise",
    fiscal: "Réduction d'impôt de 60%",
    body: "Associez votre entreprise à un projet patrimonial fort. Soutenez nos expositions, événements ou la restauration d'un appareil spécifique. Partenariats personnalisables.",
    benefits: [
      "Soutien matériel et culturel",
      "Financement d'expositions et événements",
      "Visibilité auprès des visiteurs",
      "Partenariats sur mesure",
    ],
  },
  {
    icon: Package,
    title: "Don de matériel",
    fiscal: "Pour les collections",
    body: "Vous possédez un avion, une pièce mécanique, des documents techniques ou historiques liés à l'aéronautique ? Le musée peut accueillir et conserver votre patrimoine.",
    benefits: [
      "Aéronefs, pièces, équipements",
      "Documentation technique et historique",
      "Archives, photographies, témoignages",
      "Évaluation par notre commission",
    ],
  },
  {
    icon: HandHeart,
    title: "Bénévolat",
    fiscal: "Donnez du temps",
    body: "Le musée vit grâce à ses bénévoles. Mécanique, menuiserie, peinture, électricité, archivage, médiation, communication, informatique : toutes les compétences sont les bienvenues.",
    benefits: [
      "Restauration et entretien",
      "Accueil et médiation",
      "Archivage et documentation",
      "Communication et numérique",
    ],
  },
];

export default function SoutenirPage() {
  return (
    <>
      <PageHero
        eyebrow="Soutenir"
        title="Soutenir le musée."
        description="Le Morbihan Aéro Musée œuvre pour la préservation du patrimoine aéronautique, la transmission de la mémoire et la valorisation de l'histoire de l'aviation en Bretagne. Votre soutien est essentiel."
        breadcrumbs={[
          { name: "Soutenir", path: "/soutenir" },
        ]}
        backgroundImage="/images/hangars/hangar-h2-renove.jpg"
        backgroundAlt="Hangar H2 reconstruit grâce aux soutiens"
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mx-auto mb-20 max-w-3xl text-center">
            <p className="eyebrow">Pourquoi nous soutenir</p>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              Préserver, transmettre, partager.
            </h2>
            <p className="fluid-lead mt-6 text-pretty text-metal-dark">
              Association loi 1901 reconnue d'intérêt général depuis{" "}
              {siteConfig.legal.interestGeneralYear}, le MAM ne vit que par
              l'engagement de ses bénévoles et la générosité de ses soutiens.
              Particuliers, entreprises, donateurs d'objets : chaque
              contribution prolonge la mémoire aéronautique en Bretagne.
            </p>
          </SectionReveal>

          <StaggerReveal className="grid gap-4 md:grid-cols-2">
            {options.map((opt) => (
              <StaggerItem key={opt.title}>
                <article className="group h-full rounded-lg border border-sky-deep/8 bg-cream p-8 transition hover:border-copper/40 hover:shadow-[var(--shadow-soft)] lg:p-10">
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-deep text-copper transition-transform duration-500 group-hover:rotate-12">
                      <opt.icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-copper/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-copper">
                      {opt.fiscal}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-3xl text-sky-deep text-balance">
                    {opt.title}
                  </h3>
                  <p className="mt-4 text-metal-dark">{opt.body}</p>
                  <ul className="mt-6 space-y-2 text-sm text-metal-dark">
                    {opt.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-copper" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="grain bg-sky-deep py-24 text-ivory lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <SectionReveal className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <Receipt className="h-6 w-6 text-copper" />
                <p className="eyebrow text-copper">Avantage fiscal</p>
              </div>
              <h2 className="fluid-h2 mt-4 font-display text-balance">
                Vos dons sont déductibles à 66%.
              </h2>
              <p className="mt-6 text-ivory/75">
                Reconnue d'intérêt général depuis {siteConfig.legal.interestGeneralYear},
                l'association vous délivre un reçu fiscal pour chaque don. Un
                don de 100 € ne vous coûte réellement que 34 € après réduction
                d'impôt.
              </p>
              <p className="mt-4 text-ivory/75">
                Pour les entreprises, les dons sont déductibles à 60% du montant
                versé, dans la limite de 0,5% du chiffre d'affaires.
              </p>
            </SectionReveal>

            <SectionReveal delay={0.2} className="lg:col-span-4 lg:col-start-9">
              <div className="rounded-lg border border-ivory/10 bg-sky-mid/20 p-8">
                <div className="text-xs uppercase tracking-[0.2em] text-copper">
                  Exemple
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-5xl text-ivory">100</span>
                  <span className="text-2xl text-ivory/60">€</span>
                </div>
                <div className="mt-1 text-sm text-ivory/60">Don versé</div>
                <div className="my-6 h-px bg-ivory/10" />
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-5xl text-copper-bright">
                    34
                  </span>
                  <span className="text-2xl text-copper">€</span>
                </div>
                <div className="mt-1 text-sm text-ivory/60">
                  Coût réel après réduction d'impôt
                </div>
              </div>
            </SectionReveal>
          </div>

          <SectionReveal className="mt-16 flex flex-wrap justify-center gap-3">
            <MagneticButton
              href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Don au Morbihan Aéro Musée")}`}
              external
              variant="secondary"
              icon={<ArrowUpRight className="h-4 w-4" />}
            >
              Je souhaite faire un don
            </MagneticButton>
            <MagneticButton href="/association/adherer" variant="outline">
              Adhérer à l'association
            </MagneticButton>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
