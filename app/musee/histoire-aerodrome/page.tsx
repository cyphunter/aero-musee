import { PageHero } from "@/components/PageHero";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Hangar H2 — Histoire de l'aérodrome",
  description:
    "L'histoire de l'aérodrome de Vannes-Monterblanc et de l'aéronautique locale, de 1909 à nos jours. Diorama de 12 m², avions emblématiques du patrimoine breton dans un hangar inscrit aux monuments historiques.",
  path: "/musee/histoire-aerodrome",
});

const timeline = [
  {
    year: "1909",
    title: "Les pionniers",
    body: "Premiers vols à proximité de Vannes, à l'aube de l'aviation civile.",
  },
  {
    year: "1925",
    title: "Naissance de l'aérodrome",
    body: "L'aérodrome militaire de Vannes-Meucon est officiellement créé. Le centenaire sera célébré en septembre 2026.",
  },
  {
    year: "1940",
    title: "Hangars de la Luftwaffe",
    body: "Construction des trois hangars actuels sous l'occupation, en 1940-1941. Architecture aéronautique typique de la période.",
  },
  {
    year: "1944",
    title: "Libération",
    body: "L'aérodrome est progressivement remis en service par les forces alliées après la libération de la Bretagne.",
  },
  {
    year: "1960",
    title: "Aviation légère",
    body: "Développement de l'aéroclub et de l'école de vol à voile, formation des pilotes amateurs.",
  },
  {
    year: "1990",
    title: "Renaissance civile",
    body: "L'aérodrome de Vannes devient une plateforme civile importante du sud-Bretagne, mêlant aviation d'affaires et aviation de loisir.",
  },
  {
    year: "2014",
    title: "Naissance du MAM",
    body: "Création de l'Association Morbihan Aero Musée, le 23 mai 2014, pour préserver le patrimoine aéronautique local.",
  },
  {
    year: "2026",
    title: "Centenaire",
    body: "Réouverture du Hangar H2 restauré et célébration des 100 ans de l'aérodrome les 26 et 27 septembre.",
  },
];

const collection = [
  {
    name: "Mauboussin Corsaire",
    desc: "Biplace de tourisme français des années 1930.",
  },
  {
    name: "Planeur Schneider SG-38",
    desc: "Planeur d'initiation allemand de 1938, témoin direct de l'apprentissage du vol sans moteur.",
  },
  {
    name: "Pou du Ciel",
    desc: "L'aviation populaire d'Henri Mignet, projet utopique des années 1930.",
  },
  {
    name: "Caudron C.800",
    desc: "Planeur biplace français, instrument majeur de l'enseignement après-guerre.",
  },
  {
    name: "Étendard IV",
    desc: "Premier avion à réaction embarqué français, en service de 1962 à 2000.",
  },
];

export default function HistoireAerodromePage() {
  return (
    <>
      <PageHero
        eyebrow="Hangar H2"
        title="Histoire de l'aérodrome."
        description="De 1909 à nos jours, plus d'un siècle d'aviation à Vannes raconté dans un hangar inscrit aux monuments historiques. Un diorama de 12 m² reconstitue le terrain à ses différentes époques."
        breadcrumbs={[
          { name: "Le Musée", path: "/musee/hangars" },
          { name: "Hangar H2 — Histoire de l'aérodrome", path: "/musee/histoire-aerodrome" },
        ]}
        backgroundImage="/images/hangars/hangar-h2-renove.jpg"
        backgroundAlt="Hangar H2 restauré à l'identique"
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-5">
              <p className="eyebrow">Repères chronologiques</p>
              <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                Un siècle, plusieurs vies.
              </h2>
              <p className="mt-8 text-pretty text-metal-dark">
                L'aérodrome de Vannes-Monterblanc traverse l'histoire du XXᵉ
                siècle : pionniers, occupation, libération, aviation civile,
                puis renaissance patrimoniale. Chaque période a laissé son
                empreinte dans nos collections.
              </p>
            </SectionReveal>

            <div className="lg:col-span-6 lg:col-start-7">
              <StaggerReveal className="relative space-y-12 border-l border-sky-deep/15 pl-10">
                {timeline.map((step) => (
                  <StaggerItem key={step.year}>
                    <div className="relative">
                      <span className="absolute -left-[51px] flex h-10 w-10 items-center justify-center rounded-full border border-copper bg-ivory font-display text-sm text-copper">
                        ●
                      </span>
                      <p className="font-display text-3xl text-copper">
                        {step.year}
                      </p>
                      <h3 className="mt-2 font-display text-xl text-sky-deep">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-metal-dark">
                        {step.body}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-12 max-w-3xl">
            <p className="eyebrow">Le récit du H2</p>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              Inscrit aux monuments historiques en 2024.
            </h2>
            <p className="mt-6 text-pretty text-metal-dark">
              Les hangars, dont le n°2, sont des structures témoins de la
              Seconde Guerre mondiale. Le Hangar 2 est dédié à l'histoire de
              l'aérodrome de Vannes et de l'aviation locale, depuis les débuts
              jusqu'à aujourd'hui.
            </p>
          </SectionReveal>

          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6 text-metal-dark">
              <p className="fluid-lead">
                Le bâtiment est inscrit au titre des monuments historiques
                depuis le 30 décembre 2024 et a bénéficié d'une restauration
                soutenue par la DRAC, la Région, le Département et la
                Fondation du Patrimoine.
              </p>
              <p>
                À l'intérieur, une présentation historique complète de
                l'aérodrome retrace sa création en 1909, l'arrivée des
                Américains en 1917, son développement dans l'entre-deux-guerres
                au travers de l'aviation populaire, et sa transformation en
                base militaire sous occupation allemande en 1940-1944. Durant
                cette période, 36 hangars sont construits pour recevoir les
                bombardiers Heinkel He 111 du Kampfgeschwader 100 « Viking ».
              </p>
              <p>
                Le parcours d'exposition combine{" "}
                <strong className="text-sky-deep">
                  panneaux explicatifs, maquettes détaillées et vidéos
                </strong>{" "}
                illustrant l'histoire aéronautique locale. Au cœur du dispositif :
                un diorama de 12 m² qui reconstitue le terrain dans ses
                configurations successives.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-copper/30 bg-copper/5 p-6 lg:p-8">
                <p className="eyebrow text-copper">Aéronefs visibles dans le H2</p>
                <ul className="mt-6 space-y-3 text-sm text-metal-dark">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                    <span><strong className="text-sky-deep">Étendard IV</strong> — avion d'attaque embarqué Dassault</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                    <span><strong className="text-sky-deep">Caudron C.800</strong> — planeur biplace d'entraînement</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                    <span><strong className="text-sky-deep">Mauboussin Corsaire</strong> — aviation populaire d'avant-guerre</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                    <span><strong className="text-sky-deep">Pou du Ciel</strong> — ultra-léger des années 1930 d'Henri Mignet</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                    <span><strong className="text-sky-deep">Planeur Schneider SG-38</strong> — planeur de formation allemand</span>
                  </li>
                </ul>
                <div className="mt-6 border-t border-copper/20 pt-6 text-xs text-metal-dark">
                  À l'extérieur du hangar, un <strong className="text-sky-deep">F-4 Phantom II</strong> complète la collection.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grain bg-sky-deep py-24 text-ivory lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-2xl">
            <p className="eyebrow text-copper">Aéronefs présentés dans le H2</p>
            <h2 className="fluid-h2 mt-4 font-display text-balance">
              Des appareils témoins de chaque époque.
            </h2>
          </SectionReveal>

          <StaggerReveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {collection.map((item) => (
              <StaggerItem key={item.name}>
                <div className="group relative h-full overflow-hidden rounded-lg border border-ivory/10 bg-sky-mid/20 p-8 transition hover:border-copper/40 hover:bg-sky-mid/40">
                  <div className="font-display text-3xl text-copper/30 transition group-hover:text-copper">
                    ✈
                  </div>
                  <h3 className="mt-6 font-display text-2xl">{item.name}</h3>
                  <p className="mt-3 text-sm text-ivory/70">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>
    </>
  );
}
