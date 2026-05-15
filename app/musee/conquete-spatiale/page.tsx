import { PageHero } from "@/components/PageHero";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { buildMetadata } from "@/lib/seo";
import { Rocket } from "lucide-react";

export const metadata = buildMetadata({
  title: "Hangar H3 — Conquête spatiale",
  description:
    "Hall entièrement consacré à la conquête spatiale, de Spoutnik à Apollo 11 et au-delà. Maquettes de Saturn V, navette spatiale, programme Ariane, stations orbitales : un voyage hors atmosphère au Morbihan Aéro Musée.",
  path: "/musee/conquete-spatiale",
});

const programs = [
  {
    name: "Apollo 11",
    year: "1969",
    body: "Le premier homme sur la Lune. Reconstitutions, archives et maquettes du module lunaire LEM, de la fusée Saturn V et de la combinaison Neil Armstrong.",
  },
  {
    name: "Saturn V",
    year: "1967-1973",
    body: "La fusée la plus puissante jamais construite. Maquette à grande échelle, coupe technique des étages, documentation des missions Apollo.",
  },
  {
    name: "Navette spatiale",
    year: "1981-2011",
    body: "L'orbiter américain, ses 135 missions, ses ambitions et ses tragédies. Maquettes, photographies et témoignages.",
  },
  {
    name: "Programme Ariane",
    year: "1979 → aujourd'hui",
    body: "Le lanceur européen, de la première Ariane 1 jusqu'à Ariane 6. La conquête spatiale vue depuis Kourou et l'Europe.",
  },
  {
    name: "Stations spatiales",
    year: "1971 → aujourd'hui",
    body: "De Saliout à la Station Spatiale Internationale, en passant par Mir : 50 ans de vie permanente en orbite.",
  },
  {
    name: "Missions actuelles",
    year: "2026 →",
    body: "Artemis, Mars, exoplanètes : un regard sur les programmes spatiaux contemporains.",
  },
];

export default function ConqueteSpatialePage() {
  return (
    <>
      <PageHero
        eyebrow="Hangar H3"
        title="Conquête spatiale."
        description="De Spoutnik aux premiers pas sur la Lune, des navettes américaines au lanceur européen Ariane : le hangar H3 retrace 70 ans d'exploration spatiale, le premier homme sur la Lune en figure de proue."
        breadcrumbs={[
          { name: "Le Musée", path: "/musee/hangars" },
          { name: "Hangar H3 — Conquête spatiale", path: "/musee/conquete-spatiale" },
        ]}
        backgroundImage="/images/hangars/conquete-spatiale.jpg"
        backgroundAlt="Salle conquête spatiale avec Ariane 5 et Saturn V"
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="fluid-h2 font-display text-sky-deep text-balance">
              "That's one small step for man, one giant leap for mankind."
            </h2>
            <p className="mt-6 text-pretty text-metal-dark">
              Neil Armstrong, 21 juillet 1969. Le hangar H3 s'organise autour
              de cette phrase qui change l'humanité — et la replace dans la
              grande histoire de la conquête spatiale, de Spoutnik aux missions
              contemporaines.
            </p>
          </SectionReveal>

          <StaggerReveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((p) => (
              <StaggerItem key={p.name}>
                <article className="group relative h-full overflow-hidden rounded-lg border border-sky-deep/8 bg-cream p-8 transition-all duration-500 hover:border-copper/40 hover:shadow-[var(--shadow-soft)]">
                  <div className="flex items-center justify-between">
                    <Rocket className="h-6 w-6 text-copper" />
                    <span className="font-display text-2xl text-sky-mid/40">
                      {p.year}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-sky-deep">
                    {p.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-metal-dark">
                    {p.body}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="grain bg-sky-deep py-24 text-ivory lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-3xl">
            <p className="eyebrow text-copper">L'exposition en chiffres</p>
            <h2 className="fluid-h2 mt-4 font-display text-balance">
              Une scénographie immersive.
            </h2>
            <p className="mt-6 text-pretty text-ivory/70">
              Le hangar H3 propose un parcours pédagogique accessible aux
              enfants comme aux adultes, organisé autour de maquettes
              spectaculaires, de panneaux explicatifs et de films d'archives.
            </p>
          </SectionReveal>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                value: "9",
                label: "Maquettes grandes (3-4 m)",
                detail: "Navette Columbia, Saturn V, pas de tir ELA 2 Kourou, stations spatiales, fusées Ariane",
              },
              {
                value: "16",
                label: "Maquettes sous vitrines",
                detail: "Engins spatiaux et lanceurs historiques en modèles réduits",
              },
              {
                value: "60",
                label: "Panneaux explicatifs",
                detail: "L'histoire complète de la conquête spatiale, des origines à aujourd'hui",
              },
              {
                value: "12",
                label: "Vidéos thématiques",
                detail: "Films courts avec effets audiovisuels retraçant les grandes missions",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-ivory/10 bg-sky-mid/20 p-6 transition hover:border-copper/40 hover:bg-sky-mid/40"
              >
                <div className="font-display text-5xl text-copper-bright lg:text-6xl">
                  {stat.value}
                </div>
                <div className="mt-3 text-xs uppercase tracking-[0.2em] text-copper">
                  {stat.label}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>

          <SectionReveal className="mt-16 rounded-lg border border-copper/30 bg-copper/5 p-8 lg:p-10">
            <p className="eyebrow text-copper">Pièce maîtresse</p>
            <h3 className="mt-3 font-display text-3xl text-balance">
              Apollo 11 — 21 juillet 1969.
            </h3>
            <p className="mt-4 text-ivory/80">
              Le hangar H3 présente des images d'archives du premier pas de
              l'Homme sur la Lune, moment fondateur de l'exploration humaine
              de l'espace.
            </p>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
