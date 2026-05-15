import type { Metadata } from "next";
import { siteConfig } from "./siteConfig";

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  type?: "website" | "article";
  keywords?: string[];
};

export function buildMetadata({
  title,
  description,
  path,
  image,
  imageWidth = 1200,
  imageHeight = 630,
  imageAlt,
  type = "website",
  keywords,
}: BuildMetadataInput): Metadata {
  const url = `${siteConfig.url}${path}`;
  const fullTitle = path === "/" ? title : `${title} — ${siteConfig.name}`;

  // When image is explicitly provided, use it. Otherwise let Next.js
  // automatically pick up app/opengraph-image.tsx for this segment.
  const ogImages = image
    ? [
        {
          url: image,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt ?? title,
        },
      ]
    : undefined;

  return {
    title: fullTitle,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: url,
      languages: {
        "fr-FR": url,
        "x-default": url,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function buildMuseumJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Museum",
    "@id": `${siteConfig.url}/#museum`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.president.phone,
    image: `${siteConfig.url}/images/avions/noratlas-sunset.jpg`,
    logo: `${siteConfig.url}/logo.png`,
    priceRange: "€€",
    paymentAccepted: ["Cash", "Credit Card"],
    currenciesAccepted: "EUR",
    isAccessibleForFree: false,
    publicAccess: true,
    smokingAllowed: false,
    keywords: [
      "musée aéronautique",
      "Bretagne",
      "Vannes",
      "Morbihan",
      "aviation militaire",
      "conquête spatiale",
      "Apollo 11",
      "Noratlas",
      "Transall",
      "Étendard IV",
    ],
    accessibilityFeature: [
      "wheelchairAccessibleEntrance",
      "wheelchairAccessibleParking",
      "wheelchairAccessibleRestroom",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      postalCode: siteConfig.address.postalCode,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.location.latitude,
      longitude: siteConfig.location.longitude,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "Direction",
        name: siteConfig.contact.president.name,
        telephone: siteConfig.contact.president.phone,
        email: siteConfig.contact.email,
        availableLanguage: ["fr"],
      },
      {
        "@type": "ContactPoint",
        contactType: "Communication",
        name: siteConfig.contact.communication.name,
        telephone: siteConfig.contact.communication.phone,
        email: siteConfig.contact.email,
        availableLanguage: ["fr"],
      },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: siteConfig.hours.opening,
        closes: siteConfig.hours.closing,
        validFrom: "2026-05-01",
        validThrough: "2026-09-30",
      },
    ],
    offers: [
      {
        "@type": "Offer",
        name: "Entrée adulte",
        price: "8",
        priceCurrency: "EUR",
      },
      {
        "@type": "Offer",
        name: "Entrée enfant (7-12 ans)",
        price: "5",
        priceCurrency: "EUR",
      },
      {
        "@type": "Offer",
        name: "Entrée enfant (-7 ans)",
        price: "0",
        priceCurrency: "EUR",
      },
      {
        "@type": "Offer",
        name: "Entrée PMR",
        price: "6",
        priceCurrency: "EUR",
      },
      {
        "@type": "Offer",
        name: "Entrée groupe (25 et plus)",
        price: "6",
        priceCurrency: "EUR",
      },
    ],
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.youtube,
    ],
    tourBookingPage: `${siteConfig.url}/contact`,
    parentOrganization: {
      "@type": "Organization",
      name: siteConfig.legal.associationName,
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.legal.associationName,
    alternateName: siteConfig.shortName,
    legalName: siteConfig.legal.associationName,
    foundingDate: `${siteConfig.legal.foundedYear}-05-23`,
    url: siteConfig.url,
    email: siteConfig.contact.email,
    logo: `${siteConfig.url}/logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      postalCode: siteConfig.address.postalCode,
      addressLocality: siteConfig.address.city,
      addressCountry: siteConfig.address.countryCode,
    },
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.youtube,
    ],
    identifier: [
      {
        "@type": "PropertyValue",
        propertyID: "RNA",
        value: siteConfig.legal.rna,
      },
      {
        "@type": "PropertyValue",
        propertyID: "SIRET",
        value: siteConfig.legal.siret,
      },
    ],
  };
}

export function buildAircraftJsonLd(aircraft: {
  slug: string;
  name: string;
  description: string;
  longDescription: string[];
  image?: string;
  gallery: string[];
  manufacturer: string;
  origin: string;
  firstFlight: string;
}) {
  const url = `${siteConfig.url}/musee/nos-avions/${aircraft.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: aircraft.name,
    artform: "Aéronef",
    description: [aircraft.description, ...aircraft.longDescription].join(" "),
    url,
    image: [aircraft.image, ...aircraft.gallery]
      .filter(Boolean)
      .map((path) => `${siteConfig.url}${path}`),
    creator: {
      "@type": "Organization",
      name: aircraft.manufacturer,
    },
    locationCreated: {
      "@type": "Place",
      name: aircraft.origin,
    },
    dateCreated: aircraft.firstFlight,
    isPartOf: {
      "@type": "Museum",
      "@id": `${siteConfig.url}/#museum`,
    },
  };
}
