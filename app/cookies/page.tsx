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
        Lors de votre première visite, un bandeau vous permet d&apos;accepter ou de refuser la balise Google Ads ; tant que vous n&apos;avez pas accepté, elle fonctionne sans cookie publicitaire. Vous pouvez modifier votre choix à tout moment via le bouton « Gérer les cookies » en bas de page.
        Pour plus d&apos;informations, consultez notre politique de confidentialité ou contactez trichini7112@gmail.com.
      </p>
    </LegalPage>
  );
}
