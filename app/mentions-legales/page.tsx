import LegalPage from "@/components/LegalPage";

export const metadata = { title: "Mentions légales - Platforms Portal" };

// TODO (owner): replace every [ ... ] with real data. The publisher name must match
// the name used in Google Ads advertiser verification and the payments profile.
export default function MentionsLegales() {
  return (
    <LegalPage title="Mentions légales">
      <h2 className="text-white font-bold">Éditeur du site</h2>
      <p>
        [NOM DE LA SOCIÉTÉ OU NOM ET PRÉNOM], [forme juridique], immatriculée sous le numéro [N° D&apos;IMMATRICULATION / SIREN]<br />
        Adresse : [ADRESSE POSTALE COMPLÈTE]<br />
        E-mail : <a className="underline" href="mailto:contact@platformsportal.net">contact@platformsportal.net</a><br />
        Directeur de la publication : [NOM ET PRÉNOM]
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
