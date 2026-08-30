import { SITE_IMAGE } from "@/lib/seo";

const TITLE = "Tax, Bookkeeping & Payroll Services in Ottawa | SumSmart";
const DESCRIPTION =
  "Tax filing for individuals and corporations, GST/HST returns, bookkeeping, payroll, and incorporation support for businesses across Ottawa, Ontario.";

export const metadata = {
  // Absolute: bypasses the root layout's title template so the brand name
  // (already in TITLE) is never appended twice.
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "/service",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/service",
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

export default function ServiceLayout({ children }) {
  return children;
}
