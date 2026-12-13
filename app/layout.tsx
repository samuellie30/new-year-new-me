import type { Metadata } from "next";
import { Bebas_Neue, Manrope, Oswald, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const bebasNeue = Bebas_Neue({ variable: "--font-bebas-neue", subsets: ["latin"], weight: "400", display: "swap" });
const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin"], display: "swap" });
const playfair = Playfair_Display({ variable: "--font-playfair-display", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "NEW YEAR, NEW ME. — 2027",
  description: "Create a personalized wallpaper that reflects your goals, dreams, and vision for 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${bebasNeue.variable} ${oswald.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
