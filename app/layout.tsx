import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GFCN Consulting - Global Freight Cargo Network",
  description: "Consultant indépendant en transport logistique, prestataire transit douane et services connexes. Fret aérien, maritime, terrestre.",
  keywords: "transport, logistique, fret, cargo, douane, Niger, Niamey",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
