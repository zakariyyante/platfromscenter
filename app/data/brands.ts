// Only operators approved by the ANJ (Autorité nationale des jeux) and operating
// on a .fr domain may be listed here, and only for their licensed categories.
// Check https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees before adding one.
export interface Brand {
  id: string;
  name: string;
  logo: string;
  operatorLegalName: string;
  domain: string;
  anjCategories: string;
  offerTitle: string;
  offerConditions: string;
  affiliateUrl: string;
}

export const brands: Brand[] = [
  {
    id: "bwin-fr",
    name: "bwin",
    logo: "/brands/bwin_dark.png",
    operatorLegalName: "B.E.S. SAS",
    domain: "bwin.fr",
    anjCategories: "Paris sportifs, poker",
    offerTitle: "Votre mise remboursée jusqu'à 100€",
    // TODO (owner): copy the exact key conditions from the official offer page on bwin.fr.
    offerConditions:
      "Offre réservée aux nouveaux joueurs, soumise à conditions. Voir les conditions complètes sur bwin.fr.",
    affiliateUrl: "https://mediaserver.entainpartners.com/renderBanner.do?zoneId=2159573",
  },
];
