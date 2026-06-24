import type { Metadata } from "next";
import { Manrope } from "next/font/google";

import { brand } from "@/data/brand";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  applicationName: brand.name,
  title: {
    default: brand.name,
    template: `%s | ${brand.name}`,
  },
  description: brand.description,
  icons: {
    icon: "/img/icono.png",
    shortcut: "/img/icono.png",
    apple: "/img/icono.png",
  },
  keywords: [
    "Ocasia",
    "marketplace local",
    "flores",
    "regalos",
    "desayunos sorpresa",
    "ocasiones especiales",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={manrope.variable}
      data-scroll-behavior="smooth"
      lang="es-MX"
    >
      <body>{children}</body>
    </html>
  );
}
