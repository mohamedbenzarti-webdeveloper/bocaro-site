import Image from "next/image";
import Link from "next/link";
import { getDict } from "../../lib/translations";
import { getLocaleServeur } from "../../lib/locale-server";
import { CATALOGUES, lienCatalogue, tailleLisible } from "../../lib/catalogues";

// Page « Catalogue » : un catalogue PDF par langue, à consulter en ligne ou
// à télécharger. La langue du visiteur est proposée en premier. Un
// catalogue pas encore fourni (anglais pour l'instant) s'affiche
// « Bientôt disponible », sans lien.

// Visuel de chaque carte : un carreau BOCARO (en attendant d'éventuelles
// vignettes des couvertures).
const VISUELS = {
  fr: "/images/carreaux/etoile-bleue.webp",
  en: "/images/carreaux/tournesol-carreau.webp",
  ar: "/images/carreaux/decor-floral-carreau.webp",
};

function IconeTelecharger() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" />
    </svg>
  );
}

export default async function CataloguePage() {
  const locale = await getLocaleServeur();
  const t = getDict(locale);
  const c = t.catalogues;

  // Catalogue de la langue du visiteur en premier.
  const catalogues = [...CATALOGUES].sort((a, b) => (b.langue === locale) - (a.langue === locale));

  return (
    <div>
      <section className="bg-surface">
        <div className="container-app pt-12 pb-10 md:pt-20 md:pb-14">
          <div className="max-w-3xl">
          <span className="eyebrow eyebrow-start entree">{c.badge}</span>
          <h1
            className="font-serif text-[2.75rem] leading-[1.04] md:text-6xl text-bocaro-950 mt-5 entree"
            style={{ "--d": "80ms" }}
          >
            {c.title}
          </h1>
          <p className="text-bocaro-600 text-lg leading-relaxed mt-6 entree" style={{ "--d": "160ms" }}>
            {c.lead}
          </p>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24 bg-surface">
        <ul className="container-app grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {catalogues.map((cat) => {
            const lien = lienCatalogue(cat);
            const nomLangue = c.langues[cat.langue];
            return (
              <li
                key={cat.langue}
                className={`flex flex-col rounded-2xl border overflow-hidden bg-surface ${
                  lien ? "border-bocaro-200" : "border-dashed border-bocaro-300"
                }`}
              >
                <div className={`relative aspect-[16/9] sm:aspect-[4/3] bg-bocaro-100 ${lien ? "" : "opacity-50 grayscale"}`}>
                  <Image src={VISUELS[cat.langue]} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute top-3 start-3 rounded-full bg-bocaro-950/80 text-white text-xs font-semibold px-3 py-1">
                    {c.pdf}
                  </span>
                </div>
                <div className="flex flex-col flex-1 p-5 gap-1">
                  {/* Nom de la langue écrit dans cette langue (lecteurs d'écran). */}
                  <h2 className="font-serif text-2xl text-bocaro-950" lang={cat.langue} dir={cat.langue === "ar" ? "rtl" : "ltr"}>
                    {nomLangue}
                  </h2>
                  <p className="text-sm text-bocaro-600">
                    {lien ? `${c.pdf} · ${tailleLisible(cat.octets, locale)}` : c.bientotTexte}
                  </p>
                  {lien ? (
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={lien}
                        download={cat.fichier}
                        className="btn-primary text-sm"
                        aria-label={`${c.telecharger} — ${nomLangue} (${c.pdf}, ${tailleLisible(cat.octets, locale)})`}
                      >
                        <IconeTelecharger />
                        {c.telecharger}
                      </a>
                      <a
                        href={lien}
                        target="_blank"
                        rel="noopener"
                        className="btn-outline text-sm"
                        aria-label={`${c.consulter} — ${nomLangue}`}
                      >
                        {c.consulter}
                      </a>
                    </div>
                  ) : (
                    <p className="mt-4 inline-flex self-start rounded-full bg-bocaro-100 text-bocaro-700 text-sm font-medium px-4 py-2">
                      {c.bientot}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="container-app mt-6">
          <p className="text-sm text-bocaro-500">{c.aide}</p>
        </div>

        <div className="container-app mt-12">
          <div className="rounded-2xl bg-bocaro-50 border border-bocaro-100 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl text-bocaro-950">{c.contactTitre}</h2>
              <p className="text-bocaro-600 mt-1">{c.contactTexte}</p>
            </div>
            <Link href="/contact" className="btn-primary self-start md:self-auto shrink-0">
              {c.contactCta}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
