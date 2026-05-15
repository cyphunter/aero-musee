export type PressItem = {
  outlet: string;
  date: string;
  type: "local" | "specialise";
  title?: string;
  excerpt?: string;
  image?: string;
};

export const press: PressItem[] = [
  {
    outlet: "Ouest-France",
    date: "2026-05-02",
    type: "local",
    title: "Le Morbihan Aéro Musée rouvre avec un hangar n°2 rénové à l'identique",
    image: "/images/press/01-rouverture-hangar.jpg",
  },
  {
    outlet: "Le Télégramme",
    date: "2026-01-13",
    type: "local",
    title: "Le Morbihan Aéro Musée prépare le centenaire de l'aérodrome",
    image: "/images/press/04-nouveau-hangar.jpg",
  },
  {
    outlet: "Ouest-France",
    date: "2025-11-03",
    type: "local",
    title: "Le Morbihan Aéro Musée accueille un nouvel avion : un MS.733 Alcyon",
    image: "/images/press/10-nouvel-avion.jpg",
  },
  {
    outlet: "Le Mag des Infos",
    date: "2025-12-01",
    type: "local",
    title: "Travaux sur le Hangar n°2 : un chantier de mémoire",
    image: "/images/press/05-travaux-hangar.jpg",
  },
  {
    outlet: "Ouest-France",
    date: "2025-06-18",
    type: "local",
    title: "Rescapé de l'Histoire, le hangar aéronautique revit",
    image: "/images/press/02-rescape-histoire.jpg",
  },
  {
    outlet: "Ouest-France",
    date: "2025-04-16",
    type: "local",
    title: "Le MAM attend son nouveau hangar : 8 500 visiteurs en 2024",
    image: "/images/press/06-enrichit-collections.jpg",
  },
  {
    outlet: "Ouest-France",
    date: "2025-04-09",
    type: "local",
    title: "L'aérodrome fait peau neuve avec le chantier du hangar au musée",
    image: "/images/press/03-aerodrome-peau-neuve.jpg",
  },
  {
    outlet: "Ouest-France",
    date: "2025-04-09",
    type: "local",
    title: "Le Morbihan Aéro Musée enrichit ses collections",
    image: "/images/press/08-restaure-monterblanc.jpg",
  },
];

export const pressSpecialise: PressItem[] = [
  {
    outlet: "Avions",
    date: "2025-02-01",
    type: "specialise",
    title: "Albert Preziosi, premier vainqueur du Normandie-Niemen",
    excerpt: "Magazine n°262 — Janvier/Février 2025",
    image: "/images/press/07-avions-magazine.jpg",
  },
  {
    outlet: "Patrimoine aéronautique du Pays Vannetais",
    date: "2024-09-01",
    type: "specialise",
    title: "Le Noratlas et le Transall : pièces emblématiques du MAM",
    image: "/images/press/11-patrimoine-vannetais-1.jpg",
  },
  {
    outlet: "Patrimoine aéronautique du Pays Vannetais",
    date: "2024-09-01",
    type: "specialise",
    title: "Le terrain de Vannes-Meucon en 1941",
    image: "/images/press/12-patrimoine-vannetais-2.jpg",
  },
  {
    outlet: "Patrimoine aéronautique du Pays Vannetais",
    date: "2024-09-01",
    type: "specialise",
    title: "Le Mauboussin Corsaire et le planeur SG 38",
    image: "/images/press/13-patrimoine-vannetais-3.jpg",
  },
  {
    outlet: "Patrimoine aéronautique du Pays Vannetais",
    date: "2024-09-01",
    type: "specialise",
    title: "L'aventure aéronautique locale en vitrines",
    image: "/images/press/14-patrimoine-vannetais-4.jpg",
  },
  {
    outlet: "Patrimoine aéronautique du Pays Vannetais",
    date: "2024-09-01",
    type: "specialise",
    title: "Le hangar n°3 et le F-4C Phantom II",
    image: "/images/press/15-patrimoine-vannetais-5.jpg",
  },
  {
    outlet: "Cockpit de l'Étendard IV",
    date: "2024-06-01",
    type: "specialise",
    title: "Vue intérieure : le cockpit de l'Étendard IV",
    image: "/images/press/09-etendard-cockpit.jpg",
  },
];
