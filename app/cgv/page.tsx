import LegalPage from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";
import { LEGAL, CONTACT, PRICE_MONTHLY } from "@/lib/site";

export const metadata = pageMeta({
  title: "Conditions générales de vente",
  description: "Conditions générales de vente de CreaLeads : montage, abonnement mensuel à la plateforme et budget publicitaire.",
  path: "/cgv",
});

export default function CGVPage() {
  return (
    <LegalPage
      kicker="Conditions générales de vente"
      title="Conditions générales de vente"
      updated="24 novembre 2026"
      sections={[
        {
          h: "1. Objet et champ d'application",
          p: [
            `Les présentes conditions régissent les prestations vendues par ${LEGAL.name} (SIREN ${LEGAL.siren}, ${LEGAL.address}), ci-après « CreaLeads », à des clients professionnels du bâtiment, ci-après « le Client ». Toute commande implique l'acceptation des présentes conditions.`,
          ],
        },
        {
          h: "2. Prestations",
          p: [
            "Le montage, réalisé une fois au démarrage : audit du marché, création du compte publicitaire Meta, campagnes, visuels, audiences, formulaire de contact, saisie du catalogue de prestations du Client dans la plateforme et ouverture des accès. Un site web peut être proposé en option.",
            "L'abonnement mensuel : l'accès à la plateforme (pipeline des demandes avec score, assistant de chiffrage des devis à partir du catalogue de prix du Client, relances de devis, suivi) et l'ajustement des campagnes.",
          ],
        },
        {
          h: "3. Prix",
          p: [
            `Le montage est chiffré sur devis après l'audit. L'abonnement mensuel est de ${PRICE_MONTHLY} hors taxes par mois. ${LEGAL.vatNote}.`,
            "Aucun pourcentage sur les chantiers du Client ni aucune commission sur les contacts n'est prélevé.",
          ],
        },
        {
          h: "4. Budget publicitaire",
          p: [
            "Le budget publicitaire n'est pas inclus. Il est réglé directement par le Client à Meta, depuis son propre compte publicitaire, ouvert à son nom et dont il reste propriétaire. CreaLeads ne perçoit aucune somme ni commission sur ce budget. Le Client peut le modifier ou le suspendre à tout moment.",
          ],
        },
        {
          h: "5. Durée et résiliation",
          p: [
            `L'abonnement est mensuel, sans durée minimale d'engagement. Le Client peut y mettre fin à tout moment par simple e-mail adressé à ${CONTACT.email}. La résiliation prend effet à la fin du mois en cours, qui reste dû. Le montage, réalisé au démarrage, n'est pas remboursable une fois effectué.`,
          ],
        },
        {
          h: "6. Facturation et paiement",
          p: [
            "Les factures sont payables à réception. Aucun escompte n'est accordé en cas de paiement anticipé.",
            "Tout retard de paiement entraîne de plein droit des pénalités égales à trois fois le taux d'intérêt légal, ainsi qu'une indemnité forfaitaire pour frais de recouvrement de 40 € (article L441-10 du Code de commerce). CreaLeads peut suspendre l'accès à la plateforme en cas d'impayé.",
          ],
        },
        {
          h: "7. Obligations et limites",
          p: [
            "CreaLeads est tenue à une obligation de moyens. Aucun nombre de demandes par mois n'est garanti : il dépend notamment de la zone, du métier et du budget publicitaire du Client. CreaLeads ne garantit aucun chantier signé : la plateforme accompagne la demande jusqu'au devis envoyé, la signature relève du Client.",
            "Aucune exclusivité territoriale n'est accordée. CreaLeads limite volontairement le nombre de clients accompagnés afin d'assurer un suivi réel.",
            "Le Client s'engage à fournir des informations exactes, des visuels dont il détient les droits et un catalogue de prix à jour. Il relit et valide chaque devis préparé par l'assistant avant envoi, et reste seul responsable des devis, des rendez-vous et de la réalisation des travaux.",
          ],
        },
        {
          h: "8. Propriété",
          p: [
            "Le compte publicitaire Meta et les données des prospects appartiennent au Client. Les visuels créés pour le Client lui sont cédés pour son usage propre, pendant et après l'abonnement. La plateforme, ses outils et ses méthodes restent la propriété de CreaLeads.",
          ],
        },
        {
          h: "9. Données personnelles",
          p: [
            "Pour la gestion des demandes de prospects, CreaLeads agit en qualité de sous-traitant du Client au sens du RGPD. Les modalités sont décrites dans la politique de confidentialité.",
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
