import { SITE_IMAGE } from "@/lib/seo";

const TITLE = "Contact SumSmart Financial Services | Ottawa, ON";
const DESCRIPTION =
  "Reach SumSmart Financial Services at 517 Rideau St, Ottawa, ON, or call +1 (613) 513-5537 or +1 (343) 999-2503 for tax, bookkeeping, and payroll support.";

export const metadata = {
  // Absolute: bypasses the root layout's title template so the brand name
  // (already in TITLE) is never appended twice.
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/contact",
    siteName: "SumSmart Financial Services",
    locale: "en-CA",
    type: "website",
    images: [SITE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [SITE_IMAGE.url],
  },
};

export default function ContactLayout({ children }) {
  return children;
}
