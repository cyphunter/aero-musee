export const siteConfig = {
  name: "Morbihan Aéro Musée",
  shortName: "MAM",
  description:
    "Musée aéronautique et spatial sur l'aérodrome de Vannes-Monterblanc. Avions militaires, conquête spatiale, patrimoine aéronautique breton dans trois hangars historiques de 1940.",
  url: "https://www.morbihan-aero-musee.fr",
  locale: "fr_FR",
  region: "Bretagne",

  contact: {
    email: "contact@morbihan-aero-musee.fr",
    president: {
      name: "Jean Gosselin",
      role: "Président",
      phone: "+33607386470",
      phoneDisplay: "06 07 38 64 70",
    },
    communication: {
      name: "Philippe Bancel",
      role: "Communication",
      phone: "+33626245062",
      phoneDisplay: "06 26 24 50 62",
    },
  },

  address: {
    name: "Mairie de Monterblanc",
    street: "5 place de la Mairie",
    postalCode: "56250",
    city: "Monterblanc",
    region: "Morbihan",
    country: "France",
    countryCode: "FR",
  },

  location: {
    name: "Aérodrome de Vannes-Monterblanc",
    site: "Ker Haliguen",
    latitude: 47.740968,
    longitude: -2.681317,
    iata: "EDM",
    icao: "LFRV",
  },

  hours: {
    season: "Mai à septembre",
    opening: "14:00",
    closing: "18:30",
    ticketClose: "17:00",
    note: "La visite dure environ 2 heures. Groupes accueillis sur rendez-vous toute l'année.",
  },

  social: {
    facebook: "https://www.facebook.com/morbihanaeromusee",
    instagram: "https://www.instagram.com/morbihanaeromusee",
    youtube: "https://www.youtube.com/@morbihanaeromusee",
  },

  legal: {
    associationName: "Association Morbihan Aero Musée",
    rna: "W563005103",
    siret: "803 886 803 00011",
    foundedYear: 2014,
    interestGeneralYear: 2017,
    federation: "Fédération Française Aéronautique (FFA n° 957)",
  },
} as const;

export type SiteConfig = typeof siteConfig;
