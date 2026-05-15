export type Partner = {
  name: string;
  logo: string;
  link?: string;
};

export type PartnerCategory = {
  slug: "institutionnels" | "entreprises" | "associatifs";
  label: string;
  description: string;
  partners: Partner[];
};

export const partnerCategories: PartnerCategory[] = [
  {
    slug: "institutionnels",
    label: "Partenaires institutionnels",
    description:
      "Collectivités, services de l'État et fédérations qui soutiennent l'action du musée et reconnaissent la valeur du patrimoine préservé.",
    partners: [
      {
        name: "Ville de Monterblanc",
        logo: "/images/partenaires/monterblanc.jpg",
        link: "http://www.monterblanc.fr/",
      },
      {
        name: "Ville de Vannes",
        logo: "/images/partenaires/vannes.png",
        link: "https://www.mairie-vannes.fr/",
      },
      {
        name: "Golfe du Morbihan — Vannes agglomération",
        logo: "/images/partenaires/vannes-agglo.png",
        link: "https://www.golfedumorbihan-vannesagglomeration.bzh/",
      },
      {
        name: "Département du Morbihan",
        logo: "/images/partenaires/departement-morbihan.jpg",
        link: "https://www.morbihan.fr/",
      },
      {
        name: "Région Bretagne",
        logo: "/images/partenaires/region-bretagne.jpg",
        link: "https://www.bretagne.bzh/",
      },
      {
        name: "Archives du Morbihan",
        logo: "/images/partenaires/archives-morbihan.jpg",
        link: "https://archives.morbihan.fr/",
      },
      {
        name: "ONACVG",
        logo: "/images/partenaires/onac.jpg",
        link: "https://www.onac-vg.fr/",
      },
      {
        name: "Armée de l'Air et de l'Espace",
        logo: "/images/partenaires/armee-air.png",
        link: "https://www.defense.gouv.fr/air",
      },
      {
        name: "Fédération Française Aéronautique",
        logo: "/images/partenaires/ffa.png",
        link: "https://www.ffa-aero.fr/",
      },
      {
        name: "SEALAR",
        logo: "/images/partenaires/sealar.png",
        link: "https://www.sealar.fr/",
      },
    ],
  },
  {
    slug: "entreprises",
    label: "Partenaires privés et entreprises",
    description:
      "Mécènes et entreprises engagées qui apportent un soutien matériel, technique ou financier essentiel au fonctionnement du musée.",
    partners: [
      {
        name: "Socomore",
        logo: "/images/partenaires/socomore.jpg",
        link: "https://www.socomore.com/fr",
      },
    ],
  },
  {
    slug: "associatifs",
    label: "Partenaires associatifs et culturels",
    description:
      "Musées, associations et lieux de mémoire avec lesquels nous échangeons collections, expositions et savoirs.",
    partners: [
      {
        name: "Musée de l'Aéronautique Navale de Rochefort",
        logo: "/images/partenaires/musee-aeronaval-rochefort.jpg",
        link: "https://museeaeronaval.com/",
      },
      {
        name: "Base Aérienne 116",
        logo: "/images/partenaires/base-aerienne-116.png",
        link: "https://air.defense.gouv.fr/base-aerienne-116/home-page/498",
      },
      {
        name: "Les Amis de Vannes",
        logo: "/images/partenaires/amis-vannes.jpg",
        link: "https://amisdevannes.com/",
      },
      {
        name: "Batterie du Cosqueric — Ploemeur",
        logo: "/images/partenaires/batterie-cosqueric.jpg",
        link: "https://www.facebook.com/batterieducosqueric",
      },
      {
        name: "Musée de la Résistance en Bretagne — St Marcel",
        logo: "/images/partenaires/musee-resistance-bretagne.png",
        link: "https://www.musee-resistance-bretagne.com/",
      },
      {
        name: "Le grenier de l'aviation — St Herblain",
        logo: "/images/partenaires/grenier-aviation.jpg",
        link: "https://grenier-aviation.jimdofree.com/",
      },
      {
        name: "Les Anciens Aérodromes",
        logo: "/images/partenaires/anciens-aerodromes.jpg",
        link: "https://www.anciens-aerodromes.com/",
      },
      {
        name: "Air Mémorial",
        logo: "/images/partenaires/air-memorial.png",
        link: "https://association-air-memorial.odoo.com/",
      },
      {
        name: "Les Aéroplanes de Ste Pazanne",
        logo: "/images/partenaires/aeroplanes-ste-pazanne.jpg",
        link: "http://lesaeroplanes.free.fr/",
      },
      {
        name: "Reconstitution Mémoire Passion — Ploeren",
        logo: "/images/partenaires/rmp-ploeren.jpg",
        link: "https://rmp-56.wixsite.com/my-site",
      },
      {
        name: "Espace Air Passion — Angers",
        logo: "/images/partenaires/musee-aviation-angers.jpg",
        link: "https://www.musee-aviation-angers.fr/",
      },
      {
        name: "MAPICA — Presqu'île Côte d'Amour, La Baule",
        logo: "/images/partenaires/mapica-la-baule.jpg",
      },
      {
        name: "Musée des passions et des ailes — Baden",
        logo: "/images/partenaires/musee-baden.png",
        link: "https://www.museedebaden.fr/",
      },
      {
        name: "Espace traditions BAN Lann-Bihoué",
        logo: "/images/partenaires/ban-lann-bihoue.jpg",
        link: "https://sallesdetraditionslannbihoue.jimdofree.com/",
      },
      {
        name: "Amicale du Super Constellation — Nantes",
        logo: "/images/partenaires/super-constellation-nantes.png",
        link: "https://superconstellation-nantes.fr/",
      },
      {
        name: "Un Siko en vol — Saint-Michel-en-l'Herm",
        logo: "/images/partenaires/h34-envol.jpg",
        link: "https://www.h34envol.com/",
      },
      {
        name: "Association Bretonne du Souvenir Aérien 39-45",
        logo: "/images/partenaires/absa-3945.jpg",
        link: "https://www.absa3945.com/",
      },
    ],
  },
];
