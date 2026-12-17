import LegalPage from "@/components/LegalPage";

export const metadata = { title: "Mentions légales - Platforms Portal" };

// The publisher must match the Google Ads advertiser verification (individual).
export default function MentionsLegales() {
  return (
    <LegalPage title="Mentions légales">
      <h2 className="text-white font-bold">Éditeur du site</h2>
      <p>
        Stefania Trimarchi, personne physique<br />
        Adresse : Via Luigi Pirandello, 56, 98028 Santa Teresa di Riva, Italie<br />
        E-mail : <a className="underline" href="mailto:trichini7112@gmail.com">trichini7112@gmail.com</a><br />
        Directrice de la publication : Stefania Trimarchi
      </p>
      <h2 className="text-white font-bold">Hébergeur</h2>
      <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis – vercel.com</p>
      <h2 className="text-white font-bold">Activité</h2>
      <p>
        Platforms Portal est un site d&apos;information affilié. Il ne propose aucun jeu d&apos;argent, n&apos;accepte aucun dépôt et
        n&apos;enregistre aucun joueur. Les liens sortants renvoient exclusivement vers des opérateurs agréés par l&apos;Autorité
        nationale des jeux (ANJ). L&apos;éditeur perçoit une commission de ces opérateurs via leurs programmes d&apos;affiliation.
      </p>
      <h2 className="text-white font-bold">Mineurs et jeu responsable</h2>
      <p>
        Les jeux d&apos;argent sont interdits aux mineurs de moins de 18 ans. Les jeux d&apos;argent et de hasard peuvent être
        dangereux : pertes d&apos;argent, conflits familiaux, addiction… Retrouvez nos conseils sur joueurs-info-service.fr
        (09 74 75 13 13 - appel non surtaxé).
      </p>
    </LegalPage>
  );
}
