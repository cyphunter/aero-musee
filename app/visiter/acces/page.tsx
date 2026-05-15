import { PageHero } from "@/components/PageHero";
import { SectionReveal } from "@/components/SectionReveal";
import { MagneticButton } from "@/components/MagneticButton";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import {
  Car,
  Train,
  Plane,
  Bus,
  MapPin,
  ArrowUpRight,
  Accessibility,
} from "lucide-react";

export const metadata = buildMetadata({
  title: "Accès au musée",
  description:
    "Le Morbihan Aéro Musée se trouve à Ker Haliguen, 56250 Monterblanc, sur l'aérodrome de Vannes – Golfe du Morbihan. À 20 min de Vannes, 1h20 de Rennes et 1h30 de Nantes. Parking gratuit. Accès en voiture, train, bus ou avion privé.",
  path: "/visiter/acces",
});

export default function AccesPage() {
  return (
    <>
      <PageHero
        eyebrow="Visiter"
        title="Accès."
        description="Le musée se trouve à Ker Haliguen, sur l'aérodrome de Vannes – Golfe du Morbihan, à 20 minutes du centre-ville. Parking gratuit, accès facile en voiture, train ou bus, et frais d'atterrissage offerts aux pilotes visiteurs."
        breadcrumbs={[
          { name: "Visiter", path: "/visiter/horaires-tarifs" },
          { name: "Accès", path: "/visiter/acces" },
        ]}
        backgroundImage="/images/site/aerodrome-plan.jpg"
        backgroundAlt="Plan de l'aérodrome et des hangars du musée"
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-5">
              <p className="eyebrow">Coordonnées</p>
              <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                Aérodrome de Vannes – Golfe du Morbihan.
              </h2>
              <address className="mt-8 not-italic">
                <div className="flex items-start gap-4">
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-deep text-copper">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="text-sky-deep">
                    <div className="font-display text-2xl">
                      {siteConfig.name}
                    </div>
                    <div className="mt-2 text-metal-dark">
                      {siteConfig.location.site}
                      <br />
                      {siteConfig.address.postalCode} {siteConfig.address.city}
                      <br />
                      Morbihan · Bretagne
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-4 text-xs uppercase tracking-[0.2em] text-copper">
                      <div>
                        OACI · {siteConfig.location.icao}
                      </div>
                      <div>
                        IATA · {siteConfig.location.iata}
                      </div>
                    </div>
                    <div className="mt-3 text-xs text-metal-dark">
                      GPS&nbsp;: {siteConfig.location.latitude}° N&nbsp;
                      · {Math.abs(siteConfig.location.longitude)}° W
                    </div>
                  </div>
                </div>
              </address>

              <div className="mt-8 rounded-md border border-copper/30 bg-copper/5 p-4 text-sm text-metal-dark">
                <div className="flex items-start gap-2">
                  <Accessibility className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                  <span>
                    L'accès aux <strong className="text-sky-deep">PMR</strong> est
                    possible dans l'ensemble du musée (hors intérieurs d'aéronefs).
                  </span>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <MagneticButton
                  href={`https://www.google.com/maps/dir/?api=1&destination=${siteConfig.location.latitude},${siteConfig.location.longitude}`}
                  external
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Itinéraire Google Maps
                </MagneticButton>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.1} className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-lg border border-sky-deep/8 bg-cream shadow-[var(--shadow-soft)]">
                <iframe
                  title={`Plan de l'accès au ${siteConfig.name}`}
                  src={`https://www.google.com/maps?q=${siteConfig.location.latitude},${siteConfig.location.longitude}&hl=fr&z=14&output=embed`}
                  className="h-[480px] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className="grain bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-2xl">
            <p className="eyebrow">Comment venir</p>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              Quatre façons d'arriver.
            </h2>
            <p className="mt-6 text-pretty text-metal-dark">
              Le musée est à 20 minutes de Vannes, 1h20 de Rennes et 1h30 de
              Nantes en voiture.
            </p>
          </SectionReveal>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Car,
                title: "En voiture",
                body: "Depuis Vannes, suivre la D767 en direction de Monterblanc puis les panneaux « Aérodrome ». Depuis Rennes ou Nantes, prendre la N165 puis la N166 jusqu'à Vannes.",
                detail: "Parking gratuit sur place",
              },
              {
                icon: Train,
                title: "En train",
                body: "Gare TGV de Vannes (Paris en 2h30, Rennes en 1h00). Taxi ou voiture de location depuis la gare, environ 15 minutes jusqu'au musée.",
                detail: "≈ 15 min depuis la gare",
              },
              {
                icon: Bus,
                title: "En bus",
                body: "Réseau Kicéo desservant Monterblanc depuis Vannes. Consulter les horaires avant votre venue, fréquence variable selon la saison.",
                detail: "Arrêt : Bourg de Monterblanc",
              },
              {
                icon: Plane,
                title: "En avion privé",
                body: `Aérodrome de Vannes-Monterblanc (${siteConfig.location.icao}), piste en dur. Les frais d'atterrissage sont offerts aux pilotes sur présentation d'un billet du musée.`,
                detail: "Atterrissage offert",
              },
            ].map((m) => (
              <div
                key={m.title}
                className="group h-full rounded-lg border border-sky-deep/8 bg-ivory p-6 transition hover:border-copper/40 hover:shadow-[var(--shadow-soft)]"
              >
                <m.icon className="h-6 w-6 text-copper transition-transform duration-500 group-hover:-rotate-6" />
                <h3 className="mt-6 font-display text-xl text-sky-deep">
                  {m.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-metal-dark">
                  {m.body}
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.15em] text-copper">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
