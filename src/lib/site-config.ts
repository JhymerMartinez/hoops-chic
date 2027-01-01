// Keep sample reviews private until real customer feedback is available.
export const showReviews = false;
export const showGiftGuide = false;

export const siteConfig = {
  name: "Hoops Chic",
  url: "https://hoopschic.com",
  whatsappNumber: "5930968833482",
  instagramHandle: "@hoops.chic.ec",
  instagramUrl: "https://www.instagram.com/hoops.chic.ec/",
  email: "hoops.chic.ec@gmail.com",
  nav: [
    { id: "shop", href: "/shop" },
    { id: "collections", href: "/collections" },
    ...(showGiftGuide ? [{ id: "giftGuide", href: "/gift-guide" } as const] : []),
    { id: "gallery", href: "/gallery" },
    { id: "about", href: "/about" },
    ...(showReviews ? [{ id: "reviews", href: "/reviews" } as const] : []),
    { id: "faq", href: "/faq" },
    { id: "contact", href: "/contact" },
  ],
} as const;
