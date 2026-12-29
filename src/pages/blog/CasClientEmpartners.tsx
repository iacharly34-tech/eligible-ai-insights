import { ArticleShell } from "./ArticleShell";
import casPdf from "@/assets/linkedin/cas_empartners.pdf.asset.json";
import {
  EmpartnersSiteMockup,
  EmpartnersCtaVariants,
  EmpartnersGoogleReviews,
} from "@/components/blog/EmpartnersVisuals";

const CasClientEmpartners = () => (
  <ArticleShell
    badge="Cas client cabinet EC"
    title="Cas client EM Partners : image de marque, site et visibilité locale"
    subtitle="Comment Eligibly a accompagné Mickael Fellous et son cabinet Empartners.fr de l'image de marque au site web, en passant par le référencement local et la prospection ciblée sur les nouvelles immatriculations."
    date="2026-08-24"
    readTime="9 min de lecture"
    url="/blog/cas-client-empartners"
    description="Cas client Empartners.fr : cabinet d'expertise comptable accompagné par Eligibly sur l'image de marque, le site web, le référencement local et la génération de leads. Périmètre de l’accompagnement et limites des résultats documentés."
    category="Cas client cabinet EC"
    sources={[
      { label: "Empartners — site officiel", url: "https://empartners.fr" },
      { label: "OEC — Code de déontologie des professionnels de l'expertise comptable", url: "https://www.experts-comptables.fr/code-de-deontologie" },
      { label: "Google Business Profile — Aide officielle", url: "https://support.google.com/business" },
      { label: "INSEE — Créations d'entreprises", url: "https://www.insee.fr/fr/statistiques/2015204" },
    ]}
    related={[
      { title: "Cas client San Group : identité, site, contenus et parcours de contact", href: "/blog/cas-client-san-group" },
      { title: "Démarcher et trouver des clients quand on est expert-comptable", href: "/blog/guide-demarchage-client-expert-comptable" },
      { title: "5 leviers concrets pour provoquer la croissance d'un cabinet", href: "/blog/5-leviers-croissance-cabinet-expertise-comptable" },
    ]}
  >
    <section
      aria-label="Synthèse des résultats EM Partners"
      data-testid="empartners-results-summary"
      className="mb-10 border border-editorial-ink/20 border-t-4 border-t-editorial-terracotta bg-background p-5 md:p-6"
    >
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="font-display text-xl md:text-2xl font-semibold text-editorial-ink">
          Les résultats en un coup d’œil
        </div>
        <div className="max-w-[42ch] text-xs leading-relaxed text-editorial-ink/70 md:text-right">
          <span className="font-semibold text-editorial-ink">Période de mesure :</span>{' '}
          les six premiers mois d’activation du moteur Eligibly, à partir de février 2026.
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { value: '3', label: 'leads qualifiés par semaine' },
          { value: '≈ 35 %', label: 'des leads transformés en rendez-vous' },
          { value: '12 jours', label: 'délai médian du premier contact à la signature' },
        ].map((metric) => (
          <div key={metric.label} className="border border-editorial-ink/15 bg-editorial-paper p-4">
            <div className="font-display text-3xl font-semibold leading-none text-editorial-terracotta">
              {metric.value}
            </div>
            <div className="mt-3 text-sm leading-snug text-editorial-ink/80">
              {metric.label}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 border-t border-editorial-ink/10 pt-4 text-xs leading-relaxed text-editorial-ink/65">
        Chiffres confirmés par le cabinet. Le délai de signature correspond à la lettre de mission.
      </div>
    </section>

    <h2>1. Le contexte : un cabinet en création qui doit exister avant de recruter</h2>
    <p>
      <strong>Empartners</strong> est un cabinet d'expertise comptable dirigé par <strong>Mickael Fellous</strong>, positionné sur l'accompagnement des dirigeants de SASU, SAS, EURL, SARL et SEL. Au lancement, le défi n'était pas technique : il fallait <strong>exister sur internet, être visible dans les LLM et être reconnu</strong> comme un cabinet crédible avant même le premier contact commercial.
    </p>
    <p>
      Sans portefeuille historique ni notoriété locale installée, la prospection à froid ne pouvait pas compenser une absence de présence digitale. Un créateur d'entreprise qui cherche aujourd'hui un expert-comptable passe par Google, les avis et désormais les assistants IA. S'il ne trouve rien, il passe à un concurrent. Attendre la recommandation n'était donc pas une option viable.
    </p>

    <h2>2. Le diagnostic : trois failles à corriger avant de prospecter</h2>
    <p>
      Avant toute campagne de démarchage, le diagnostic a révélé trois points de friction :
    </p>
    <ul>
      <li><strong>Présence digitale non déployée</strong> : pas de logo cohérent, pas de baseline métier, et surtout pas de socle web structuré pour exister sur internet, apparaître dans les LLM et être reconnu comme un cabinet crédible. Un dirigeant qui cherche un expert-comptable juge la qualité perçue en quelques secondes.</li>
      <li><strong>Site web inexistant ou obsolète</strong> : pas de vitrine crédible, pas de pages dédiées aux formes juridiques ciblées, pas de parcours de conversion clair.</li>
      <li><strong>Pas de flux structuré</strong> : la prospection reposait sur des actions ponctuelles (réseau, forums, annuaires) sans système de renouvellement.</li>
    </ul>
    <p>
      Sans ces trois briques, démarcher revient à payer du temps commercial pour rattraper un déficit de confiance. Nous avons donc reconstruit le socle avant d'activer le moteur.
    </p>

    <h2>3. Ce qu'Eligibly a construit : du site au référencement local</h2>

    <h3>3.1. Identité visuelle et image de marque</h3>
    <p>
      Nous avons défini une identité visuelle propre au cabinet : logo, palette, typographie, baseline orientée créateurs d'entreprise, et supports de communication cohérents. L'objectif n'était pas de faire « beau », mais de faire crédible en moins de 3 secondes — le temps qu'un prospect met à décider s'il reste sur le site.
    </p>

    <h3>3.2. Site web structuré pour convertir</h3>
    <p>
      Le site <a href="https://empartners.fr" target="_blank" rel="noopener noreferrer">empartners.fr</a> a été pensé comme un outil commercial, pas comme une vitrine. Structure retenue :
    </p>
    <ul>
      <li><strong>Pages par forme juridique</strong> : SASU, SAS, EURL, SARL, SEL — chacune répondant aux questions réelles du créateur (coût, fiscalité, charges sociales, accompagnement).</li>
      <li><strong>Page d'accueil avec preuve sociale</strong> : chiffres clairs, services, appel à l'action direct.</li>
      <li><strong>Formulaires de contact courts</strong> : pas de friction inutile, pas de demande de documents avant le premier échange.</li>
      <li><strong>SEO on-page</strong> : balises title/description uniques, structure Hn cohérente, temps de chargement optimisé, images compressées.</li>
    </ul>

    <EmpartnersSiteMockup lang="fr" />

    <EmpartnersCtaVariants lang="fr" />

    <h3>3.3. Référencement local et Google Business Profile</h3>
    <p>
      Pour un cabinet d'expertise comptable, la recherche locale est critique. Nous avons structuré la fiche Google Business Profile du cabinet (6 rue de Verdun, Charenton-le-Pont), harmonisé les NAP (Nom, Adresse, Téléphone) sur les annuaires professionnels — dont l'annuaire de l'Ordre des experts-comptables — et industrialisé la collecte d'<strong>avis clients</strong> réels après chaque livrable. Résultat mesurable : <strong>95 avis Google, note de 5,0 / 5</strong>. Ce socle amplifie tout le reste ; ces avis ne prouvent ni une première position locale ni un effet causal de l’accompagnement.
    </p>

    <EmpartnersGoogleReviews lang="fr" />

    <h2>4. Activation du moteur Eligibly : depuis février 2026</h2>
    <p>
      Dès que le socle digital était stable, nous avons branché le <strong>moteur de détection Eligibly</strong>. Paramétrage retenu pour Empartners :
    </p>
    <ul>
      <li><strong>Formes juridiques</strong> : SASU, SAS, EURL, SARL, SEL — pas de restriction arbitraire aux seules sociétés par actions.</li>
      <li><strong>Zone géographique</strong> : ciblée sur le périmètre d'intervention réel du cabinet.</li>
      <li><strong>Filtres amont</strong> : exclusion des CAC, holdings, procédures collectives et serial entrepreneurs pour ne garder que les créations actives et signables.</li>
      <li><strong>Canal de livraison</strong> : digest matinal directement exploitable par l'équipe.</li>
    </ul>
    <p>
      Chaque matin, Empartners reçoit les nouvelles immatriculations correspondant à son ICP, avec un score et une recommandation d'approche. Pas de fichier Excel inerte : une liste de décision commerciale.
    </p>

    <h2>5. Les résultats à six mois</h2>
    <p>Chiffres confirmés par le cabinet, mesurés six mois après l’activation du moteur Eligibly (février 2026), sur un site à quelques centaines de visites par semaine après trois mois de mise en ligne :</p>
    <table>
      <thead><tr><th scope="col">Indicateur</th><th scope="col">Résultat</th></tr></thead>
      <tbody>
        <tr><td>Leads qualifiés</td><td><strong>3 par semaine</strong> en moyenne (12 à 13 par mois)</td></tr>
        <tr><td>Leads transformés en rendez-vous</td><td><strong>≈ 35 %</strong></td></tr>
        <tr><td>Délai médian entre premier contact et lettre de mission</td><td><strong>12 jours</strong></td></tr>
        <tr><td>Avis Google</td><td><strong>95 avis, 5,0 / 5</strong></td></tr>
      </tbody>
    </table>
    <h3>Dossiers signés — exemples anonymisés</h3>
    <table>
      <thead><tr><th scope="col">Dossier</th><th scope="col">Mission</th><th scope="col">Canal d’entrée</th><th scope="col">Signature</th></tr></thead>
      <tbody>
        <tr><td>SASU — conseil IT</td><td>Création + mission mensuelle</td><td>E-mail + appel J+2</td><td>9 jours</td></tr>
        <tr><td>SARL — restauration</td><td>Bilan de reprise + social</td><td>LinkedIn</td><td>14 jours</td></tr>
        <tr><td>EURL — négoce</td><td>Mission annuelle</td><td>Appel direct</td><td>6 jours</td></tr>
        <tr><td>SEL — santé</td><td>Arbitrage rémunération</td><td>Recommandation + relance</td><td>21 jours</td></tr>
      </tbody>
    </table>
    <p>Délai = temps entre le premier contact et la signature de la lettre de mission. Ces chiffres ne sont pas une garantie reproductible à l’identique : ils dépendent de la cible du cabinet et du flux d’immatriculations sur sa zone. Ils donnent l’ordre de grandeur atteignable quand le socle (marque, site, fiche Google) et le moteur de détection fonctionnent ensemble.</p>
    <p><a href={casPdf.url} target="_blank" rel="noopener noreferrer">Télécharger le cas EM Partners en PDF (5 pages)</a></p>

    <h2>6. Ce qui a fait la différence : trois leviers techniques</h2>
    <p>
      En analysant la performance du cabinet, trois leviers ressortent :
    </p>
    <ul>
      <li><strong>Le timing d'immatriculation</strong> : contacter une SASU dans les 7 à 30 jours après sa création multiplie les chances de signature, car le dirigeant n'est pas encore verrouillé par un concurrent.</li>
      <li><strong>La cohérence site + fiche Google + message</strong> : quand le prospect clique, il trouve immédiatement une réponse à sa recherche. Le taux de conversion du trafic en contact augmente mécaniquement.</li>
      <li><strong>L'outbound structuré</strong> : au lieu de prospecter au hasard, l'équipe travaille chaque jour sur une liste courte, scorée et contextualisée. L'effort commercial est concentré là où il a le plus d'impact.</li>
    </ul>

    <h2>7. Ce que ça change au quotidien</h2>
    <p>
      Avant, la prospection était une activité épisodique et épuisante. Aujourd'hui, c'est un <strong>processus répétable</strong> :
    </p>
    <ul>
      <li>Lundi matin : revue des leads de la semaine.</li>
      <li>Mardi à jeudi : contacts personnalisés (WhatsApp Business, email, LinkedIn, appel selon le profil).</li>
      <li>Vendredi : suivi des rendez-vous et ajustement des filtres ICP si besoin.</li>
    </ul>
    <p>
      Le dirigeant conserve le contrôle du contact et de la relation. Eligibly fournit la matière première ; le cabinet garde la posture conseil.
    </p>

    <h2>8. Ce que ce cas client dit aux autres cabinets</h2>
    <p>
      Le cas Empartners illustre une chose simple : <strong>la prospection outbound fonctionne quand elle s'appuie sur un socle crédible</strong>. Un bon site et une fiche Google soignée ne suffisent pas à générer des leads seuls. Un moteur de détection seul ne suffit pas à convertir si le prospect, en cliquant, ne trouve pas une présence numérique crédible et reconnaissable.
    </p>
    <p>
      La combinaison des deux — <strong>présence digitale crédible + flux de leads frais et scorés</strong> — est ce qui crée un système d'acquisition prévisible. Pour un cabinet en développement, c'est un levier beaucoup plus rapide et maîtrisable que le recrutement d'un business developer ou l'achat d'un portefeuille.
    </p>

    <h2>9. Vous voulez le même socle pour votre cabinet ?</h2>
    <p>
      Si vous êtes en phase de lancement, de croissance ou de repositionnement, le schéma appliqué chez Empartners est reproductible : audit du socle digital, reconstruction de l'image de marque et du site, activation du moteur Eligibly sur votre zone et votre ICP.
    </p>
    <p>
      La première étape est un <a href="/demo">échange de 30 minutes</a> pour qualifier si votre profil, votre zone et votre cible permettent d'obtenir des résultats comparables — et si non, nous vous le disons franchement.
    </p>
    <p>
      Pour aller plus loin : l'offre <a href="/marque-et-visibilite-expert-comptable">Marque &amp; visibilité</a>, l'offre <a href="/leads-experts-comptables">Détection &amp; prospection</a>, un <a href="/pourquoi-ce-lead-est-prioritaire">exemple de fiche lead</a> et le <a href="/blog/cas-client-san-group">cas San Group</a>, centré sur le site et le parcours de contact.
    </p>
  </ArticleShell>
);

export default CasClientEmpartners;
