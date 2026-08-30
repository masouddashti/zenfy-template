import { SITE_IMAGE } from "@/lib/seo";

const TITLE = "About SumSmart Financial Services | Ottawa, ON";
const DESCRIPTION =
  "Individuals, small businesses, and corporations in Ottawa turn to SumSmart Financial Services for tax filing, bookkeeping, payroll, and financial advisory.";

export const metadata = {
  // Absolute: bypasses the root layout's title template so the brand name
  // (already in TITLE) is never appended twice.
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/about",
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

export default function AboutLayout({ children }) {
  return children;
}
