// Next.js does not deep-merge `openGraph`/`twitter` objects across nested
// layouts — a child segment's object fully replaces the parent's. So every
// page/layout that defines openGraph/twitter must include this image itself.
export const SITE_IMAGE = {
  url: "/assets/img/home1/banner-img3.jpg",
  width: 1600,
  height: 1066,
  alt: "SumSmart Financial Services storefront at 517 Rideau St, Ottawa",
};
