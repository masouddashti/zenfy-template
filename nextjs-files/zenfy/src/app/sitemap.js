const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sumsmart.ca";

export default function sitemap() {
  const lastModified = new Date();

  return [
    { url: `${SITE_URL}/`, lastModified, priority: 1.0 },
    { url: `${SITE_URL}/service`, lastModified, priority: 0.9 },
    { url: `${SITE_URL}/contact`, lastModified, priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified, priority: 0.7 },
  ];
}
