export const LYNK = "https://lynk.id/sigembulogic";

export type Product = {
  title: string;
  tag: string;
  price: number;
  original?: number;
  href: string;
  featured?: boolean;
  upcoming?: boolean;
  emoji: string;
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
  },
  {
    title: "SIGEMBULINDEX 📜 Watchlist Saham² Potensial",
    tag: "Watchlist",
    price: 6000000,
    href: `${LYNK}/0zmr539jkewo`,
    featured: true,
    emoji: "🤫",
  },
  {
    title: "Cara Rahasia Maximalin Cash Nganggur Lv.1",
    tag: "Bunga",
    price: 24000,
    original: 75000,
    href: `${LYNK}/7o08w7z8m6ko`,
    emoji: "💸",
  },
  {
    title: "Cara Rahasia Maximalin Cash Nganggur Lv.2",
    tag: "Reksadana",
    price: 34000,
    original: 120000,
    href: `${LYNK}/zjozwyowpodd`,
    emoji: "💰",
  },
  {
    title: "Cara Rahasia Maximalin Cash Nganggur Lv.3",
    tag: "Reksadana",
    price: 49000,
    original: 150000,
    href: `${LYNK}/nr4qe7ln3dqg`,
    emoji: "🚀",
  },
  {
    title: "📦 TOP SECRET @sigembulogic",
    tag: "Upcoming…",
    price: 100000000,
    original: 365000000,
    href: `${LYNK}/o0k2oql76m28`,
    upcoming: true,
    emoji: "🤑",
  },
];

export const support = [
  {
    title: "Traktir Kopi 5rb",
    emoji: "☕️",
    note: "Support",
    href: `${LYNK}/s/l1povyod9k2e`,
  },
  {
    title: "Traktir Kopi Cantik 15rb",
    emoji: "☕️",
    note: "Support",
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
