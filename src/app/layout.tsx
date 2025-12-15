import type { Metadata } from "next";
import { inter, dmSans } from "@/lib/fonts";
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "ToitureAI - Le système IA pour Couvreurs",
  description: "Générez 200k€ de CA additionnel avec l'IA pour Couvreurs. Automatisation de leads, devis et gestion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={cn(
          inter.variable,
          dmSans.variable,
          "antialiased min-h-screen bg-background font-sans"
        )}
      >
        {children}
      </body>
    </html>
  );
}
