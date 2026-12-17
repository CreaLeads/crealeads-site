import Link from "next/link";
import CalButton from "@/components/ui/CalButton";
import { chemin, type Locale } from "@/lib/i18n";
import type { Messages } from "@/messages/fr";

// Page en attente de son contenu (construite page par page après l'accueil)
export default function PageProvisoire({ locale, t, titre }: { locale: Locale; t: Messages; titre: string }) {
  return (
    <section className="section relative overflow-hidden">
      <div aria-hidden="true" className="halo -right-40 -top-40 h-[520px] w-[520px] animate-derive" />
      <div className="conteneur relative max-w-[760px]">
        <p className="surtitre m-0">{titre}</p>
        <h1 className="mt-4 text-titre-l">{t.commun.enPreparation}</h1>
        <div className="mt-8 flex flex-col gap-3 min-[520px]:flex-row">
          <CalButton className="bouton bouton-principal">{t.commun.reserver}</CalButton>
          <Link href={chemin(locale, "accueil")} className="bouton bouton-secondaire">
            {t.commun.retourAccueil}
          </Link>
        </div>
      </div>
    </section>
  );
}
