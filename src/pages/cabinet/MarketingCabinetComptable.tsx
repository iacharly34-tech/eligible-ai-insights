import { LandingCabinetLayout } from "@/pages/cabinet/LandingCabinetLayout";

const MarketingCabinetComptable = () => (
  <LandingCabinetLayout
    seoTitle="Marketing cabinet comptable : le plan en 12 axes (2026)"
    seoDescription="Plan marketing pour cabinet comptable : positionnement et ICP, site qui convertit, fiche Google et avis, référencement local, visibilité IA, LinkedIn, outbound, prescripteurs, contenus de preuve. Priorités, budget et KPIs."
    canonicalPath="/marketing-cabinet-comptable"
    eyebrow="Plan marketing"
    h1a="Marketing"
    h1b="cabinet comptable"
    h1c=": le plan en 12 axes"
    intro="Un plan marketing de cabinet tient sur deux couches : une couche visibilité, qui fait qu'on vous trouve et qu'on vous vérifie, et une couche acquisition, qui va chercher la demande qui ne vous cherche pas encore. Voici les 12 axes, dans l'ordre de priorité."
    bullets={[
      "Ordre de priorité assumé : positionnement, puis preuves, puis contenu, puis outbound",
      "Deux cabinets accompagnés en exemple : San Group et EM Partners",
      "Deux couches complémentaires : visibilité (on vous vérifie) et acquisition (vous allez chercher)",
      "Budget et charge de travail indiqués axe par axe",
      "KPIs de pilotage : leads, mise en relation, signature, honoraires récurrents",
    ]}
    ctaPrimary="Demander un diagnostic marketing"
    ctaNote="Réponse sous 48 h — sans engagement."
    sections={[
      {
        title: "Couche 1 — Visibilité (axes 1 à 7)",
        body: (
          <ol className="list-decimal pl-5 space-y-2">
            <li><strong>Positionnement et ICP</strong> : quelles entreprises, quelles verticales, quel ticket moyen. Tout le reste en découle.</li>
            <li><strong>Identité et discours</strong> : une promesse vérifiable, pas un slogan interchangeable.</li>
            <li><strong>Site qui convertit</strong> : pages missions, pages verticales, preuve sociale, formulaire court, rendu serveur.</li>
            <li><strong>Fiche Google Business Profile</strong> : catégorie, zone, photos, publications mensuelles.</li>
            <li><strong>Collecte d'avis en process</strong> : demande systématique en fin de mission. Premier différenciateur local.</li>
            <li><strong>Référencement local</strong> : cohérence NAP, pages par ville et par mission, netlinking de proximité.</li>
            <li><strong>Visibilité dans les moteurs de réponse</strong> : contenu lisible sans JavaScript, données structurées, pages factuelles et sourcées.</li>
          </ol>
        ),
      },
      {
        title: "Couche 2 — Acquisition (axes 8 à 12)",
        body: (
          <ol className="list-decimal pl-5 space-y-2" start={8}>
            <li><strong>LinkedIn de l'associé</strong> : un post utile par semaine, pas de communication corporate creuse.</li>
            <li><strong>Outbound sur immatriculations récentes</strong> : détection quotidienne, scoring ICP, contact dans la fenêtre de 90 jours.</li>
            <li><strong>Canal prescripteur</strong> : avocats, banquiers, incubateurs, CCI — suivi relationnel régulier et traçable.</li>
            <li><strong>Lead magnets et webinaires</strong> : checklist création, simulateur, guide fiscal de verticale.</li>
            <li><strong>Témoignages et parrainage</strong> : formaliser la recommandation au lieu de l'espérer.</li>
          </ol>
        ),
      },
      {
        title: "Les axes en pratique : San Group et EM Partners",
        body: (
          <>
            <p>
              Deux cabinets accompagnés par Eligibly, avec leur accord, illustrent ce que ces axes deviennent une fois appliqués.
              Le <a className="text-primary underline underline-offset-4" href="/blog/cas-client-san-group">cas San Group</a> détaille la couche visibilité ;
              le <a className="text-primary underline underline-offset-4" href="/blog/cas-client-empartners">cas EM Partners</a> ajoute la couche acquisition.
            </p>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th scope="col" className="py-2 pr-4 font-semibold">Axe</th>
                    <th scope="col" className="py-2 pr-4 font-semibold">Exemple concret</th>
                    <th scope="col" className="py-2 font-semibold">Cabinet</th>
                  </tr>
                </thead>
                <tbody className="[&_td]:py-2 [&_td]:pr-4 [&_td]:align-top [&_tr]:border-b [&_tr]:border-border/60">
                  <tr><td>1 · Positionnement</td><td>Une promesse reliée à l'usage du dirigeant : « Des comptes à jour pour décider », et trois clientèles nommées (indépendants, dirigeants de TPE, sociétés en croissance).</td><td>San Group</td></tr>
                  <tr><td>2 · Identité et discours</td><td>Six engagements vérifiables au lieu de qualités générales : réponse d'un associé sous 48 h, échéances tenues, honoraires détaillés dans la lettre de mission.</td><td>San Group</td></tr>
                  <tr><td>3 · Site qui convertit</td><td>Une page par mission, par clientèle et par statut (SASU, SCI, holding, e-commerce, profession libérale), et des exemples de livrables explicitement fictifs.</td><td>San Group</td></tr>
                  <tr><td>3 · Site qui convertit</td><td>Pages par forme juridique (SASU, SAS, EURL, SARL, SEL) et formulaires courts.</td><td>EM Partners</td></tr>
                  <tr><td>4-5 · Fiche Google et avis</td><td>Fiche structurée, coordonnées harmonisées sur les annuaires, demande d'avis après chaque livrable : 95 avis, 5,0/5.</td><td>EM Partners</td></tr>
                  <tr><td>6-7 · Référencement et moteurs de réponse</td><td>Guides sur les décisions du dirigeant (trésorerie à 13 semaines, TVA, rémunération) reliés à la mission correspondante, et FAQ rédigée comme des réponses de cabinet.</td><td>San Group</td></tr>
                  <tr><td>Parcours de contact</td><td>Premier échange de 30 minutes, message WhatsApp pré-rempli (société, forme juridique, sujet, échéance), formulaire ouvert avec le besoin déjà sélectionné.</td><td>San Group</td></tr>
                  <tr><td>9 · Outbound sur immatriculations</td><td>Détection quotidienne activée en février 2026. Six mois plus tard, chiffres confirmés par le cabinet : 3 leads qualifiés par semaine, environ 35 % en rendez-vous, 12 jours de délai médian entre premier contact et signature.</td><td>EM Partners</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Les résultats d'EM Partners dépendent de sa cible et de sa zone ; ils ne sont pas garantis pour un autre cabinet. Pour San Group, aucun résultat de trafic ou de clientèle n'est publié à ce stade : le cas décrit les choix et les livrables.
            </p>
            <p className="mt-4">
              <a className="text-primary underline underline-offset-4 font-medium" href="/demo">Prendre rendez-vous pour situer votre cabinet sur ces axes</a>
              {" · "}
              <a className="text-primary underline underline-offset-4" href="/marque-et-visibilite-expert-comptable">Voir l'offre Marque &amp; visibilité</a>
              {" · "}
              <a className="text-primary underline underline-offset-4" href="/leads-experts-comptables">Voir l'offre Détection &amp; prospection</a>
            </p>
          </>
        ),
      },
      {
        title: "Dans quel ordre démarrer, concrètement",
        body: (
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Mois 1</strong> : positionnement, fiche Google, process d'avis, 5 pages missions.</li>
            <li><strong>Mois 2</strong> : pages verticales, socle technique, LinkedIn de l'associé.</li>
            <li><strong>Mois 3</strong> : démarrage de l'outbound sur les immatriculations, séquences par canal.</li>
            <li><strong>Mois 4 et suivants</strong> : contenus de preuve, prescripteurs, mesure et arbitrage budgétaire.</li>
          </ul>
        ),
      },
      {
        title: "Ce qu'il faut mesurer, et rien de plus",
        body: (
          <ul className="list-disc pl-5 space-y-2">
            <li>Leads qualifiés par semaine (objectif de départ réaliste : 2).</li>
            <li>Taux de mise en relation, puis taux de signature.</li>
            <li>Honoraires récurrents par client signé — hypothèse de travail : 250 € HT/mois.</li>
            <li>Coût d'acquisition rapporté à la valeur annuelle du dossier.</li>
          </ul>
        ),
      },
    ]}
    faq={[
      { q: "Quel budget marketing pour un cabinet comptable ?", a: "Les cabinets structurés consacrent généralement 2 à 5 % de leur chiffre d'affaires à l'acquisition. L'ordre de dépense compte plus que le montant : fiche Google et avis avant publicité." },
      { q: "Faut-il une agence ou faire en interne ?", a: "La collecte d'avis, LinkedIn et la relation prescripteur se font en interne. Le site, le socle technique et le référencement gagnent à être externalisés." },
      { q: "Le marketing est-il compatible avec la déontologie ?", a: "Oui. La publicité et le démarchage sont autorisés depuis 2014, sous réserve d'une information loyale, sans sollicitation déloyale ni dénigrement." },
      { q: "Existe-t-il des exemples de cabinets ayant appliqué ce plan ?", a: "Oui, deux cas sont publiés avec l'accord des cabinets. San Group (Levallois-Perret) illustre le positionnement, le site, les contenus et le parcours de contact. EM Partners (Charenton-le-Pont) illustre la présence digitale puis la prospection sur immatriculations, avec des résultats confirmés à six mois : 3 leads qualifiés par semaine, environ 35 % en rendez-vous." },
      { q: "Combien de temps avant les premiers résultats ?", a: "La fiche Google et les avis agissent en 4 à 8 semaines. L'outbound sur immatriculations produit des rendez-vous dès les premières semaines. Le référencement demande 3 à 6 mois." },
    ]}
    related={[
      { label: "Cas client San Group", href: "/blog/cas-client-san-group" },
      { label: "Cas client EM Partners", href: "/blog/cas-client-empartners" },
      { label: "Prendre rendez-vous", href: "/demo" },
      { label: "Conseil en référencement pour expert-comptable", href: "/conseil-referencement-expert-comptable" },
      { label: "Marque & visibilité expert-comptable", href: "/marque-et-visibilite-expert-comptable" },
      { label: "Démarcher et trouver des clients quand on est expert-comptable", href: "/blog/guide-demarchage-client-expert-comptable" },
      { label: "Comment trouver des clients pour un cabinet comptable", href: "/trouver-des-clients-cabinet-comptable" },
    ]}
  />
);

export default MarketingCabinetComptable;
