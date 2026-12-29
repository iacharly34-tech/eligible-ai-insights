// Auto-generated sitemap. Runs on predev and prebuild.
// Writes public/sitemap.xml. Pas de <lastmod> : aucune date de modification
// fiable par page (une date de build serait un faux signal pour Google).

import { writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://eligibly.ai";

interface Entry {
  path: string;
  changefreq?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: string;
}

// Kept in sync with TanStack content routes — only public, indexable routes for the
// current cabinet-EC positioning. Legacy AO routes are intentionally excluded.
const entries: Entry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/produit", changefreq: "monthly", priority: "0.9" },
  { path: "/solutions", changefreq: "monthly", priority: "0.8" },
  { path: "/tarifs", changefreq: "monthly", priority: "0.9" },
  { path: "/ressources", changefreq: "weekly", priority: "0.7" },
  { path: "/a-propos", changefreq: "monthly", priority: "0.6" },
  { path: "/demo", changefreq: "monthly", priority: "0.9" },
  { path: "/inscription", changefreq: "monthly", priority: "0.7" },
  { path: "/newsletter", changefreq: "monthly", priority: "0.5" },
  { path: "/connexion", changefreq: "yearly", priority: "0.3" },
  { path: "/simulateur-roi-ia-cabinet", changefreq: "monthly", priority: "0.85" },
  { path: "/diagnostic-visibilite-ia", changefreq: "monthly", priority: "0.8" },
  // Landing SEO cabinet EC
  { path: "/leads-experts-comptables", changefreq: "weekly", priority: "0.9" },
  { path: "/prospection-cabinet-comptable", changefreq: "monthly", priority: "0.8" },
  { path: "/canaux-activation", changefreq: "monthly", priority: "0.7" },
  { path: "/barometre-qualite-leads", changefreq: "monthly", priority: "0.8" },
  { path: "/pourquoi-ce-lead-est-prioritaire", changefreq: "monthly", priority: "0.7" },
  { path: "/alternatives-primolead-experts-comptables", changefreq: "monthly", priority: "0.85" },
  { path: "/marque-et-visibilite-expert-comptable", changefreq: "monthly", priority: "0.9" },
  { path: "/visibilite-expert-comptable", changefreq: "monthly", priority: "0.85" },
  { path: "/image-de-marque-expert-comptable", changefreq: "monthly", priority: "0.8" },
  { path: "/presence-digitale-cabinet-comptable", changefreq: "monthly", priority: "0.8" },
  { path: "/conseil-referencement-expert-comptable", changefreq: "monthly", priority: "0.85" },
  { path: "/prospection-expert-comptable", changefreq: "monthly", priority: "0.85" },
  { path: "/trouver-des-clients-cabinet-comptable", changefreq: "monthly", priority: "0.85" },
  { path: "/marketing-cabinet-comptable", changefreq: "monthly", priority: "0.85" },
  { path: "/cabinet/glossaire", changefreq: "monthly", priority: "0.7" },
  { path: "/cabinet/cas-usage", changefreq: "monthly", priority: "0.75" },
  { path: "/cabinet/cas-usage/cabinet-8-collaborateurs-departement", changefreq: "monthly", priority: "0.7" },
  { path: "/cabinet/cas-usage/cabinet-specialise-restauration", changefreq: "monthly", priority: "0.7" },
  { path: "/cabinet/cas-usage/cabinet-full-remote-startups-ecommerce", changefreq: "monthly", priority: "0.7" },
  // Sales Assistant (brique incluse dans l'offre détection)
  // Pages légales volontairement exclues : elles sont en noindex.
  { path: "/sales-assistant", changefreq: "monthly", priority: "0.75" },
  // Verticales métier
  { path: "/verticales/sasu-tech", changefreq: "monthly", priority: "0.75" },
  { path: "/verticales/e-commerce", changefreq: "monthly", priority: "0.75" },
  { path: "/verticales/restauration-chr", changefreq: "monthly", priority: "0.75" },
  { path: "/verticales/btp-artisans", changefreq: "monthly", priority: "0.75" },
  { path: "/verticales/professions-liberales-sante", changefreq: "monthly", priority: "0.75" },
  { path: "/verticales/holdings-groupes", changefreq: "monthly", priority: "0.75" },
  // Blog article added récemment
  { path: "/blog/moderniser-cabinet-expertise-comptable-ia", changefreq: "monthly", priority: "0.7" },
  // Blog (cabinet EC)
  { path: "/blog/facturation-electronique-cabinet-expertise-comptable", changefreq: "monthly", priority: "0.7" },
  { path: "/blog/fiche-google-cabinet-expertise-comptable", changefreq: "monthly", priority: "0.7" },
  { path: "/blog/creations-entreprises-france-2025", changefreq: "monthly", priority: "0.7" },
  { path: "/blog/churn-cabinet-expertise-comptable", changefreq: "monthly", priority: "0.7" },
  { path: "/blog/cout-acquisition-client-cabinet-comptable", changefreq: "monthly", priority: "0.7" },
  { path: "/blog/icp-cabinet-expertise-comptable", changefreq: "monthly", priority: "0.7" },
  { path: "/blog/barometre-acquisition-cabinet-ec-2026", changefreq: "monthly", priority: "0.7" },
  { path: "/blog/observatoire-sasu-sas-juin-2026", changefreq: "monthly", priority: "0.7" },
  { path: "/blog/playbook-prospection-cabinet-ec-2026", changefreq: "monthly", priority: "0.7" },
  { path: "/blog/lexique-marketing-expert-comptable", changefreq: "monthly", priority: "0.6" },
  { path: "/blog/fichier-siret-vs-plan-action-comptable", changefreq: "monthly", priority: "0.7" },
  { path: "/blog/barometre-immatriculations-juillet-2026", changefreq: "monthly", priority: "0.8" },
  { path: "/blog/moderniser-cabinet-etat-lieux-2026", changefreq: "monthly", priority: "0.8" },
  { path: "/blog/5-leviers-croissance-cabinet-expertise-comptable", changefreq: "monthly", priority: "0.7" },
  { path: "/blog/guide-demarchage-client-expert-comptable", changefreq: "monthly", priority: "0.8" },
  { path: "/blog/cas-client-empartners", changefreq: "monthly", priority: "0.8" },
  { path: "/blog/cas-client-san-group", changefreq: "monthly", priority: "0.8" },
  { path: "/blog/creer-site-web-expert-comptable-guide", changefreq: "monthly", priority: "0.8" },
  { path: "/blog/referencement-local-expert-comptable", changefreq: "monthly", priority: "0.8" },
];

function toXml(items: Entry[]) {
  const urls = items
    .map((e) =>
      [
        "  <url>",
        `    <loc>${BASE_URL}${e.path}</loc>`,
        e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
        e.priority ? `    <priority>${e.priority}</priority>` : null,
        "  </url>",
      ]
        .filter(Boolean)
        .join("\n"),
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

writeFileSync(resolve("public/sitemap.xml"), toXml(entries));
console.log(`✓ sitemap.xml regenerated (${entries.length} URLs)`);