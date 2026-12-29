import { LandingCabinetLayout } from "./LandingCabinetLayout";
import { SafeLink } from "@/components/SafeLink";

const ProspectionCabinetComptable = () => (
  <LandingCabinetLayout
   seoTitle="Prospection cabinet comptable — La méthode 2026 (guide complet)"
   seoDescription="Structurer une prospection rentable pour cabinet EC en 2026 : sourcing, scoring, coût d'acquisition client (CAC), séquences multicanal et KPIs."
    canonicalPath="/prospection-cabinet-comptable"
    eyebrow="Prospection cabinet EC"
    h1a="La prospection cabinet,"
    h1b="ce n'est plus du démarchage"
    h1c=", c'est un système."
    intro="Trois heures de veille manuelle par semaine, un fichier acheté au SIRET, une relance mail improvisée : ça ne suffit plus. Voici la méthode que nous appliquons chez nos cabinets partenaires — sourcing, priorisation, séquences multicanal et gouvernance."
    bullets={[
      "Un ICP écrit, partagé entre associés, et opérationnel dans le sourcing",
      "Un score expliqué pour arbitrer chaque lead en 30 secondes",
      "5 canaux d'activation (LinkedIn, email, appel, Instagram, courrier)",
      "Un rituel hebdomadaire de 45 minutes qui remplace la veille éparpillée",
    ]}
    ctaPrimary="Voir la méthode en action"
    ctaNote="Démo produit — 20 minutes avec un associé Eligibly."
    sections={[
      {
        title: "Étape 1 — Définir un ICP qui trie tout seul",
        body: (
          <p>L'ICP (Ideal Customer Profile) est la première brique. Sans ICP écrit, chaque lead devient une opinion personnelle et le pipeline s'engorge de contacts flous. Un bon ICP cabinet combine des critères durs (forme juridique, code NAF, capital, zone géographique, âge de la société) et des exclusions explicites (verticales refusées, zones non-couvertes, concurrents en portefeuille). Eligibly convertit cet ICP en filtres opérationnels sur le flux d'immatriculations.</p>
        ),
      },
      {
        title: "Étape 2 — Prioriser au lieu de trier",
        body: (
          <p>Un cabinet reçoit 100 à 300 leads compatibles par semaine dans une zone métropolitaine active. Trier manuellement est impossible. Le scoring 0–100 d'Eligibly range automatiquement les leads en trois piles : priorité haute (contact sous 48 h), moyenne (semaine), veille (mensuel). Chaque score est expliqué : les associés savent pourquoi un lead est en tête.</p>
        ),
      },
      {
        title: "Étape 3 — Activer sur le bon canal",
        body: (
          <p>Un dirigeant tech de 32 ans à Paris ne se contacte pas comme un artisan boulanger à Angers. Eligibly recommande pour chaque lead le canal le plus adapté : LinkedIn pour les profils digitaux, email pour les scale-ups B2B, appel court pour la restauration, Instagram DM pour les créateurs, courrier en-tête pour les artisans locaux. La première accroche est pré-rédigée, à personnaliser en 30 secondes.</p>
        ),
      },
      {
        title: "Étape 4 — Boucler avec le feedback",
        body: (
          <p>Chaque lead qualifié / écarté par vos associés renvoie un signal au moteur de scoring. Au bout de 4 à 6 semaines, le modèle de votre cabinet s'écarte du modèle générique et reflète vos préférences réelles : verticales qui convertissent, tailles de dossier idéales, zones à privilégier. C'est une boucle d'apprentissage propre à votre cabinet, non partagée.</p>
        ),
      },
      {
        title: "Étape 5 — Piloter son coût d'acquisition client (CAC) et son délai de récupération",
        body: (
          <>
            <p>
              Une prospection structurée se pilote avec trois ratios simples : le <strong>coût par lead (CPL)</strong>, le <strong>coût par rendez-vous (CPRdv)</strong> et le <strong>coût d'acquisition client complet (CAC)</strong>, qui intègre les leads, les outils et le temps commercial de l'associé. Le CAC se compare toujours à la <strong>marge contributive</strong> sur la durée de relation, jamais aux seuls honoraires facturés.
            </p>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-sm text-left">
                <thead className="bg-muted/50 text-foreground">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Canal d'acquisition</th>
                    <th className="px-4 py-3 font-semibold">Coût par lead indicatif</th>
                    <th className="px-4 py-3 font-semibold">Point de vigilance CAC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-foreground/85">
                  <tr>
                    <td className="px-4 py-3 font-medium text-foreground">Achat de leads mutualisés</td>
                    <td className="px-4 py-3">50 à 200 € / lead</td>
                    <td className="px-4 py-3">Contact vendu à 3 à 5 cabinets : taux de transformation en RDV faible et CAC élevé.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-foreground">Google Ads (« expert-comptable »)</td>
                    <td className="px-4 py-3">80 à 200 € / lead</td>
                    <td className="px-4 py-3">Enchères élevées sur les requêtes concurrentielles et part de demandes hors cible.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-foreground">Cold email / LinkedIn outbound</td>
                    <td className="px-4 py-3">40 à 150 € / lead qualifié</td>
                    <td className="px-4 py-3">Temps de ciblage, d'enrichissement et de relance à intégrer dans le CAC réel.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-foreground">Détection d'immatriculations filtrée ICP (Eligibly)</td>
                    <td className="px-4 py-3">À partir de 10 € / lead</td>
                    <td className="px-4 py-3">Leads non mutualisés, scorés dans la fenêtre de création, temps de tri réduit.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              <strong>Exemple hypothétique :</strong> sur un dossier facturé 250 € HT/mois (3 000 € HT d'honoraires sur 12 mois) avec une marge contributive estimée à 40 % (100 € HT/mois) et un coût d'acquisition complet de 300 € HT, le délai de récupération du CAC est de 3 mois. Ces hypothèses sont ajustables selon la structure de coûts de chaque cabinet et ne constituent pas une garantie de performance.
            </p>
            <p>
              Pour approfondir vos calculs :{" "}
              <SafeLink to="/blog/cout-acquisition-client-cabinet-comptable" className="text-primary underline underline-offset-4 hover:opacity-80">
                consulter le benchmark CAC 2026 par canal
              </SafeLink>{" "}
              ou{" "}
              <SafeLink to="/simulateur-roi-ia-cabinet#valeur-client" className="text-primary underline underline-offset-4 hover:opacity-80">
                simuler la valeur d'un client et son délai de récupération
              </SafeLink>
              .
            </p>
          </>
        ),
      },
    ]}
    faq={[
      { q: "Combien de temps par semaine mobilise la méthode ?", a: "45 minutes en rituel hebdomadaire par associé qui prospecte activement. La liste priorisée arrive le lundi matin, chaque associé traite ses 10-15 leads prioritaires dans la semaine." },
      { q: "Quel est le coût d'acquisition client (CAC) en cabinet comptable ?", a: "Le CAC complet additionne le coût des leads, des outils et du temps commercial pour signer une lettre de mission. Sur des leads mutualisés ou Google Ads, il dépasse souvent 1 000 € par client signé. Un flux d'immatriculations filtré sur l'ICP (à partir de 10 € par lead non mutualisé) permet de maîtriser ce coût et de le rapporter à la marge contributive du dossier." },
      { q: "Faut-il un CRM en place ?", a: "Non. Eligibly fonctionne avec un simple export CSV ou email quotidien. Si vous avez déjà HubSpot, Pipedrive ou Axonaut, nous poussons directement dans votre pipeline." },
      { q: "Est-ce compatible RGPD ?", a: "Oui. Base légale intérêt légitime pour la prospection B2B, données issues de registres publics, hébergement UE, registre des traitements documenté, DPA disponible sur demande." },
    ]}
    related={[
      { label: "Coût d'acquisition client (CAC) en cabinet — Benchmark 2026", href: "/blog/cout-acquisition-client-cabinet-comptable" },
      { label: "Simulateur valeur client & délai de récupération du CAC", href: "/simulateur-roi-ia-cabinet#valeur-client" },
      { label: "Leads pour experts-comptables", href: "/leads-experts-comptables" },
      { label: "Canaux d'activation multicanal", href: "/canaux-activation" },
      { label: "Playbook prospection cabinet EC 2026", href: "/blog/playbook-prospection-cabinet-ec-2026" },
    ]}
  />
);

export default ProspectionCabinetComptable;