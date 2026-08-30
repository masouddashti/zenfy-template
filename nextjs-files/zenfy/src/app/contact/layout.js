import { SITE_IMAGE } from "@/lib/seo";

const TITLE = "Contact SumSmart Financial Services | Ottawa, ON";
const DESCRIPTION =
  "Book a free consultation with SumSmart Financial Services in Ottawa. Call +1 (613) 513-5537 for tax filing, bookkeeping, payroll, and financial advisory.";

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
