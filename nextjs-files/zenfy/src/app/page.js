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

const TITLE = "SumSmart Financial Services | Tax, Accounting & Advisory in Ottawa";
const DESCRIPTION =
  "SumSmart Financial Services is Ottawa's trusted partner for tax filing (T1, T2, GST/HST), bookkeeping, payroll, incorporation, and financial advisory. Earn Smart, Protect Smarter.";

export const metadata = {
  title: {
    default: TITLE,
    template: "%s | SumSmart",
  },
  description: DESCRIPTION,
  icons: {
    icon: "/assets/img/sm-logo.svg",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    // images: ["/assets/img/og-image.jpg"], // replace with real OG image when ready
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};
export default function Home() {
  return (
    <>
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
