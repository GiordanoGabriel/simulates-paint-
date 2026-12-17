// # Fontes (Bricolage Grotesque & DM Sans) e tema

import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Simulador de cores para parede",
  description:
    "Envie a foto do ambiente, toque na parede e teste cores de um catálogo com sombras preservadas.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${bricolage.variable} ${dmSans.variable}`}>
      <body className="bg-[var(--bg)] text-[var(--ink)] font-sans antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}