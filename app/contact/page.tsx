import LegalPage from "@/components/LegalPage";

export const metadata = { title: "Contact - Platforms Portal" };

export default function Contact() {
  return (
    <LegalPage title="Contact">
      <p>Pour toute question concernant le site, une offre présentée ou vos données personnelles :</p>
      <p>
        E-mail : <a className="underline" href="mailto:trichini7112@gmail.com">trichini7112@gmail.com</a><br />
        Éditrice : Stefania Trimarchi<br />
        Adresse : Via Luigi Pirandello, 56, 98028 Santa Teresa di Riva, Italie
      </p>
      <p>
        Pour une question sur votre compte joueur, contactez directement le service client de l&apos;opérateur concerné.
        Si vous pensez avoir un problème avec le jeu, appelez Joueurs Info Service au 09 74 75 13 13 (appel non surtaxé).
      </p>
    </LegalPage>
  );
}
