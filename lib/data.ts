export const LYNK = "https://lynk.id/sigembulogic";
const CDN = "https://cdn.lynkid.my.id";

export type Product = {
  title: string;
  tag: string;
  price: number;
  original?: number;
  href: string;
  featured?: boolean;
  upcoming?: boolean;
  emoji: string;
  image: string;
};

export const products: Product[] = [
  {
    title: "OPEN PORTO 📜 @sigembulogic",
    tag: "Portofolio",
    price: 676767,
    original: 5000000,
    href: `${LYNK}/edk0w81107mm`,
    featured: true,
    emoji: "🤑",
    image: `${CDN}/products/30-11-2026/1796021180235_1473481.webp`,
  },
  {
    title: "SIGEMBULINDEX 📜 Watchlist Saham² Potensial",
    tag: "Watchlist",
    price: 6000000,
    href: `${LYNK}/0zmr539jkewo`,
    featured: true,
    emoji: "🤫",
    image: `${CDN}/products/30-11-2026/1796011126394_1517504.webp`,
  },
  {
    title: "Cara Rahasia Maximalin Cash Nganggur Lv.1",
    tag: "Bunga",
    price: 24000,
    original: 75000,
    href: `${LYNK}/7o08w7z8m6ko`,
    emoji: "💸",
    image: `${CDN}/products/21-11-2026/1795259041478_7559913.webp`,
  },
  {
    title: "Cara Rahasia Maximalin Cash Nganggur Lv.2",
    tag: "Reksadana",
    price: 34000,
    original: 120000,
    href: `${LYNK}/zjozwyowpodd`,
    emoji: "💰",
    image: `${CDN}/products/21-11-2026/1795259325255_3086200.webp`,
  },
  {
    title: "Cara Rahasia Maximalin Cash Nganggur Lv.3",
    tag: "Reksadana",
    price: 49000,
    original: 150000,
    href: `${LYNK}/nr4qe7ln3dqg`,
    emoji: "🚀",
    image: `${CDN}/products/21-11-2026/1795259464609_8738520.webp`,
  },
  {
    title: "📦 TOP SECRET @sigembulogic",
    tag: "Upcoming…",
    price: 100000000,
    original: 365000000,
    href: `${LYNK}/o0k2oql76m28`,
    upcoming: true,
    emoji: "🤑",
    image: `${CDN}/products/21-11-2026/1795257673951_7251775.webp`,
  },
];

export const support = [
  {
    title: "Traktir Kopi 5rb",
    emoji: "☕️",
    note: "Support",
    image: `${CDN}/support/02-09-2026/1788319083109_9546595.webp?width=150&quality=90`,
    href: `${LYNK}/s/l1povyod9k2e`,
  },
  {
    title: "Traktir Kopi Cantik 15rb",
    emoji: "☕️",
    note: "Support",
    image: `${CDN}/support/02-09-2026/1788318150531_2999589.webp?width=150&quality=90`,
    href: `${LYNK}/s/881rmylkzq6q`,
  },
];

export const socials = [
  {
    name: "Instagram",
    handle: "@sigembulogic",
    href: "https://instagram.com/sigembulogic",
  },
  {
    name: "TikTok",
    handle: "@sigembulogic",
    href: "https://tiktok.com/@sigembulogic",
  },
  {
    name: "YouTube",
    handle: "@sigembulogic",
    href: "https://youtube.com/@sigembulogic",
  },
] as const;

export const rupiah = (n: number) =>
  "IDR " + new Intl.NumberFormat("en-US").format(n);
