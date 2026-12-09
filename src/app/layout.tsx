import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {

  title: "NOVA - Marketplace",

  description:

    "NOVA, la plateforme de petites annonces pour particuliers et professionnels.",

};

export default function RootLayout({

  children,

}: Readonly<{

  children: React.ReactNode;

}>) {

  return (

    <html lang="fr">

      <body>{children}</body>

    </html>

  );

}
