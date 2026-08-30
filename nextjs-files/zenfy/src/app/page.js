import Home1About from "@/components/about/Home1About";
import Home1Approach from "@/components/approachSection/Home1Approach";
import Home1Banner from "@/components/banner/Home1Banner";
// import Home1Blog from "@/components/blog/Home1Blog";
// import BannerWithCaseStudySlider from "@/components/caseStudy/BannerWithCaseStudySlider";
import Home1Contact from "@/components/contact/Home1Contact";
import Footer from "@/components/footer/Footer";
import Header1 from "@/components/header/Header1";
import Home1BannerMarquee from "@/components/marquee/Home1BannerMarquee";
// import LogoMarquee from "@/components/marquee/LogoMarquee";
// import Home1Portfolio from "@/components/portfolio/Home1Portfolio";
import Home1Solution from "@/components/solution/Home1Solution";
import Home1Testimonial from "@/components/testimonial/Home1Testimonial";
import Home1WorkProcess from "@/components/workProcess/Home1WorkProcess";
import { SITE_IMAGE } from "@/lib/seo";
import { ACCOUNTING_SERVICE_SCHEMA } from "@/lib/schema";

const TITLE = "SumSmart Financial Services | Ottawa Tax & Accounting";
const DESCRIPTION =
  "Tax filing (T1, T2, GST/HST), bookkeeping, payroll, and financial advisory for individuals and businesses in Ottawa, Ontario. Earn Smart, Protect Smarter.";

export const metadata = {
  // Absolute: bypasses the root layout's title template so the brand name
  // (already in TITLE) is never appended twice.
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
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
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ACCOUNTING_SERVICE_SCHEMA),
        }}
      />
      <Header1 />
      <Home1Banner />
      <Home1BannerMarquee />
      <Home1About />
      <Home1Solution />
      {/* <Home1Portfolio /> */}
      <Home1WorkProcess />
      {/* <BannerWithCaseStudySlider /> */}
      <Home1Approach />
      {/* <LogoMarquee /> */}
      <Home1Testimonial />
      {/* <Home1Blog /> */}
      <Home1Contact />
      <Footer />
    </>
  );
}
