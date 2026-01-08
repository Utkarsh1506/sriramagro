import type { Metadata } from "next";
import { DM_Sans, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Shriram Agro Industries | Renewable Biomass Pellets",
  description:
    "Biomass pellet manufacturing startup providing renewable, low-emission fuel for thermal power stations and steel industries in India.",
  keywords: [
    "biomass pellets",
    "renewable energy",
    "industrial fuel",
    "thermal power",
    "steel industry",
    "sustainable manufacturing",
    "India",
  ],
  openGraph: {
    title: "Shriram Agro Industries | Renewable Biomass Pellets",
    description:
      "Reliable biomass pellets for power plants and industries, crafted for efficiency and low emissions.",
    locale: "en_IN",
    siteName: "Shriram Agro Industries",
    images: [
      {
        url: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Biomass pellets and industrial facility",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shriram Agro Industries | Renewable Biomass Pellets",
    description:
      "Renewable biomass pellets engineered for industrial performance and sustainability.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${dmSans.variable} bg-stone-50 text-slate-900 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
