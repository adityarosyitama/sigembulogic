import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/bebas-neue";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

const title = "SIGEMBULOGIC | Edukasi Investasi Saham, Jurnal ke Multibagger";
const description =
  "S. Edward (@sigembulogic) — Full Time Investor yang memberikan edukasi investasi saham berdasarkan data dan logika. Catatan khusus jurnal ke multibagger.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "SIGEMBULOGIC",
  authors: [{ name: "S. Edward", url: "https://lynk.id/sigembulogic" }],
  keywords: [
    "sigembulogic",
    "edukasi saham",
    "investasi saham",
    "jurnal multibagger",
    "S. Edward",
    "momentum value growth",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "SIGEMBULOGIC",
    title,
    description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "SIGEMBULOGIC — Edukasi Investasi Saham oleh S. Edward",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/fish-icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/fish-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/fish-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/fish-apple-touch.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0610",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
