export type NewsItem = {
  slug: string;
  title: string;
  date: string;
  category: "event" | "ouverture" | "travaux" | "expo";
  excerpt: string;
  body: string;
  featured?: boolean;
  image?: string;
};

export const news: NewsItem[] = [
  {
    slug: "centenaire-aerodrome-vannes",
    title: "Le MAM fête les 100 ans de l'aérodrome",
    date: "2026-09-26",
    category: "event",
    excerpt:
      "Les 26 et 27 septembre 2026, le musée célèbre le centenaire de l'aérodrome de Vannes lors d'une grande manifestation populaire.",
    body: "Tout un week-end d'animations, d'expositions, de rencontres avec d'anciens pilotes et d'avions visiteurs pour fêter un siècle d'histoire aéronautique à Vannes. Le programme détaillé sera publié au printemps 2026.",
    featured: true,
    image: "/images/actualite/centenaire-2026.jpg",
  },
  {
    slug: "reouverture-saison-2026",
    title: "Réouverture du musée pour la saison 2026",
    date: "2026-05-02",
    category: "ouverture",
    excerpt:
      "Le Morbihan Aéro Musée rouvre ses portes le 2 mai 2026, aux horaires habituels : tous les jours de 14h à 18h30.",
    body: "Une nouvelle saison consacrée à la découverte et à la transmission de la passion aéronautique. Venez (re)découvrir nos collections, nos aéronefs et l'histoire de l'aviation régionale dans nos trois hangars historiques.",
    featured: true,
    image: "/images/avions/noratlas-sunset.jpg",
  },
  {
    slug: "restauration-hangar-h2-achevee",
    title: "Restauration du Hangar H2 : un chantier exemplaire",
    date: "2026-05-02",
    category: "travaux",
    excerpt:
      "Les travaux de réhabilitation du Hangar n°2, inscrit aux monuments historiques, sont achevés. Découvrez le nouveau diorama de 12 m².",
    body: "Depuis le 2 mai, le public peut admirer la nouvelle scénographie du Hangar H2, entièrement repensé autour de l'histoire de l'aérodrome de Vannes. Le diorama de 12 mètres carrés reconstitue le terrain dans ses configurations successives, de 1909 à nos jours.",
    image: "/images/actualite/hangar-h2-renove.jpg",
  },
];

export const featuredNews = news.filter((n) => n.featured);
