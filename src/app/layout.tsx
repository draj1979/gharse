import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GharSe — Home-cooked meals, delivered daily",
  description:
    "Fresh tiffins from home chefs in your neighbourhood. Daily ghar ka khana, delivered to your office or PG. Live in Bangalore — Hyderabad, Pune, Mumbai & Delhi coming soon.",
  keywords: [
    "tiffin",
    "tiffin service",
    "home-cooked food",
    "ghar ka khana",
    "dabba",
    "Bangalore tiffin",
    "office lunch",
    "home chef",
  ],
  openGraph: {
    title: "GharSe — Home-cooked meals, delivered daily",
    description:
      "Daily ghar ka khana from home chefs near you. Live in Bangalore.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col paper-grain">{children}</body>
    </html>
  );
}
