import { PageHero } from "@/components/PageHero";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { buildMetadata } from "@/lib/seo";
import { Cog, Gauge, Wrench, Shield, Cpu, Plane } from "lucide-react";

export const metadata = buildMetadata({
  title: "Hangar H4 — Aéronautique",
  description:
    "Découvrez la mécanique du vol : moteurs en coupe, instruments de bord, équipements de pilotage, sièges éjectables. Le hangar H4 du Morbihan Aéro Musée pour les passionnés de technique aéronautique.",
  path: "/musee/aeronautique",
});

const themes = [
  {
    icon: Cog,
    title: "Moteurs",
    body: "Du moteur en étoile à l'aube de l'aviation aux turboréacteurs modernes : pistons, cylindres en coupe, hélices et turbines présentés en coupe pour comprendre.",
  },
  {
    icon: Gauge,
    title: "Instruments de bord",
    body: "Altimètres, horizons artificiels, badins, gyroscopes : la planche de bord d'un pilote, époque par époque, du combiné aux écrans numériques.",
  },
  {
    icon: Shield,
    title: "Sièges éjectables",
    body: "Comment quitter un avion à 600 km/h ? Mécanisme, procédures, évolution depuis la Seconde Guerre mondiale.",
  },
  {
    icon: Wrench,
    title: "Outillage de maintenance",
    body: "L'arrière-cour des mécaniciens : outils, équipements de servitude, banc d'essai. La face cachée du vol.",
  },
  {
    icon: Plane,
    title: "Équipements pilote",
    body: "Combinaisons anti-G, casques, masques à oxygène, parachutes : ce que portent les pilotes de chasse et leurs équipiers.",
  },
  {
    icon: Cpu,
    title: "Électronique embarquée",
    body: "Radios, radars, balises, calculateurs : l'électronique qui a transformé l'aviation au tournant du XXIᵉ siècle.",
  },
];

export default function AeronautiquePage() {
  return (
    <>
      <PageHero
        eyebrow="Hangar H4"
        title="Aéronautique."
        description="Moteurs en coupe, instruments de bord, équipements de pilotage, outillage de maintenance : un hangar consacré à la mécanique et à la technique du vol pour les passionnés."
        breadcrumbs={[
          { name: "Le Musée", path: "/musee/hangars" },
          { name: "Hangar H4 — Aéronautique", path: "/musee/aeronautique" },
        ]}
        backgroundImage="/images/hangars/cockpit-instruments.jpg"
        backgroundAlt="Cockpit et instruments de bord"
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-2xl">
            <p className="eyebrow">Six univers techniques</p>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              Comprendre le vol par la matière.
            </h2>
            <p className="fluid-lead mt-6 text-pretty text-metal-dark">
              Le hangar H4 réunit ce que les visiteurs voient rarement : les
              entrailles d'un avion. Pièces démontées, vues en coupe,
              explications pédagogiques pour amateurs comme pour passionnés.
            </p>
          </SectionReveal>

          <StaggerReveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {themes.map((t) => (
              <StaggerItem key={t.title}>
                <div className="group relative h-full overflow-hidden rounded-lg border border-sky-deep/8 bg-cream p-8 transition-all duration-500 hover:border-copper/40 hover:shadow-[var(--shadow-soft)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-deep text-copper transition-transform duration-500 group-hover:rotate-90">
                    <t.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-sky-deep">
                    {t.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-metal-dark">
                    {t.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="grain bg-sky-deep py-24 text-ivory lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-3xl">
            <p className="eyebrow text-copper">Découvrez les avions et les moteurs</p>
            <h2 className="fluid-h2 mt-4 font-display text-balance">
              Une collection à l'intérieur et à l'extérieur.
            </h2>
            <p className="mt-6 text-pretty text-ivory/70">
              Le hangar H4 réunit aéronefs présentés à l'intérieur du bâtiment
              et appareils visibles sur l'aire extérieure. Les visites guidées
              sont proposées sur demande.
            </p>
          </SectionReveal>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-ivory/10 bg-sky-mid/20 p-8 lg:p-10">
              <p className="eyebrow text-copper">À l'intérieur du H4</p>
              <h3 className="mt-3 font-display text-2xl">
                Aéronefs sous toiture.
              </h3>
              <ul className="mt-8 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  <div>
                    <strong className="text-ivory">Fouga Magister CM-170</strong>
                    <p className="mt-1 text-ivory/60">
                      Premier avion d'entraînement à réaction au monde, élu OTAN 1954.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  <div>
                    <strong className="text-ivory">Morane-Saulnier MS.733 Alcyon</strong>
                    <p className="mt-1 text-ivory/60">
                      Triplace d'entraînement français de 1951, formation des pilotes militaires.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  <div>
                    <strong className="text-ivory">Pitts Special S1D</strong>
                    <p className="mt-1 text-ivory/60">
                      Biplan de voltige conçu par Curtis Pitts, multiple champion du monde.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-ivory/10 bg-sky-mid/20 p-8 lg:p-10">
              <p className="eyebrow text-copper">À l'extérieur du H4</p>
              <h3 className="mt-3 font-display text-2xl">
                Sur l'aire d'exposition.
              </h3>
              <ul className="mt-8 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  <div>
                    <strong className="text-ivory">Nord 2501 Noratlas</strong>
                    <p className="mt-1 text-ivory/60">
                      « La Grise », avion de transport militaire emblématique français.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  <div>
                    <strong className="text-ivory">Transall C-160</strong>
                    <p className="mt-1 text-ivory/60">
                      Successeur du Noratlas, fruit de la coopération franco-allemande.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  <div>
                    <strong className="text-ivory">Sikorsky H-34</strong>
                    <p className="mt-1 text-ivory/60">
                      Hélicoptère militaire engagé en Algérie et au Vietnam.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  <div>
                    <strong className="text-ivory">Lockheed T-33 Silver Star</strong>
                    <p className="mt-1 text-ivory/60">
                      Avion d'entraînement américain, plus de 6 500 exemplaires produits.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
