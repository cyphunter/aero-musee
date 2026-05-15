import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionReveal, StaggerReveal, StaggerItem } from "@/components/SectionReveal";
import { hangars } from "@/lib/data/hangars";
import { buildMetadata } from "@/lib/seo";
import { ArrowUpRight, ShieldCheck, Landmark, Plane } from "lucide-react";

export const metadata = buildMetadata({
  title: "Les hangars — Pièces de musée",
  description:
    "Trois hangars trapézoïdaux construits par la Luftwaffe en 1940-1941 pour abriter les bombardiers Heinkel He 111. Six survivants en Europe — uniques en leur genre — dont le Hangar H2 inscrit aux monuments historiques le 30 décembre 2024.",
  path: "/musee/hangars",
});

const keyFigures = [
  { value: "35", label: "Hangars construits en 1940-41" },
  { value: "6", label: "Survivants aujourd'hui" },
  { value: "3", label: "Confiés au MAM" },
  { value: "2024", label: "Hangar H2 classé MH" },
];

export default function HangarsPage() {
  return (
    <>
      <PageHero
        eyebrow="Le musée"
        title="Des hangars de 1940, pièces de musée à eux seuls."
        description="Construits par la Luftwaffe entre 1940 et 1941 pour abriter les Heinkel He 111 du Kampfgeschwader 100 « Viking », les hangars trapézoïdaux de Vannes-Meucon sont les derniers de ce type encore debout en Europe. Le Hangar n°2 est inscrit aux monuments historiques depuis le 30 décembre 2024."
        breadcrumbs={[
          { name: "Les hangars", path: "/musee/hangars" },
        ]}
        backgroundImage="/images/hangars/hangar-h2-renove.jpg"
        backgroundAlt="Hangar H2 rénové"
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-3xl">
            <p className="eyebrow">Une page méconnue de l'histoire bretonne</p>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              Derrière les pistes, une histoire exceptionnelle.
            </h2>
            <p className="mt-6 text-pretty text-metal-dark">
              L'aérodrome de Vannes-Meucon est aujourd'hui un lieu familier aux
              passionnés d'aviation et aux habitants du territoire. Pourtant,
              derrière ses pistes et ses hangars subsiste une histoire
              exceptionnelle, étroitement liée à la Seconde Guerre mondiale.
            </p>
          </SectionReveal>

          <StaggerReveal className="grid gap-4 grid-cols-2 lg:grid-cols-4">
            {keyFigures.map((f) => (
              <StaggerItem key={f.label}>
                <div className="rounded-lg border border-sky-deep/8 bg-cream p-8">
                  <div className="font-display text-5xl text-sky-deep lg:text-6xl">
                    {f.value}
                  </div>
                  <div className="mt-3 text-xs uppercase tracking-[0.2em] text-metal-dark">
                    {f.label}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-5">
              <p className="eyebrow">Patrimoine bâti</p>
              <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                Une architecture aéronautique unique en Europe.
              </h2>
              <div className="mt-8 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-copper">
                  <ShieldCheck className="h-4 w-4" />
                  Hangar H2 inscrit aux monuments historiques (30/12/2024)
                </div>
                <div className="flex items-center gap-2 text-sm text-metal-dark">
                  <Landmark className="h-4 w-4 text-copper" />
                  Restauration soutenue par la DRAC, la Région, le Département et la Fondation du Patrimoine
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.1} className="lg:col-span-6 lg:col-start-7 space-y-6 text-metal-dark">
              <p className="fluid-lead text-pretty">
                Les hangars utilisés par l'association sont, à eux seuls, des
                pièces de musée. Le terrain est transformé en base militaire
                par les Allemands en 1940-41 et différents hangars y sont
                construits par la Luftwaffe pour abriter les Heinkel He 111
                destinés à bombarder l'Angleterre.
              </p>
              <p>
                Parmi ces ouvrages, 35 hangars de forme trapézoïdale sont
                réalisés. Aujourd'hui, seuls 6 hangars existent encore, tous
                situés au nord-ouest du terrain. Ce sont les seuls de ce type
                encore debout en Europe. Trois de ces hangars sont privés, et
                trois appartiennent à la commune de Monterblanc, qui héberge
                le Morbihan Aero Musée.
              </p>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16 max-w-3xl">
            <p className="eyebrow">Récit</p>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              De l'aviation populaire à la base allemande.
            </h2>
          </SectionReveal>

          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8 text-metal-dark">
              <div>
                <h3 className="font-display text-2xl text-sky-deep">
                  Un terrain d'aviation centenaire
                </h3>
                <p className="mt-4 leading-relaxed">
                  L'armée américaine crée en 1917 un aérodrome à Locqueltas ;
                  l'activité aérienne s'implante sur le site actuel,
                  officiellement reconnu d'utilité publique en 1924. Le terrain
                  de Vannes devient progressivement un centre important de
                  formation aéronautique. Dans l'entre-deux-guerres, il
                  accueille un aéro-club actif, des meetings aériens et une
                  école de pilotage militaire dans le cadre de l'aviation
                  populaire. À la veille de la guerre, les installations
                  restent modestes : un simple hangar métallique, quelques
                  bâtiments en bois et des avions légers.
                </p>
              </div>

              <div>
                <h3 className="font-display text-2xl text-sky-deep">
                  L'arrivée des Allemands en 1940
                </h3>
                <p className="mt-4 leading-relaxed">
                  Après la défaite française de juin 1940, l'aérodrome est
                  investi par la Luftwaffe. Les Allemands choisissent
                  Vannes-Meucon pour sa position stratégique : éloignée des
                  côtes trop exposées, proche des bases navales de Lorient et
                  de Saint-Nazaire, et bien reliée par le rail. Ils décident
                  d'en faire un véritable aérodrome militaire moderne, capable
                  d'accueillir des unités de bombardement, de chasse et de
                  reconnaissance.
                </p>
                <p className="mt-4 leading-relaxed">
                  Dès l'été 1940 s'installe le Kampfgeschwader 100 « Viking »,
                  une escadre d'élite équipée de bombardiers Heinkel 111,
                  spécialisée dans le bombardement de nuit guidé par
                  radiogoniométrie. Ces avions participent activement à la
                  bataille d'Angleterre.
                </p>
              </div>

              <div>
                <h3 className="font-display text-2xl text-sky-deep">
                  Un chantier colossal
                </h3>
                <p className="mt-4 leading-relaxed">
                  Entre 1940 et 1941, l'aérodrome est profondément transformé :
                  deux pistes en béton sont construites, des installations de
                  radioguidage, de défense et de transmissions sont mises en
                  place, ainsi que des baraquements pour plusieurs milliers de
                  soldats. Des entreprises locales, des travailleurs étrangers
                  et des prisonniers de guerre participent à ces travaux.
                </p>
              </div>

              <div>
                <h3 className="font-display text-2xl text-sky-deep">
                  Des hangars uniques en France
                </h3>
                <p className="mt-4 leading-relaxed">
                  L'élément le plus remarquable est la construction de 35
                  hangars spécialement conçus pour les Heinkel 111. Contrairement
                  aux hangars classiques, ils adoptent une forme trapézoïdale
                  épousant presque exactement le profil de l'avion. Cette
                  conception, unique en Europe, permet un camouflage efficace
                  et une utilisation optimisée de l'espace. Les avions y sont
                  rentrés à l'aide de tracteurs, puis ressortaient par leurs
                  propres moyens. Ces hangars, édifiés en béton, acier et
                  bois, témoignent du savoir-faire industriel de l'époque et
                  de l'importance stratégique accordée au site par l'occupant.
                </p>
              </div>

              <div>
                <h3 className="font-display text-2xl text-sky-deep">
                  Un aérodrome au cœur de la guerre
                </h3>
                <p className="mt-4 leading-relaxed">
                  Après le départ du KG 100 en 1941, de nombreuses autres
                  unités allemandes se succèdent à Vannes-Meucon : escadrilles
                  de chasse, de bombardement, de détection de mines, unités
                  météo et d'essais. Le terrain est régulièrement visé par les
                  bombardements alliés, notamment en 1943 et 1944. Lors de
                  leur retraite, les Allemands sabotent une partie des
                  installations. À partir de l'été 1944, les forces alliées
                  puis françaises utilisent à leur tour l'aérodrome.
                </p>
              </div>

              <div>
                <h3 className="font-display text-2xl text-sky-deep">
                  De la guerre à la mémoire
                </h3>
                <p className="mt-4 leading-relaxed">
                  Après 1946, le terrain redevient civil. La plupart des
                  hangars sont détruits ou démantelés, envahis par la
                  végétation ou vendus à la ferraille. Seuls six hangars
                  subsistent aujourd'hui, au nord-ouest de l'aérodrome. Leur
                  caractère unique et leur valeur historique ont conduit la
                  commune de Monterblanc et le Morbihan Aero Musée à engager
                  des démarches de protection et de restauration. Ces hangars
                  ne sont pas de simples bâtiments : ils constituent les
                  derniers témoins matériels d'un épisode majeur de l'histoire
                  locale et européenne.
                </p>
              </div>
            </div>

            <SectionReveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
              <div className="sticky top-32 space-y-4">
                <figure className="overflow-hidden rounded-lg border border-sky-deep/10">
                  <Image
                    src="/images/hangars/hangar-h2-renove.jpg"
                    alt="Hangar H2 restauré"
                    width={600}
                    height={400}
                    className="h-auto w-full"
                  />
                  <figcaption className="bg-cream px-4 py-3 text-xs uppercase tracking-[0.15em] text-metal-dark">
                    Hangar H2 — restauré à l'identique en 2026
                  </figcaption>
                </figure>
                <div className="rounded-lg border border-copper/30 bg-copper/5 p-6">
                  <p className="eyebrow text-copper">À retenir</p>
                  <p className="mt-3 text-sm leading-relaxed text-metal-dark">
                    Les hangars trapézoïdaux du MAM sont les{" "}
                    <strong className="text-sky-deep">
                      derniers de ce type encore debout en Europe
                    </strong>
                    . Le Hangar H2 a été inscrit aux monuments historiques le
                    30 décembre 2024 puis restauré avec le soutien de la DRAC,
                    de la Région Bretagne, du Département du Morbihan et de la
                    Fondation du Patrimoine.
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className="grain bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal className="mb-16">
            <p className="eyebrow">Visiter</p>
            <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
              Choisissez votre hangar.
            </h2>
          </SectionReveal>

          <StaggerReveal className="grid gap-4 lg:grid-cols-3">
            {hangars.map((h) => (
              <StaggerItem key={h.slug}>
                <Link
                  href={h.href}
                  className="group relative block h-full overflow-hidden rounded-lg border border-sky-deep/8 bg-ivory transition-all duration-500 hover:border-copper/40 hover:shadow-[var(--shadow-soft)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={h.image}
                      alt={h.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sky-deep/70 via-sky-deep/10 to-transparent" />
                    <span className="absolute left-6 top-6 font-display text-xs uppercase tracking-[0.3em] text-copper-bright">
                      Hangar {h.number}
                    </span>
                    <ArrowUpRight className="absolute right-6 top-6 h-5 w-5 text-ivory transition-transform duration-300 group-hover:rotate-45 group-hover:text-copper-bright" />
                  </div>
                  <div className="p-8 lg:p-10">
                    <h3 className="font-display text-3xl text-sky-deep text-balance">
                      {h.title}
                    </h3>
                    <p className="mt-2 text-sm italic text-copper">{h.theme}</p>
                    <p className="mt-6 text-sm leading-relaxed text-metal-dark">
                      {h.description}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="grain bg-sky-deep py-20 text-ivory">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionReveal>
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <p className="eyebrow text-copper">Préparer votre visite</p>
                <h2 className="fluid-h3 mt-3 font-display text-balance">
                  Les hangars vous attendent.
                </h2>
                <p className="mt-4 max-w-xl text-ivory/70">
                  Ouvert de mai à septembre, tous les jours de 14h à 18h30.
                  Visite couverte intégralement, accessible PMR.
                </p>
              </div>
              <Link
                href="/visiter/horaires-tarifs"
                className="inline-flex items-center gap-2 rounded-full bg-copper px-7 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-sky-deep transition hover:bg-copper-bright"
              >
                <Plane className="h-4 w-4" />
                Horaires & tarifs
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
