import LegalPage from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";
import { LEGAL, CONTACT } from "@/lib/site";

export const metadata = pageMeta({
  title: "Politique de confidentialité",
  description: "Comment CreaLeads collecte, utilise et protège vos données personnelles, et comment exercer vos droits (RGPD).",
  path: "/politique-de-confidentialite",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      kicker="RGPD"
      title="Politique de confidentialité"
      updated="4 décembre 2026"
      sections={[
        {
          h: "Responsable du traitement",
          p: [`${LEGAL.name}, ${LEGAL.address} — SIREN ${LEGAL.siren}. Contact : ${CONTACT.email}.`],
        },
        {
          h: "Données collectées et finalités",
          p: [
            [
              "Formulaire de rappel de l'accueil : prénom, entreprise (facultatif), téléphone, zone d'intervention et nombre de chantiers que vous pouvez prendre en plus. Avec la demande sont aussi enregistrés le navigateur utilisé et la page d'origine. Finalité : vous rappeler et préparer cet échange (base légale : mesures précontractuelles prises à votre demande).",
              "Prise de rendez-vous : le bouton « Réserver 20 min » ouvre le service Cal.com, qui recueille vos nom, e-mail et créneau choisi selon sa propre politique de confidentialité.",
              "Formulaire d'onboarding client : informations sur votre entreprise, vos zones et vos visuels, pour exécuter le contrat (base légale : exécution du contrat).",
              "Mesure d'audience (Vercel Analytics) : statistiques de visite agrégées et anonymes, sans cookie.",
              "Mesure des publicités (pixel Meta et API Conversions de Meta), uniquement si vous l'acceptez dans le bandeau : visite de la page, demande de rappel envoyée, rendez-vous réservé. Sont transmis à Meta votre adresse IP, votre navigateur, les identifiants des cookies Meta (_fbp, _fbc) et, pour une demande de rappel, votre numéro de téléphone sous forme chiffrée (hachage SHA-256). Finalité : savoir quelles publicités amènent des demandes (base légale : votre consentement).",
            ],
            "Nous ne vendons ni ne louons vos données. Elles ne servent à rien d'autre qu'aux finalités ci-dessus.",
          ],
        },
        {
          h: "Destinataires et sous-traitants",
          p: [
            "Vos données sont traitées par l'éditeur et par des sous-traitants techniques qui agissent sur instruction : Vercel (hébergement et mesure d'audience), Supabase (base de données et stockage), Resend (envoi des e-mails liés à l'onboarding), Cal.com (prise de rendez-vous). Certains de ces prestataires peuvent héberger des données hors de l'Union européenne ; ces transferts sont encadrés par les clauses contractuelles types de la Commission européenne.",
            "Si vous acceptez la mesure des publicités, Meta Platforms Ireland reçoit les données décrites plus haut et les traite en responsable conjoint de traitement, selon sa propre politique de confidentialité.",
          ],
        },
        {
          h: "Durée de conservation",
          p: [
            [
              "Prospects : 3 ans à compter du dernier contact.",
              "Clients : pendant la durée du contrat, puis selon les durées légales (10 ans pour les pièces comptables).",
            ],
          ],
        },
        {
          h: "Vos droits",
          p: [
            `Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données. Pour l'exercer, écrivez à ${CONTACT.email}. Nous répondons sous un mois.`,
            "Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (cnil.fr).",
          ],
        },
        {
          h: "Cookies",
          p: [
            "Aucun cookie publicitaire n'est déposé sans votre accord. Si vous acceptez la mesure des publicités, le pixel Meta dépose les cookies _fbp et _fbc (durée : 90 jours). Votre choix est conservé dans votre navigateur.",
            "Vous pouvez changer d'avis à tout moment avec le lien « Gérer les cookies » en bas de page.",
          ],
        },
      ]}
    />
  );
}
