export type Hangar = {
  slug: string;
  number: string;
  title: string;
  theme: string;
  description: string;
  highlights: string[];
  href: string;
  image: string;
};

export const hangars: Hangar[] = [
  {
    slug: "histoire-aerodrome",
    number: "H2",
    title: "Histoire de l'aérodrome",
    theme: "De 1909 à nos jours",
    description:
      "Un siècle d'aviation à Vannes raconté dans un hangar inscrit aux monuments historiques. Un diorama de 12 m² reconstitue le terrain à ses différentes époques, entouré d'avions emblématiques du patrimoine breton.",
    highlights: [
      "Mauboussin Corsaire",
      "Planeur Schneider SG-38",
      "Pou du Ciel",
      "Caudron C.800",
      "Étendard IV",
    ],
    href: "/musee/histoire-aerodrome",
    image: "/images/hangars/hangar-h2-renove.jpg",
  },
  {
    slug: "conquete-spatiale",
    number: "H3",
    title: "Conquête spatiale",
    theme: "De Spoutnik à Apollo, et au-delà",
    description:
      "Hall entièrement consacré à l'aventure spatiale, des premiers tirs à la Lune. Le hangar H3 met en lumière Apollo 11, les programmes Saturn V, Ariane, les stations orbitales et les missions actuelles.",
    highlights: [
      "Maquette Saturn V",
      "Maquette navette spatiale",
      "Programme Ariane",
      "Stations spatiales (Mir, ISS)",
      "Apollo 11 — Premier pas sur la Lune",
    ],
    href: "/musee/conquete-spatiale",
    image: "/images/hangars/conquete-spatiale.jpg",
  },
  {
    slug: "aeronautique",
    number: "H4",
    title: "Aéronautique",
    theme: "Techniques, moteurs et instruments",
    description:
      "Une plongée dans la mécanique du vol : moteurs en coupe, instruments de bord, équipements de pilotage, sièges éjectables et matériel de maintenance. Le hangar des passionnés de technique.",
    highlights: [
      "Moteurs en étoile et en ligne",
      "Instruments de bord d'époque",
      "Sièges éjectables",
      "Outillage de maintenance",
      "Équipements pilote",
    ],
    href: "/musee/aeronautique",
    image: "/images/hangars/cockpit-instruments.jpg",
  },
];
