import LegalPage from "@/components/LegalPage";

export const metadata = { title: "Politique de confidentialité - Platforms Portal" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Politique de confidentialité">
      <p>Dernière mise à jour : 17 décembre 2026.</p>

      <h2 className="text-white font-bold">Responsable du traitement</h2>
      <p>
        Stefania Trimarchi, Via Luigi Pirandello, 56, 98028 Santa Teresa di Riva, Italie –{" "}
        <a className="underline" href="mailto:trichini7112@gmail.com">trichini7112@gmail.com</a>.
      </p>

      <h2 className="text-white font-bold">Données traitées et finalités</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Mesure d&apos;audience</strong> (Vercel Web Analytics) : pages consultées, type d&apos;appareil, pays et clics vers les
          opérateurs, sous forme agrégée et sans cookie. Base légale : intérêt légitime à mesurer la fréquentation du site.
        </li>
        <li>
          <strong>Mesure des campagnes publicitaires</strong> (balise Google Ads) : identifiants de cookies et informations sur la
          visite et les clics vers les opérateurs, afin de mesurer l&apos;efficacité de nos annonces. Base légale : votre consentement,
          recueilli via le bandeau cookies. Sans consentement, aucun cookie publicitaire n&apos;est déposé.
        </li>
        <li>
          <strong>Messages envoyés par e-mail</strong> : votre adresse et le contenu du message, pour vous répondre. Base légale :
          intérêt légitime.
        </li>
      </ul>
      <p>Le site ne collecte aucune inscription, aucun paiement et aucune donnée de compte joueur.</p>

      <h2 className="text-white font-bold">Destinataires</h2>
      <p>
        Vercel Inc. (hébergement et statistiques) et Google Ireland Ltd (Google Ads, uniquement avec votre consentement). Ces
        prestataires peuvent traiter des données hors de l&apos;Union européenne dans le cadre de garanties appropriées (clauses
        contractuelles types ou EU-US Data Privacy Framework). Lorsque vous cliquez sur une offre, vous quittez notre site : le
        programme d&apos;affiliation de l&apos;opérateur (Entain Partners pour bwin.fr) et l&apos;opérateur appliquent alors leur propre
        politique de confidentialité.
      </p>

      <h2 className="text-white font-bold">Durée de conservation</h2>
      <p>
        Cookies Google Ads : 13 mois au maximum. Choix relatif aux cookies : 6 mois. E-mails : le temps nécessaire au traitement de
        votre demande, puis 12 mois au maximum.
      </p>

      <h2 className="text-white font-bold">Vos droits</h2>
      <p>
        Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation, d&apos;opposition et de retrait de
        votre consentement à tout moment (bouton « Gérer les cookies » en bas de page). Écrivez à trichini7112@gmail.com. Vous pouvez
        également introduire une réclamation auprès de la CNIL (cnil.fr) ou du Garante per la protezione dei dati personali
        (garanteprivacy.it).
      </p>

      <h2 className="text-white font-bold">Mineurs</h2>
      <p>Ce site s&apos;adresse exclusivement aux personnes majeures de 18 ans et plus.</p>
    </LegalPage>
  );
}
