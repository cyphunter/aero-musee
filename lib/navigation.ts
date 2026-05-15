export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

export const navigation: NavItem[] = [
  {
    label: "Accueil",
    href: "/",
  },
  {
    label: "Le Musée",
    href: "/musee/nos-avions",
    children: [
      {
        label: "Nos avions",
        href: "/musee/nos-avions",
        description: "La collection complète : chasse, transport, voltige",
      },
      {
        label: "Hangar H2 — Histoire de l'aérodrome",
        href: "/musee/histoire-aerodrome",
        description: "De 1909 à nos jours, un siècle d'aviation à Vannes",
      },
      {
        label: "Hangar H3 — Conquête spatiale",
        href: "/musee/conquete-spatiale",
        description: "De Spoutnik à Apollo 11 et au-delà",
      },
      {
        label: "Hangar H4 — Aéronautique",
        href: "/musee/aeronautique",
        description: "Moteurs, instruments et techniques de vol",
      },
      {
        label: "Les hangars : pièces de musée",
        href: "/musee/hangars",
        description: "Trois bâtiments historiques de 1940-1941",
      },
    ],
  },
  {
    label: "Visiter",
    href: "/visiter/horaires-tarifs",
    children: [
      {
        label: "Horaires & tarifs",
        href: "/visiter/horaires-tarifs",
        description: "Ouverture mai à septembre, 14h-18h30",
      },
      {
        label: "Accès",
        href: "/visiter/acces",
        description: "Aérodrome de Vannes-Monterblanc, parking gratuit",
      },
      {
        label: "Groupes & scolaires",
        href: "/visiter/groupes-scolaires",
        description: "Visites guidées sur rendez-vous toute l'année",
      },
    ],
  },
  {
    label: "L'actualité",
    href: "/actualite",
  },
  {
    label: "Soutenir",
    href: "/soutenir",
    children: [
      {
        label: "Soutenir le Musée",
        href: "/soutenir",
        description: "Don, mécénat, bénévolat",
      },
      {
        label: "Nos partenaires",
        href: "/soutenir/partenaires",
        description: "Ils nous accompagnent",
      },
    ],
  },
  {
    label: "L'Association",
    href: "/association",
    children: [
      {
        label: "L'Association",
        href: "/association",
        description: "Histoire, missions et bureau",
      },
      {
        label: "Adhérer",
        href: "/association/adherer",
        description: "Rejoindre les passionnés du MAM",
      },
    ],
  },
  {
    label: "Revue de presse",
    href: "/revue-de-presse",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const footerNav = {
  visiter: [
    { label: "Horaires & tarifs", href: "/visiter/horaires-tarifs" },
    { label: "Accès", href: "/visiter/acces" },
    { label: "Groupes & scolaires", href: "/visiter/groupes-scolaires" },
  ],
  musee: [
    { label: "Nos avions", href: "/musee/nos-avions" },
    { label: "Histoire de l'aérodrome", href: "/musee/histoire-aerodrome" },
    { label: "Conquête spatiale", href: "/musee/conquete-spatiale" },
    { label: "Aéronautique", href: "/musee/aeronautique" },
  ],
  association: [
    { label: "L'Association", href: "/association" },
    { label: "Adhérer", href: "/association/adherer" },
    { label: "Soutenir le musée", href: "/soutenir" },
    { label: "Nos partenaires", href: "/soutenir/partenaires" },
  ],
  info: [
    { label: "Actualité", href: "/actualite" },
    { label: "Revue de presse", href: "/revue-de-presse" },
    { label: "Contact", href: "/contact" },
  ],
};
