// Catalogues PDF téléchargeables (page /catalogue).
//
// Les fichiers sont dans public/catalogues/. Pour ajouter ou remplacer un
// catalogue : copier le PDF dans ce dossier, puis renseigner (ou mettre à
// jour) `fichier` et `octets` ci-dessous. Un catalogue sans fichier
// (fichier: null) s'affiche « Bientôt disponible », sans lien.
// Un test vérifie que chaque fichier indiqué existe et que sa taille est à
// jour.

export const CATALOGUES = [
  { langue: "fr", fichier: "BOCARO_Catalogue_FR.pdf", octets: 20887184 },
  // Version anglaise à venir : copier le PDF puis indiquer son nom et sa taille.
  { langue: "en", fichier: "BOCARO_Catalogue_EN.pdf", octets: 20886777 },
  { langue: "ar", fichier: "BOCARO_Catalogue_AR.pdf", octets: 20904897 },
];

/** Adresse publique d'un catalogue (null s'il n'est pas encore disponible). */
export function lienCatalogue(c) {
  return c.fichier ? `/catalogues/${c.fichier}` : null;
}

/** Taille lisible : « 19,9 Mo » (séparateur décimal de la langue). */
export function tailleLisible(octets, locale = "fr") {
  if (!octets) return "";
  const mo = octets / (1024 * 1024);
  const nombre = mo.toLocaleString(locale === "ar" ? "ar-TN" : locale, { maximumFractionDigits: 1 });
  return `${nombre} ${locale === "en" ? "MB" : locale === "ar" ? "ميغابايت" : "Mo"}`;
}
