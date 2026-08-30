import { Inter, Roboto_Mono, Hanken_Grotesk } from "next/font/google";
import "../../public/assets/css/bootstrap-icons.css";
import "../../public/assets/css/boxicons.min.css";
import "../../public/assets/css/swiper-bundle.min.css";
import "react-modal-video/css/modal-video.css";
import "../../public/assets/css/slick-theme.css";
import "../../public/assets/css/animate.min.css";
import "../../public/assets/css/slick.css";
import "../../public/assets/css/bootstrap-datetimepicker.min.css";
import "react-datepicker/dist/react-datepicker.css";
import "../../public/assets/css/bootstrap.min.css";
import "yet-another-react-lightbox/styles.css";
import "../../public/assets/css/style.css";
import ClientRuntime from "@/components/layout/ClientRuntime";
import { SITE_IMAGE } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hankenGrotesk",
  display: "swap",
});

const SITE_TITLE = "SumSmart Financial Services | Tax, Accounting & Advisory in Ottawa";

export const metadata = {
  metadataBase: new URL("https://sumsmart.ca"),
  // Fallback for any future route that doesn't set its own absolute title.
  title: {
    default: SITE_TITLE,
    template: "%s | SumSmart Financial Services",
  },
  // Overridden by the src/app/favicon.ico file convention — Next.js prefers
  // that file for the browser tab icon over this field. To change the icon,
  // replace src/app/favicon.ico, not this value.
  icons: {
    icon: "/assets/img/sm-logo.svg",
  },
  openGraph: {
    siteName: "SumSmart Financial Services",
    locale: "en-CA",
    type: "website",
    images: [SITE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [SITE_IMAGE.url],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${hankenGrotesk.variable}`}>
      <body>
        <ClientRuntime />
        {children}
      </body>
    </html>
  );
}
