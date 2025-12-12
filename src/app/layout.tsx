import type { Metadata } from "next";
import { Cinzel, Montserrat } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZEITINSEL | Exklusive Wellness & Kosmetik in Blaufelden",
  description:
    "Die Zeitinsel - Ihr Ankerplatz für Schönheit und Ruhe. Exklusive SOTHYS Gesichtsbehandlungen und Wellness-Massagen von Ruth-Annette Schwendtner in Blaufelden.",
  keywords: [
    "Kosmetik Blaufelden",
    "Wellness Massage Blaufelden",
    "SOTHYS Institut",
    "Gesichtsbehandlung",
    "Ayurveda Massage",
    "Beautysalon Blaufelden",
    "Hautpflege",
    "Entspannung",
  ],
  authors: [{ name: "Ruth-Annette Schwendtner" }],
  creator: "Die Zeitinsel",
  openGraph: {
    title: "ZEITINSEL | Exklusive Wellness & Kosmetik",
    description:
      "Wo französischer Luxus auf persönliche Herzlichkeit trifft. Ihr Ankerplatz für Schönheit und Ruhe in Blaufelden.",
    url: "https://die-zeitinsel.de",
    siteName: "Die Zeitinsel",
    locale: "de_DE",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body
        className={`${cinzel.variable} ${montserrat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
