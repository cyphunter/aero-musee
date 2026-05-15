import { PageHero } from "@/components/PageHero";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { MagneticButton } from "@/components/MagneticButton";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import {
  Heart,
  Sparkles,
  Users,
  BookOpen,
  ArrowUpRight,
  CreditCard,
  Mail,
} from "lucide-react";

export const metadata = buildMetadata({
  title: "Adhérer à l'association",
  description:
    "Rejoignez les passionnés du Morbihan Aéro Musée. Cotisation annuelle 35 € (plus de 35 ans) ou 25 € (25 ans et moins). Adhésion en ligne sécurisée ou par bulletin papier. Soutenez la sauvegarde du patrimoine aéronautique breton.",
  path: "/association/adherer",
});

const advantages = [
  {
    icon: Sparkles,
    title: "Accès illimité au musée",
    body: "Entrée gratuite toute la saison pour vous et un accompagnant.",
  },
  {
    icon: Users,
    title: "Vie associative",
    body: "Participez aux assemblées générales, aux projets et à la vie de l'association.",
  },
  {
    icon: BookOpen,
    title: "Lettre interne",
    body: "Recevez régulièrement les nouvelles internes : restaurations, acquisitions, événements.",
  },
  {
    icon: Heart,
    title: "Soutenir le patrimoine",
    body: "Votre cotisation finance directement la conservation et la valorisation des collections.",
  },
];

const cotisations = [
  {
    age: "Plus de 35 ans",
    price: "35 €",
    note: "Tarif standard, valable du 1ᵉʳ janvier au 31 décembre.",
  },
  {
    age: "25 ans et moins",
    price: "25 €",
    note: "Tarif jeune. Autorisation parentale requise pour les mineurs.",
  },
];

export default function AdhererPage() {
  const subject = encodeURIComponent("Demande d'adhésion à l'association");
  const benevolatSubject = encodeURIComponent("Bénévolat au MAM");

  return (
    <>
      <PageHero
        eyebrow="L'association"
        title="Adhérer."
        description="Rejoignez les passionnés du MAM. L'adhésion permet de soutenir concrètement la sauvegarde du patrimoine aéronautique en Bretagne et de participer à la vie de l'association."
        breadcrumbs={[
          { name: "L'Association", path: "/association" },
          { name: "Adhérer", path: "/association/adherer" },
        ]}
        backgroundImage="/images/association/groupe-alcyon.jpg"
        backgroundAlt="Les bénévoles du MAM"
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-5">
              <p className="eyebrow">Devenir adhérent</p>
              <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                Une adhésion, un engagement.
              </h2>
              <p className="fluid-lead mt-6 text-pretty text-metal-dark">
                Adhérer au Morbihan Aero Musée, c'est rejoindre une communauté
                de passionnés qui œuvre au quotidien pour préserver et
                transmettre l'histoire de l'aviation en Bretagne. L'envie de
                s'impliquer et de partager est l'essentiel — aucune compétence
                spécifique n'est requise.
              </p>
              <p className="mt-4 text-metal-dark">
                L'adhésion couvre l'année civile (du 1ᵉʳ janvier au 31 décembre)
                et ouvre l'accès à la vie associative, aux assemblées générales
                et aux projets en cours.
              </p>
            </SectionReveal>

            <SectionReveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <StaggerReveal className="grid gap-4 sm:grid-cols-2">
                {advantages.map((a) => (
                  <StaggerItem key={a.title}>
                    <div className="h-full rounded-lg border border-sky-deep/8 bg-cream p-6 transition hover:border-copper/40 hover:shadow-[var(--shadow-soft)]">
                      <a.icon className="h-5 w-5 text-copper" />
                      <h3 className="mt-6 font-display text-xl text-sky-deep">
                        {a.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-metal-dark">
                        {a.body}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerReveal>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className="grain bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-2xl">
            <p className="eyebrow">Tarifs</p>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              Cotisation individuelle annuelle.
            </h2>
            <p className="mt-6 text-pretty text-metal-dark">
              L'adhésion couvre une année civile complète, du 1ᵉʳ janvier au
              31 décembre.
            </p>
          </SectionReveal>

          <div className="grid gap-4 md:grid-cols-2">
            {cotisations.map((c) => (
              <div
                key={c.age}
                className="rounded-lg border border-sky-deep/8 bg-ivory p-8 lg:p-10"
              >
                <p className="eyebrow text-copper">{c.age}</p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-6xl text-sky-deep lg:text-7xl">
                    {c.price}
                  </span>
                  <span className="text-sm uppercase tracking-[0.2em] text-metal-dark">
                    / an
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-metal-dark">
                  {c.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-4 lg:grid-cols-2">
            <div className="rounded-lg border border-sky-deep/10 bg-ivory p-8 lg:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-deep text-copper">
                <CreditCard className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-display text-2xl text-sky-deep">
                Adhésion en ligne
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-metal-dark">
                Réglez par carte bancaire via la plateforme sécurisée
                AssoConnect. Vos données personnelles sont protégées
                conformément au RGPD.
              </p>
              <div className="mt-6">
                <MagneticButton
                  href={`mailto:${siteConfig.contact.email}?subject=${subject}`}
                  external
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Demander le lien d'adhésion
                </MagneticButton>
              </div>
            </div>

            <div className="rounded-lg border border-sky-deep/10 bg-ivory p-8 lg:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-deep text-copper">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-display text-2xl text-sky-deep">
                Par courrier
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-metal-dark">
                Téléchargez le bulletin d'adhésion, envoyez-le complété avec
                votre chèque à l'ordre de <em>Morbihan Aero Musée</em> à
                l'adresse du siège.
              </p>
              <address className="mt-4 not-italic text-sm text-metal-dark">
                {siteConfig.address.name}
                <br />
                {siteConfig.address.street}
                <br />
                {siteConfig.address.postalCode} {siteConfig.address.city}
              </address>
              <div className="mt-6">
                <MagneticButton
                  href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Bulletin d'adhésion par courrier")}`}
                  external
                  variant="ghost"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Recevoir le bulletin
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grain bg-sky-deep py-24 text-ivory lg:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
          <SectionReveal>
            <p className="eyebrow text-copper">Compétences recherchées</p>
            <h2 className="fluid-h2 mt-4 font-display text-balance">
              Votre savoir-faire nous intéresse.
            </h2>
            <p className="mt-6 text-pretty text-ivory/75">
              Mécanique, menuiserie, peinture, électricité, archivage,
              médiation culturelle, communication, informatique : toutes les
              compétences sont les bienvenues. Que vous ayez une heure par
              semaine ou un jour par mois, votre contribution compte.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <MagneticButton
                href={`mailto:${siteConfig.contact.email}?subject=${benevolatSubject}`}
                external
                variant="secondary"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                Devenir bénévole
              </MagneticButton>
              <MagneticButton href="/contact" variant="outline">
                Nous contacter
              </MagneticButton>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
