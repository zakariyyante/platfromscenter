import LegalPage from "@/components/LegalPage";

export const metadata = { title: "Politique cookies - Platforms Portal" };

export default function Cookies() {
  return (
    <LegalPage title="Politique cookies">
      <p>Ce site utilise les traceurs suivants :</p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Google Ads (balise de conversion) : mesure des clics vers les opérateurs depuis nos publicités. Déposé uniquement avec votre consentement.</li>
        <li>Vercel Web Analytics : statistiques de fréquentation agrégées, sans cookie.</li>
      </ul>
      <p>
        Vous pouvez accepter ou refuser les traceurs publicitaires à tout moment via le bandeau de gestion des cookies.
        Pour plus d&apos;informations, consultez notre politique de confidentialité ou contactez contact@platformsportal.net.
      </p>
    </LegalPage>
  );
}
