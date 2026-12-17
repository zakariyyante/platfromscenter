import LegalPage from "@/components/LegalPage";

export const metadata = { title: "Contact - Platforms Portal" };

export default function Contact() {
  return (
    <LegalPage title="Contact">
      <p>Pour toute question concernant le site, une offre présentée ou vos données personnelles :</p>
      <p>
        E-mail : <a className="underline" href="mailto:contact@platformsportal.net">contact@platformsportal.net</a><br />
        Adresse : [ADRESSE POSTALE COMPLÈTE]
      </p>
      <p>
        Pour une question sur votre compte joueur, contactez directement le service client de l&apos;opérateur concerné.
        Si vous pensez avoir un problème avec le jeu, appelez Joueurs Info Service au 09 74 75 13 13 (appel non surtaxé).
      </p>
    </LegalPage>
  );
}
