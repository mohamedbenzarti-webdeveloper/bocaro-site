// Catalogues PDF : fichiers présents et tailles à jour.
import { describe, it, expect } from "vitest";
import { statSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CATALOGUES, lienCatalogue, tailleLisible } from "../catalogues";

describe("catalogues PDF", () => {
  it("un catalogue par langue du site", () => {
    expect(CATALOGUES.map((c) => c.langue).sort()).toEqual(["ar", "en", "fr"]);
  });

  for (const c of CATALOGUES.filter((x) => x.fichier)) {
    it(`${c.langue} : le fichier existe, c'est un PDF, et sa taille indiquée est à jour`, () => {
      const chemin = join(process.cwd(), "public", "catalogues", c.fichier);
      expect(statSync(chemin).size).toBe(c.octets);
      expect(readFileSync(chemin).subarray(0, 5).toString()).toBe("%PDF-");
    });
  }

  it("l'anglais n'est pas encore disponible : pas de lien", () => {
    expect(lienCatalogue(CATALOGUES.find((c) => c.langue === "en"))).toBeNull();
    expect(lienCatalogue(CATALOGUES.find((c) => c.langue === "fr"))).toBe("/catalogues/BOCARO_Catalogue_FR.pdf");
  });

  it("taille lisible dans la langue du visiteur", () => {
    expect(tailleLisible(20887184, "fr")).toBe("19,9 Mo");
    expect(tailleLisible(20887184, "en")).toBe("19.9 MB");
    expect(tailleLisible(null, "fr")).toBe("");
  });
});
