import LegalPage from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";
import { LEGAL, CONTACT } from "@/lib/site";
import { OFFRE, DEMANDE_QUALIFIEE, euros } from "@/lib/offre";

export const metadata = pageMeta({
  title: "Conditions générales de vente",
  description: "Conditions générales de vente de CreaLeads : abonnement mensuel, engagement, garantie de demandes qualifiées et budget publicitaire.",
  path: "/cgv",
});

export default function CGVPage() {
  return (
    <LegalPage
      kicker="Conditions générales de vente"
      title="Conditions générales de vente"
      updated="4 décembre 2026"
      sections={[
        {
          h: "1. Objet et champ d'application",
          p: [
            `Les présentes conditions régissent les prestations vendues par ${LEGAL.name} (SIREN ${LEGAL.siren}, ${LEGAL.address}), ci-après « CreaLeads », à des applicateurs de résine de sol exerçant en Île-de-France, ci-après « le Client ». Toute commande implique l'acceptation des présentes conditions.`,
          ],
        },
        {
          h: "2. Prestation",
          p: [
            "CreaLeads crée et pilote des campagnes publicitaires sur Facebook et Instagram pour le compte du Client, sur sa zone d'intervention, afin de recueillir des demandes de particuliers et de professionnels ayant un projet de sol en résine. Les demandes sont transmises au Client dans son tableau de bord CreaLeads.",
            "Le Client rappelle les demandes, établit ses devis et réalise les travaux. Il reste seul responsable de ces étapes.",
          ],
        },
        {
          h: "3. Prix",
          p: [
            `L'abonnement est de ${euros(OFFRE.prixMensuel)} hors taxes par mois. ${LEGAL.vatNote}. Aucun frais de mise en route n'est facturé.`,
            "Le budget publicitaire n'est pas inclus. Il est réglé directement par le Client à Meta, depuis son propre compte publicitaire. CreaLeads ne perçoit aucune somme sur ce budget.",
          ],
        },
        {
          h: "4. Durée et résiliation",
          p: [
            `L'abonnement comporte un engagement initial de ${OFFRE.engagementMois} mois. Au terme de cette période, il se poursuit de mois en mois et peut être résilié à tout moment par e-mail adressé à ${CONTACT.email}, avec effet à la fin du mois en cours.`,
          ],
        },
        {
          h: "5. Garantie de demandes qualifiées",
          p: [
            `CreaLeads garantit au Client ${OFFRE.garantieDemandesParMois} demandes qualifiées par mois d'abonnement. Si ce nombre n'est pas atteint, l'abonnement du mois suivant n'est pas facturé. Le budget publicitaire n'est pas concerné par cette garantie.`,
            "Une demande est qualifiée lorsqu'elle remplit les quatre conditions suivantes :",
            DEMANDE_QUALIFIEE,
          ],
        },
        {
          h: "6. Facturation et paiement",
          p: [
            "Les factures sont payables à réception. Aucun escompte n'est accordé en cas de paiement anticipé.",
            "Tout retard de paiement entraîne de plein droit des pénalités égales à trois fois le taux d'intérêt légal, ainsi qu'une indemnité forfaitaire pour frais de recouvrement de 40 € (article L441-10 du Code de commerce). CreaLeads peut suspendre les campagnes en cas d'impayé.",
          ],
        },
        {
          h: "7. Obligations du Client",
          p: [
            "Le Client fournit des informations exactes sur son activité et sa zone, maintient son compte publicitaire actif et rappelle les demandes reçues dans un délai raisonnable. CreaLeads ne garantit aucun chantier signé : la signature dépend du Client.",
          ],
        },
        {
          h: "8. Propriété",
          p: [
            "Le compte publicitaire Meta et les données des demandes appartiennent au Client. Les visuels créés pour le Client lui sont cédés pour son usage propre. Le tableau de bord, ses outils et ses méthodes restent la propriété de CreaLeads.",
          ],
        },
        {
          h: "9. Données personnelles",
          p: [
            "Pour la gestion des demandes, CreaLeads agit en qualité de sous-traitant du Client au sens du RGPD. Les modalités sont décrites dans la politique de confidentialité.",
          ],
        },
        {
          h: "10. Droit applicable et litiges",
          p: ["Les présentes conditions sont soumises au droit français. À défaut de résolution amiable, tout litige relèvera de la compétence des tribunaux de Paris."],
        },
      ]}
    />
  );
}
