/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,

  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/services", destination: "/service", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/book-appointment", destination: "/contact", permanent: true },
      { source: "/employment", destination: "/contact", permanent: true },
      {
        source: "/financial-tax-preparation-checklist",
        destination: "/service",
        permanent: true,
      },
      { source: "/products", destination: "/service", permanent: true },
      { source: "/shop", destination: "/service", permanent: true },
      { source: "/cart", destination: "/service", permanent: true },
      { source: "/checkout", destination: "/service", permanent: true },
      { source: "/my-account", destination: "/service", permanent: true },
      {
        source: "/product/:slug*",
        destination: "/service",
        permanent: true,
      },

      // Temporary — remove these five once the blog returns with these same slugs.
      {
        source: "/why-bookkeeping-is-more-than-just-data-entry",
        destination: "/service",
        permanent: true,
      },
      {
        source:
          "/maximizing-your-hst-gst-refunds-what-every-business-owner-should-know",
        destination: "/service",
        permanent: true,
      },
      {
        source: "/the-importance-of-filing-your-corporate-tax-return-on-time",
        destination: "/service",
        permanent: true,
      },
      {
        source: "/payroll-compliance-in-canada-what-employers-must-know",
        destination: "/service",
        permanent: true,
      },
      {
        source: "/how-cash-flow-forecasting-can-save-your-business",
        destination: "/service",
        permanent: true,
      },

      { source: "/wp-admin/:path*", destination: "/", permanent: true },
      { source: "/wp-login.php", destination: "/", permanent: true },
      { source: "/category/:slug*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
