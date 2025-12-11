import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-900986fd.vercel.app"),
  title: "AquaFlow Titan | Intelligent Industrial Water Pump",
  description:
    "Discover AquaFlow Titan, the intelligent water pump engineered for sustainable, high-volume performance in municipal, agricultural, and industrial applications.",
  keywords: [
    "industrial water pump",
    "energy efficient pump",
    "smart pump monitoring",
    "agricultural irrigation",
    "municipal water management",
  ],
  openGraph: {
    title: "AquaFlow Titan | Intelligent Industrial Water Pump",
    description:
      "Premium efficiency, predictive analytics, and resilient engineering for critical water infrastructure.",
    url: "https://agentic-900986fd.vercel.app",
    siteName: "AquaFlow Titan",
    images: [
      {
        url: "/pump-hero.svg",
        width: 1200,
        height: 630,
        alt: "AquaFlow Titan industrial pump illustration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AquaFlow Titan | Intelligent Industrial Water Pump",
    description:
      "Engineered for high-flow reliability with real-time analytics and remote control.",
    images: ["/pump-hero.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
