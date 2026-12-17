import "../globals.css";
import { inter, syne } from "@/lib/polices";

// L'onboarding des clients signés garde sa propre mise en page (styles intégrés).
export default function OnboardingRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${syne.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
