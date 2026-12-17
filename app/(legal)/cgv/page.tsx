import LegalPage from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";
import { LEGAL, CONTACT } from "@/lib/site";
import { OFFRE, DEMANDE_QUALIFIEE, euros } from "@/lib/offre";

export const metadata = pageMeta({
  title: "Conditions générales de vente",
  description: "Conditions générales de vente de CreaLeads : abonnement mensuel sans engagement, garantie du premier mois, exclusivité et budget publicitaire.",
  path: "/cgv",
});

export default function CGVPage() {
  return (
    <LegalPage
      kicker="Conditions générales de vente"
      title="Conditions générales de vente"
      updated="17 décembre 2026"
      sections={[
        {
          h: "1. Objet et champ d'application",
          p: [
            `Les présentes conditions régissent les prestations vendues par ${LEGAL.name} (SIREN ${LEGAL.siren}, ${LEGAL.address}), ci-après « CreaLeads », à des artisans du BTP et des PME du bâtiment exerçant en Île-de-France, ci-après « le Client ». Toute commande implique l'acceptation des présentes conditions.`,
          ],
        },
        {
          h: "2. Prestation",
          p: [
            "CreaLeads crée et pilote des campagnes publicitaires sur Facebook et Instagram pour le compte du Client, sur son métier et sa zone d'intervention. Les demandes reçues arrivent dans l'application CreaLeads, sont recontactées automatiquement et qualifiées ; le client final peut réserver un créneau, qui s'inscrit dans l'agenda de l'application. Une demande restée sans réponse est signalée au Client pour un rappel direct.",
            "Selon les besoins, CreaLeads réalise aussi une page de destination et des créations vidéo pour les campagnes.",
            "Le Client honore les rendez-vous, établit ses devis et réalise les travaux. Il reste seul responsable de ces étapes.",
          ],
        },
        {
          h: "3. Prix",
          p: [
            `L'abonnement est de ${euros(OFFRE.prixMensuel)} hors taxes par mois. ${LEGAL.vatNote}. Aucun frais de mise en place (setup) n'est facturé.`,
            "Le budget publicitaire n'est pas inclus. Il est réglé directement par le Client à Meta, depuis son propre compte publicitaire. CreaLeads ne perçoit aucune somme sur ce budget.",
          ],
        },
        {
          h: "4. Durée et résiliation",
          p: [
            `L'abonnement est mensuel et sans engagement de durée. Il peut être résilié à tout moment par e-mail adressé à ${CONTACT.email}, avec effet à la fin du mois en cours.`,
          ],
        },
        {
          h: "5. Garantie de demandes qualifiées",
          p: [
            `CreaLeads garantit au Client ${OFFRE.garantieDemandes} demandes qualifiées au cours de son premier mois d'abonnement. Si ce nombre n'est pas atteint, l'abonnement de ce premier mois lui est intégralement remboursé. Le budget publicitaire, versé directement à Meta, n'est pas concerné par ce remboursement.`,
            `La garantie s'applique à condition que le Client ait rappelé sous ${OFFRE.delaiRappelHeures} heures, depuis l'application CreaLeads, les demandes que le système lui a signalées.`,
            "Une demande est qualifiée lorsqu'elle remplit les quatre conditions suivantes :",
            DEMANDE_QUALIFIEE,
          ],
        },
        {
          h: "6. Exclusivité",
          p: [
            "CreaLeads n'accompagne qu'un seul artisan par métier et par zone. Le métier et la zone du Client sont précisés lors de la souscription. Pendant la durée de l'abonnement, CreaLeads n'accompagne aucun autre client exerçant le même métier sur la même zone.",
          ],
        },
        {
          h: "7. Facturation et paiement",
          p: [
            "Les factures sont payables à réception. Aucun escompte n'est accordé en cas de paiement anticipé.",
            "Tout retard de paiement entraîne de plein droit des pénalités égales à trois fois le taux d'intérêt légal, ainsi qu'une indemnité forfaitaire pour frais de recouvrement de 40 € (article L441-10 du Code de commerce). CreaLeads peut suspendre les campagnes en cas d'impayé.",
          ],
        },
        {
          h: "8. Obligations du Client",
          p: [
            "Le Client fournit des informations exactes sur son activité et sa zone, maintient son compte publicitaire actif, honore les rendez-vous pris et rappelle les demandes qui lui sont signalées. CreaLeads ne garantit aucun chantier signé : la signature dépend du Client.",
          ],
        },
        {
          h: "9. Propriété",
          p: [
            "Le compte publicitaire Meta et les données des demandes appartiennent au Client. Les visuels créés pour le Client lui sont cédés pour son usage propre. L'application CreaLeads, ses outils et ses méthodes restent la propriété de CreaLeads.",
          ],
        },
        {
          h: "10. Données personnelles",
          p: [
            "Pour la gestion des demandes, CreaLeads agit en qualité de sous-traitant du Client au sens du RGPD. Les modalités sont décrites dans la politique de confidentialité.",
          ],
        },
        {
          h: "11. Droit applicable et litiges",
          p: ["Les présentes conditions sont soumises au droit français. À défaut de résolution amiable, tout litige relèvera de la compétence des tribunaux de Paris."],
        },
      ]}
    />
  );
}
