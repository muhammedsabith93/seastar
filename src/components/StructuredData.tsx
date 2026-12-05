const SITE_URL = "https://www.seastartradings.com";

const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "3450 Al Amir Muhammad Ibn Abdul Aziz, Ad Danah",
  addressLocality: "Ras Tanura",
  postalCode: "32817",
  addressCountry: "SA",
};

const PRODUCT_CATEGORIES = [
  {
    name: "Lubricants",
    description: "Industrial and marine lubricants, engine oils, and greases.",
  },
  {
    name: "Bearings",
    description: "Industrial stainless steel and precision bearings for heavy-duty applications.",
  },
  {
    name: "Tools",
    description: "Hand tools, workshop equipment, and maintenance tools.",
  },
  {
    name: "Marine Supplies",
    description: "Marine equipment, propellers, marine bulkhead lights, and vessel supplies.",
  },
  {
    name: "Electrical Supplies",
    description: "Electrical contactors, circuit breakers, cables, and industrial wiring.",
  },
  {
    name: "Fasteners",
    description: "Stainless steel bolts, nuts, washers, and industrial fasteners.",
  },
  {
    name: "Paints & Coatings",
    description: "Industrial and marine protective paints, coatings, and application brushes.",
  },
  {
    name: "Automotive Supplies",
    description: "Automotive spare parts including brake discs, pads, filters, and spark plugs.",
  },
  {
    name: "PVC Pipes & Fittings",
    description: "Industrial PVC pipes, valves, and plumbing fittings.",
  },
  {
    name: "Safety Equipment",
    description: "Personal protective equipment including safety helmets, goggles, gloves, and vests.",
  },
];

export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "SEASTAR TRADINGS",
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon-512.png`,
          width: 512,
          height: 512,
        },
        image: `${SITE_URL}/assets/logo.png`,
        email: "info@seastartradings.com",
        telephone: "+966-50-290-2860",
        address: POSTAL_ADDRESS,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+966-50-290-2860",
          email: "info@seastartradings.com",
          contactType: "sales",
          areaServed: "SA",
          availableLanguage: ["en"],
        },
      },
      {
        "@type": ["LocalBusiness", "WholesaleStore"],
        "@id": `${SITE_URL}/#localbusiness`,
        name: "SEASTAR TRADINGS",
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/assets/logo.png`,
        telephone: "+966-50-290-2860",
        email: "info@seastartradings.com",
        description:
          "SEASTAR TRADINGS is a trusted supplier of marine, industrial, automotive and workshop products in Ras Tanura, Saudi Arabia.",
        address: POSTAL_ADDRESS,
        geo: {
          "@type": "GeoCoordinates",
          latitude: 26.706788,
          longitude: 50.0645255,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Saturday",
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
            ],
            opens: "08:00",
            closes: "17:00",
          },
        ],
        parentOrganization: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "SEASTAR TRADINGS",
        description:
          "SEASTAR TRADINGS | Marine, Industrial & Automotive Supplies",
        inLanguage: "en",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#product-categories`,
        name: "SEASTAR TRADINGS Product Categories",
        numberOfItems: PRODUCT_CATEGORIES.length,
        itemListElement: PRODUCT_CATEGORIES.map((category, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: category.name,
          description: category.description,
          url: `${SITE_URL}/#products`,
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
