// All values here are sourced from verified business info and the live page
// content — nothing invented. See the audit notes in the task history for
// what was deliberately left out (opening hours, sameAs, aggregateRating).

export const BUSINESS_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "517 Rideau St",
  addressLocality: "Ottawa",
  addressRegion: "ON",
  postalCode: "K1N 5Z5",
  addressCountry: "CA",
};

export const BUSINESS_GEO = {
  "@type": "GeoCoordinates",
  latitude: 45.4320317,
  longitude: -75.6783637,
};

export const GOOGLE_BUSINESS_MAP_URL =
  "https://www.google.com/maps?cid=14074864820875028984";

// Read directly from src/app/service/page.js. The page also has a
// "Graphic Design" card that doesn't match the verified service list and
// looks like a leftover template artifact, so it's deliberately excluded
// here — flagged separately, not fixed as part of this task.
export const SERVICE_NAMES = [
  "Individual Tax Return (T1)",
  "Corporate Tax Return (T2)",
  "GST/HST Tax Return",
  "Bookkeeping Services",
  "Payroll Services",
  "Incorporation & Business Registration",
  "Cash Flow Forecasting & Budgeting",
  "Management Reporting & Financial Analysis",
];

export const ACCOUNTING_SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "SumSmart Financial Services",
  description:
    "SumSmart empowers individuals and businesses with accurate financial information and strategic advice — expert tax solutions, insightful reporting, and dependable financial strategies that help you make confident decisions and reach your goals.",
  url: "https://sumsmart.ca",
  telephone: "+1-613-513-5537",
  email: "info@sumsmart.ca",
  address: BUSINESS_ADDRESS,
  geo: BUSINESS_GEO,
  areaServed: "Ottawa, Ontario, Canada",
  priceRange: "$$",
  hasMap: GOOGLE_BUSINESS_MAP_URL,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: SERVICE_NAMES.map((name) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name,
      },
    })),
  },
  // No sameAs: the real Footer.jsx has no working social media links (only
  // tel:/mailto:). The "#" placeholders in Home1Contact.jsx and the contact
  // page aren't real profiles, so nothing verified to list here.
};

export const CONTACT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact SumSmart Financial Services",
  description:
    "Reach SumSmart Financial Services at 517 Rideau St, Ottawa, ON, or call +1 (613) 513-5537 or +1 (343) 999-2503 for tax, bookkeeping, and payroll support.",
  url: "https://sumsmart.ca/contact",
  mainEntity: {
    "@type": "AccountingService",
    name: "SumSmart Financial Services",
    telephone: "+1-613-513-5537",
    email: "info@sumsmart.ca",
    address: BUSINESS_ADDRESS,
  },
};
