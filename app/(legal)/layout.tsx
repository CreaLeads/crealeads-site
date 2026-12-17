import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { inter, syne, scriptAvantAffichage } from "@/lib/polices";
import { messages } from "@/lib/messages";
import { SITE_URL } from "@/lib/site";
import EnTete from "@/components/ui/EnTete";
import PiedDePage from "@/components/ui/PiedDePage";
import Consentement from "@/components/ui/Consentement";

// Pages légales : en français uniquement, sans loader
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "CreaLeads", template: "%s — CreaLeads" },
  robots: { index: true, follow: true },
};

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  const t = messages("fr");
  return (
    <html lang="fr" className={`${syne.variable} ${inter.variable} sans-intro`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptAvantAffichage }} />
      </head>
      <body>
        <EnTete locale="fr" t={t} />
        <main id="contenu">{children}</main>
        <PiedDePage locale="fr" t={t} />
        <Consentement />
        <Analytics />
      </body>
    </html>
  );
}
