import { ArticleShell } from "./ArticleShell";
import { KitTimingTimeline, KitPillars12, KitFourCategories } from "@/components/blog/KitMarketingVisuals";

const GuideDemarchageClientCabinet = () => (
  <ArticleShell
    badge="Guide acquisition client"
    title="Démarcher et trouver des clients quand on est expert-comptable : le guide 2026"
    subtitle="Ce que la déontologie autorise, qui cibler, quels canaux utiliser, quoi dire au premier contact et comment mesurer. Avec une checklist en 12 axes et deux cas de cabinets accompagnés : EM Partners et San Group."
    date="2026-07-27"
    dateModified="2026-12-29"
    readTime="14 min de lecture"
    url="/blog/guide-demarchage-client-expert-comptable"
    description="Guide 2026 pour démarcher et trouver des clients quand on est expert-comptable : cadre déontologique depuis 2014, cible, canaux, messages de premier contact, timing d'immatriculation, erreurs à éviter et checklist en 12 axes. Sources CNOEC, INSEE, Légifrance. Cas EM Partners et San Group."
    category="Guide acquisition client"
    sources={[
      { label: "OEC — Code de déontologie des professionnels de l'expertise comptable", url: "https://www.experts-comptables.fr/code-de-deontologie" },
      { label: "SIC — 75e Congrès de l'Ordre : Osez le marketing", url: "https://www.experts-comptables.fr/sic-emissions-evenements-presse/sic-webzine/75e-congres-osez-le-marketing" },
      { label: "Décret n° 2014-912 du 18 août 2014 — Légifrance", url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000029388477/" },
      { label: "INSEE — Créations d'entreprises (données trimestrielles, avril 2026)", url: "https://www.insee.fr/fr/statistiques/2015204" },
      { label: "INSEE — Repli des créations d'entreprises en juin 2026 (Informations rapides n°170)", url: "https://www.insee.fr/fr/statistiques/9025111" },
      { label: "CNOEC — Travaux Data et IA (Parlons Data-IA)", url: "https://www.experts-comptables.fr/travaux-data-et-ia" },
      { label: "CNOEC — Leadtech 2026, l'innovation choisie (4 juin 2026, Paris)", url: "https://evenements.experts-comptables.org/evenement/leadtech-2026-linnovation-choisie" },
      { label: "CNOEC — Les chiffres de la profession 2025 (22 000 EC, 186 000 salariés)", url: "https://evenements.experts-comptables.org/evenement/les-chiffres-de-la-profession-2025" },
      { label: "OEC Paris — Rapport moral 2024", url: "https://www.oec-paris.fr/wp-content/uploads/2025/07/rapport-moral-2024.pdf" },
      { label: "Cas client Eligibly — Empartners", url: "https://empartners.fr" },
      { label: "Cas client Eligibly — Cabinet S.A.N Group", url: "https://www.san-group.fr" },
    ]}
    related={[
      { title: "Cas client EM Partners : 3 leads qualifiés par semaine en 6 mois", href: "/blog/cas-client-empartners" },
      { title: "Cas client San Group : identité, site, contenus et parcours de contact", href: "/blog/cas-client-san-group" },
      { title: "Offre Détection & prospection : leads pour experts-comptables", href: "/leads-experts-comptables" },
      { title: "Offre Marque & visibilité", href: "/marque-et-visibilite-expert-comptable" },
      { title: "Comment trouver des clients pour un cabinet comptable", href: "/trouver-des-clients-cabinet-comptable" },
      { title: "5 leviers concrets pour provoquer la croissance d'un cabinet", href: "/blog/5-leviers-croissance-cabinet-expertise-comptable" },
      { title: "Playbook 2026 — La prospection en cabinet EC", href: "/blog/playbook-prospection-cabinet-ec-2026" },
    ]}
  >
    <p>
      <strong>En bref.</strong> Un expert-comptable a le droit de démarcher de nouveaux clients depuis 2014, à condition de rester loyal, exact et respectueux des confrères. Pour signer, la méthode tient en cinq points : choisir une cible précise, rendre le cabinet vérifiable en ligne, contacter les dirigeants dans les premières semaines qui suivent l'immatriculation, ouvrir l'échange par une information utile à leur situation, puis mesurer rendez-vous et signatures. Ce guide détaille chaque point, avec des messages types et deux cabinets accompagnés par Eligibly.
    </p>
    <table>
      <thead><tr><th scope="col">Question</th><th scope="col">Réponse courte</th><th scope="col">Section</th></tr></thead>
      <tbody>
        <tr><td>Ai-je le droit de démarcher ?</td><td>Oui, depuis 2014, sous réserve de loyauté et d'exactitude</td><td>1</td></tr>
        <tr><td>Qui cibler ?</td><td>Un profil précis : forme juridique, activité, zone, ancienneté</td><td>3</td></tr>
        <tr><td>Par quel canal ?</td><td>Prescripteurs, LinkedIn, e-mail puis appel aux sociétés récemment créées</td><td>3 et 7</td></tr>
        <tr><td>Que dire au premier contact ?</td><td>Un fait daté sur la société, une information utile, une proposition de 20 minutes</td><td>6</td></tr>
        <tr><td>Qu'en attendre ?</td><td>Deux cas documentés : EM Partners et San Group</td><td>8</td></tr>
      </tbody>
    </table>
    <p>
      Depuis le 75<sup>e</sup> Congrès de l'OEC, le marketing est présenté comme un acte de gestion du cabinet. Pourtant, beaucoup de cabinets restent en attente : site vitrine, bouche-à-oreille, et l'espoir qu'un client se présente au bon moment. Or les créateurs d'entreprise choisissent leur expert-comptable dans les premières semaines. Le cabinet qui se manifeste alors, avec un message pertinent, est celui qui est comparé ; celui qui attend la recommandation ne l'est pas.
    </p>
    <p>
      En fin d'article, une <strong>checklist marketing en 12 axes</strong> reprend l'ensemble : site, avis Google, référencement, visibilité dans les assistants IA, réseaux sociaux, formulaires, prospection sur immatriculations, prescripteurs, contenus téléchargeables, webinaires, témoignages et parrainage. Si vous cherchez d'abord une vue d'ensemble des canaux, lisez <a href="/trouver-des-clients-cabinet-comptable">comment trouver des clients pour un cabinet comptable</a>.
    </p>

    <KitPillars12 />

    <h2>1. Le cadre déontologique : une permission, pas une contrainte</h2>
    <p>
      Longtemps, la profession comptable a considéré le démarchage comme une pratique presque déplacée. La déontologie l'encadrait strictement. Mais depuis le <strong>décret du 30 juin 2014</strong>, un expert-comptable peut prospecter — y compris par démarchage direct.
    </p>
    <p>
      Le Code de déontologie impose simplement de :
    </p>
    <ul>
      <li>Ne pas dénigrer les confrères ;</li>
      <li>Rester loyal, sincère et vérifiable sur les prestations décrites ;</li>
      <li>Ne rien promettre d'incompatible avec le devoir de conseil et l'indépendance ;</li>
      <li>Respecter le secret professionnel et le RGPD.</li>
    </ul>
    <p>
      Autrement dit : <strong>le marketing est autorisé, la publicité mensongère ne l'est pas</strong>. La plupart des cabinets s'auto-censurent bien au-delà de ce que la loi impose. Le premier blocage n'est pas juridique, il est culturel.
    </p>
    <p>
      Le 75<sup>e</sup> Congrès de l'OEC (édition 2020, tenue en distanciel) l'a dit sans ambiguïté : <em>« Osez le marketing »</em>. La question n'est plus de savoir si vous avez le droit de prospecter. Elle est de savoir <strong>comment le faire avec sérieux et efficacité</strong>.
    </p>

    <h2>2. Pourquoi le démarchage devient indispensable en 2026</h2>
    <p>
      Le marché de l'expertise comptable a changé de nature. Selon le CNOEC, la profession compte <strong>plus de 22 000 experts-comptables et 186 000 salariés</strong> pour un chiffre d'affaires estimé entre 16 et 17 Md€, partenaires de <strong>plus de 7 entreprises sur 10</strong> (<a href="https://evenements.experts-comptables.org/evenement/les-chiffres-de-la-profession-2025" target="_blank" rel="noopener noreferrer">source CNOEC 2025</a>). Côté flux, l'<a href="https://www.insee.fr/fr/statistiques/2015204" target="_blank" rel="noopener noreferrer">INSEE</a> mesure plusieurs centaines de milliers de créations d'entreprises par trimestre en 2026 — autant de prospects qui choisissent leur expert-comptable dans les toutes premières semaines.
    </p>

    <h3 id="actualites-profession">Ce que dit officiellement la profession</h3>
    <ul>
      <li><strong>Leadtech 2026</strong> (CNOEC, 4 juin 2026, Paris) : premier rendez-vous annuel dédié à la transformation digitale — facturation électronique, IA, data, identité numérique — au cœur de la profession (<a href="https://evenements.experts-comptables.org/evenement/leadtech-2026-linnovation-choisie" target="_blank" rel="noopener noreferrer">source CNOEC</a>).</li>
      <li><strong>Travaux Data et IA du CNOEC</strong> (« Parlons Data-IA ») : l'Ordre reconnaît explicitement que l'IA générative va transformer les méthodes de travail des cabinets et publie des outils concrets pour passer à l'action (<a href="https://www.experts-comptables.fr/travaux-data-et-ia" target="_blank" rel="noopener noreferrer">source CNOEC</a>).</li>
      <li><strong>INSEE — juin 2026</strong> : repli partiel des créations d'entreprises après un rebond de +10,7 % en mai. Le flux est volatil, ce qui rend le <strong>timing d'immatriculation</strong> d'autant plus décisif (<a href="https://www.insee.fr/fr/statistiques/9025111" target="_blank" rel="noopener noreferrer">Informations rapides n°170</a>).</li>
      <li><strong>Facturation électronique et identité numérique</strong> : le président du CNOEC Damien Charrier a placé ces deux chantiers au centre du mandat 2025-2028 — le cabinet qui n'a pas de présence digitale claire ne pourra plus accompagner ses clients sur ces sujets.</li>
    </ul>
    <p>
      Autrement dit : en 2026, la question n'est plus <em>« faut-il se digitaliser ? »</em> mais <em>« à quelle vitesse ? »</em>.
    </p>

    <h3>L'IA abaisse le seuil d'action sur ces thématiques marketing</h3>
    <p>
      L'IA générative ne remplace pas la stratégie du cabinet, mais elle abaisse le seuil d'entrée sur des actions jusqu'ici jugées trop chronophages. Concrètement, elle permet d'aller plus vite sur :
    </p>
    <ul>
      <li><strong>Contenu et visibilité</strong> : rédiger des posts LinkedIn, des articles de blog et des réponses aux questions fréquentes des créateurs, à partir de sources officielles.</li>
      <li><strong>Segmentation et personnalisation</strong> : qualifier un prospect selon sa forme juridique, son capital, son code NAF et sa zone géographique, avant le premier contact.</li>
      <li><strong>Timing et démarchage</strong> : détecter les signaux d'immatriculation et d'activité pour contacter le bon dirigeant dans les premières semaines.</li>
      <li><strong>Posture conseil</strong> : produire des supports pédagogiques (checklist fiscale, FAQ) qui positionnent l'expert-comptable comme référent avant même le RDV.</li>
    </ul>
    <p>
      Le cabinet conserve le contrôle éditorial et déontologique. L'IA accélère l'exécution et réduit la friction. C'est l'angle retenu par Eligibly : l'IA au service de la décision commerciale, sans jamais remplacer l'expert-comptable.
    </p>

    <p>
      Le bouche-à-oreille reste puissant, mais il ne suffit plus à compenser :
    </p>
    <ul>
      <li>Le <strong>churn naturel</strong> (dirigeants qui vendent, ferment, changent de cabinet) ;</li>
      <li>La <strong>pression tarifaire</strong> qui s'exerce sur les honoraires ;</li>
      <li>La <strong>bascule vers le conseil</strong> qui suppose d'aller chercher les bons clients, pas les subir.</li>
    </ul>
    <p>
      Si vous ne prospectez pas, vous laissez le marché aux cabinets qui le font — et aux plateformes qui industrialisent déjà la relation client.
    </p>

    <h2>3. La méthode marketing en 5 étapes</h2>
    <p>
      Passer à l'action suppose une trame claire. Voici celle que nous avons validée avec nos cabinets pilotes : choisir sa cible, afficher son offre, devenir visible, provoquer la rencontre, puis mesurer ce qui marche.
    </p>

    <h3>Étape 1 · Définir son ICP (client idéal)</h3>
    <p>
      Vous ne pouvez pas contacter tout le monde. Commencez par la question : <strong>quel type d'entreprise sert-on le mieux, avec la meilleure marge et le meilleur NPS ?</strong> Verticale (SASU tech, restauration, e-commerce, holdings…), taille, zone géographique, maturité. Sans ICP, il n'y a pas de démarchage — il n'y a que du bruit.
    </p>

    <h3>Étape 2 · Formaliser une offre différenciante</h3>
    <p>
      Un cabinet « qui fait tout pour tout le monde » se retrouve comparé au prix. Un cabinet qui affiche <em>« nous accompagnons les SASU tech de moins de 10 salariés en Île-de-France, de la création à la levée »</em> devient <strong>évident</strong> pour son ICP. L'offre doit être spécifique, factuelle et facile à répéter.
    </p>

    <h3>Étape 3 · Rendre le cabinet visible</h3>
    <p>
      Le prospect ne peut pas vous choisir s'il ne vous trouve pas. La visibilité se joue aujourd'hui sur trois terrains : le site web et son SEO, la présence sociale (LinkedIn, Instagram, TikTok), et la présence dans les LLM (ChatGPT, Perplexity, Gemini). Nous détaillons les deux premiers dans les sections suivantes et fournissons la checklist digitale en fin d'article.
    </p>

    <h3>Étape 4 · Provoquer la rencontre</h3>
    <p>
      La visibilité ne suffit pas. Le démarchage <strong>direct</strong> devient légitime dès qu'il est <em>pertinent</em> — c'est-à-dire ciblé sur votre ICP et contextualisé. Trois canaux tiennent la corde :
    </p>
    <ul>
      <li><strong>Réseau prescripteur</strong> : banquiers, avocats, notaires, courtiers — 1 déjeuner / trimestre avec 5 prescripteurs bien choisis.</li>
      <li><strong>LinkedIn</strong> : un post / semaine + messages personnalisés à l'ICP.</li>
      <li><strong>Email + appel</strong> à des dirigeants récemment immatriculés sur la verticale ciblée.</li>
    </ul>

    <h3>Étape 5 · Mesurer et itérer</h3>
    <p>
      Nombre de RDV / mois, taux de signature, CAC par canal, LTV par verticale. Ce que le cabinet ne mesure pas, il ne le pilote pas. La mesure transforme le démarchage en une discipline d'entreprise, pas en une suite d'actions isolées.
    </p>
    <p>
      À ce stade, la question est : comment rendre cette méthode concrète et quotidienne ? Les deux sections suivantes répondent à l'étape 3 — la visibilité et la fluidité du contact.
    </p>

    <h2>4. La présence sociale : les experts-comptables prennent la parole</h2>
    <p>
      La profession s'installe sur les réseaux — et c'est un mouvement de fond. LinkedIn concentre l'essentiel du trafic B2B utile ; Instagram, TikTok et YouTube émergent pour les cabinets qui parlent aux créateurs de moins de 40 ans.
    </p>
    <ul>
      <li><strong>LinkedIn</strong> : 1 à 2 posts / semaine, un point de vue, pas des news. Les associés qui postent en leur nom performent mieux que les pages cabinet.</li>
      <li><strong>Instagram / TikTok</strong> : format court, pédagogie fiscale, réponses aux questions récurrentes des créateurs. Un cabinet qui vulgarise attire son ICP.</li>
      <li><strong>Podcast / YouTube</strong> : format long, interviews de dirigeants clients, positionnement d'expertise sur une verticale.</li>
    </ul>
    <p>
      Objectif : que le cabinet devienne <strong>reconnaissable</strong>. Un dirigeant qui a vu 3 posts d'un associé avant de le contacter arrive en RDV déjà à moitié convaincu. La présence sociale ne remplace pas le démarchage : elle le prépare.
    </p>

    <h2>5. Fluidifier l'accès à l'expert-comptable : Slack, WhatsApp, canaux modernes</h2>
    <p>
      Les dirigeants nés après 2000 ne veulent plus téléphoner à un standard ni attendre 48 h une réponse par email. Les cabinets qui gagnent des clients aujourd'hui <strong>fluidifient le contact</strong> :
    </p>
    <ul>
      <li><strong>Canal Slack partagé</strong> avec les clients qui l'utilisent déjà (SaaS, tech, agences) : une question, une réponse, tracée.</li>
      <li><strong>WhatsApp Business</strong> pour les questions rapides et les rappels d'échéance : taux d'ouverture &gt; 90 %.</li>
      <li><strong>Prise de RDV en ligne</strong> (Cal.com, Calendly) directement depuis le site et les signatures d'email.</li>
      <li><strong>Portail client</strong> pour déposer les pièces, signer, suivre : réduit les allers-retours de 60 % en moyenne dans nos cabinets pilotes.</li>
    </ul>
    <p>
      Ce n'est pas cosmétique : la <strong>facilité de contact</strong> est un critère de choix explicite pour les créateurs. Un cabinet difficilement joignable perd la vente avant même la première proposition. La meilleure prospection du monde ne sert à rien si le prospect ne peut pas vous joindre facilement.
    </p>

    <h2>6. Que dire au premier contact : trois messages types</h2>
    <p>
      Un premier message efficace contient trois éléments : <strong>un fait daté</strong> qui prouve que vous avez regardé le dossier, <strong>une information utile</strong> que le dirigeant peut exploiter même sans vous répondre, et <strong>une proposition courte</strong>. Il ne contient ni liste de prestations, ni tarif, ni comparaison avec un confrère.
    </p>
    <table>
      <thead><tr><th scope="col">Canal</th><th scope="col">Exemple de message</th><th scope="col">À éviter</th></tr></thead>
      <tbody>
        <tr>
          <td>E-mail</td>
          <td>« Madame, votre SASU de conseil informatique a été immatriculée le 12 juillet. Votre première déclaration de TVA approche : le choix entre régime réel normal et simplifié se fait maintenant et engage l'exercice. Je vous envoie une note d'une page sur ce point si vous le souhaitez. »</td>
          <td>Une pièce jointe commerciale non sollicitée</td>
        </tr>
        <tr>
          <td>LinkedIn</td>
          <td>« Bonjour, félicitations pour la création de votre société. J'accompagne des SARL de restauration à Lyon ; la question de la TVA sur la vente à emporter revient souvent la première année. Je peux vous transmettre notre mémo si cela vous est utile. »</td>
          <td>Une demande de rendez-vous dès l'invitation</td>
        </tr>
        <tr>
          <td>Appel</td>
          <td>« Je vous appelle au sujet de votre société créée le mois dernier. Avez-vous déjà arrêté votre date de clôture et votre mode de rémunération ? Je peux vous exposer les deux options en vingt minutes, cette semaine ou la suivante. »</td>
          <td>Lire un argumentaire sans poser de question</td>
        </tr>
      </tbody>
    </table>
    <p>
      Ces exemples sont des modèles à adapter : les sociétés et dates sont fictives. Dans l'offre <a href="/leads-experts-comptables">Détection &amp; prospection</a>, chaque fiche propose le canal et l'angle d'approche à partir des données de la société ; un <a href="/pourquoi-ce-lead-est-prioritaire">exemple de fiche lead</a> montre le résultat. Les séquences complètes par canal figurent dans les <a href="/canaux-activation">canaux d'activation</a>.
    </p>

    <h2>7. Le canal le plus sous-estimé : le timing d'immatriculation</h2>
    <p>
      Une entreprise choisit son expert-comptable dans ses <strong>premières semaines d'existence</strong>. Arriver 3 mois après l'immatriculation, c'est arriver après la signature d'un confrère — ou pire, d'une plateforme.
    </p>

    <KitTimingTimeline />

    <p>
      C'est précisément la logique d'Eligibly :
    </p>
    <ul>
      <li>Chaque matin à 7h, les sociétés <strong>fraîchement immatriculées</strong> (SASU, SAS, EURL, SARL, SEL) sur votre zone et votre verticale ;</li>
      <li>Filtrées sur votre ICP (capital, effectif, code NAF, dirigeant) ;</li>
      <li>Scorées sur la probabilité de conversion ;</li>
      <li>Avec une recommandation d'accroche prête à envoyer.</li>
    </ul>
    <p>
      Là où les fichiers SIRET livrent une liste morte, Eligibly livre une <strong>décision commerciale</strong> : qui contacter aujourd'hui, sur quel canal, avec quel message. Le timing d'immatriculation est le levier qui transforme une méthode marketing en résultats mesurables rapidement.
    </p>

    <h2>8. Deux cabinets accompagnés : ce que montre le terrain</h2>
    <p>
      Le démarchage ne produit des rendez-vous que si le dirigeant contacté trouve, en vérifiant le cabinet, une présence claire et crédible. Les deux cas ci-dessous illustrent chacune des deux couches.
    </p>
    <table>
      <thead><tr><th scope="col">Cabinet</th><th scope="col">Ce qui a été construit</th><th scope="col">Ce qui est mesuré</th></tr></thead>
      <tbody>
        <tr>
          <td><a href="/blog/cas-client-empartners">EM Partners</a> — Mickael Fellous, Charenton-le-Pont</td>
          <td>Image de marque, site, fiche Google et collecte d'avis, puis détection quotidienne des sociétés nouvellement créées</td>
          <td>Six mois après l'activation (février 2026), chiffres confirmés par le cabinet : 3 leads qualifiés par semaine, environ 35 % transformés en rendez-vous, 12 jours de délai médian entre premier contact et lettre de mission, 95 avis Google à 5,0/5</td>
        </tr>
        <tr>
          <td><a href="/blog/cas-client-san-group">San Group</a> — Claire et Ilan Koohen, Levallois-Perret</td>
          <td>Identité et positionnement, site organisé par mission, clientèle et statut, contenus et référencement, parcours de contact avec message pré-qualifié</td>
          <td>Choix et livrables vérifiables sur le site du cabinet ; aucun résultat de trafic ou de clientèle n'est publié à ce stade</td>
        </tr>
      </tbody>
    </table>
    <p>
      Ces résultats ne sont pas une garantie : ils dépendent de la cible, de la zone et du temps que les associés consacrent aux contacts. Ils indiquent l'ordre des opérations : d'abord le socle (offre <a href="/marque-et-visibilite-expert-comptable">Marque &amp; visibilité</a>), ensuite le flux (offre <a href="/leads-experts-comptables">Détection &amp; prospection</a>).
    </p>

    <h2>9. Les erreurs à éviter</h2>
    <p>
      Même avec la bonne méthode, certains écueils reviennent. Les voici, avec des exemples concrets pour les repérer avant qu'ils ne coûtent des rendez-vous.
    </p>
    <ul>
      <li>
        <strong>Le publipostage massif non ciblé</strong> — envoyer 500 courriers identiques à toutes les sociétés du département, sans filtre sur le code NAF, l'effectif ou l'ancienneté d'immatriculation, produit 0 RDV et abîme l'image du cabinet. Mieux vaut 50 courriers personnalisés à des créations de la semaine sur votre verticale.
      </li>
      <li>
        <strong>Le message générique « Bonjour, nous sommes un cabinet d'expertise comptable »</strong> — ce type d'approche est supprimé en 3 secondes. À l'inverse, un message du type « Madame, votre SASU de conseil IT, immatriculée le 12 juillet, entre dans sa première période de TVA. Voici les 3 pièges à éviter » obtient un taux de réponse nettement supérieur, parce qu'il prouve que vous avez fait le travail amont.
      </li>
      <li>
        <strong>Attendre le bouche-à-oreille seul</strong> — un cabinet qui perd 4 clients par an (cession, cessation, départ) et n'en signe que 2 par recommandation réduit mécaniquement son chiffre. Le bouche-à-oreille est un levier ; il ne doit pas être le seul moteur de croissance.
      </li>
      <li>
        <strong>Confondre visibilité et démarchage</strong> — un post LinkedIn par semaine est utile, mais il ne remplace pas un contact direct. Un prospect qui vous a vu 3 fois sur LinkedIn acceptera plus facilement votre appel ; un prospect qui ne vous a jamais vu raccrochera plus vite.
      </li>
      <li>
        <strong>Négliger la fluidité du contact</strong> — un formulaire de contact à 8 champs, un standard injoignable entre 12h et 14h, ou l'absence de prise de RDV en ligne annulent l'effort marketing. Un créateur qui cherche un expert-comptable aujourd'hui ne vous rappellera pas demain : il appellera le suivant.
      </li>
      <li>
        <strong>Ne pas former les collaborateurs à la posture conseil</strong> — en RDV, un collaborateur qui cite d'abord ses honoraires avant de parler de la situation du dirigeant perd 80 % des ventes. La vente se joue sur la capacité à écouter, structurer et rassurer, pas sur la grille tarifaire.
      </li>
    </ul>
    <p>
      Éviter ces erreurs, c'est déjà gagner la moitié de la bataille. L'autre moitié tient dans l'exécution quotidienne — et dans la checklist qui suit.
    </p>

    <h2>10. Checklist marketing : les 12 axes qui génèrent des rendez-vous</h2>
    <p>
      Un cabinet invisible en ligne n'existe pas pour les créateurs d'aujourd'hui. Cette checklist ne vise pas à faire de vous un expert technique : elle identifie les 12 axes concrets qui font la différence entre un site vitrine et une machine d'acquisition. Elle s'appuie sur les orientations du CNOEC (Leadtech 2026, travaux Data & IA), les retours de nos cabinets pilotes et les cas EM Partners et San Group.
    </p>

    <h3>1. Site web qui convertit</h3>
    <p>
      Votre site est votre premier commercial silencieux. Il doit dire en 3 secondes pourquoi un prospect devrait vous contacter plutôt qu'un confrère.
    </p>
    <ul>
      <li>☐ <strong>Une promesse visible dès la première page</strong> : quel métier vous servez, dans quelle zone, avec quel résultat concret. Exemple : « Expert-comptable des SASU tech en Île-de-France, de la création à la levée. »</li>
      <li>☐ <strong>Une page par métier ciblé</strong> (SASU tech, e-commerce, CHR, holdings, professions libérales…). Cela montre que vous comprenez leurs contraintes spécifiques — TVA, paie, charges, financement.</li>
      <li>☐ <strong>Une page « Équipe » crédible</strong> avec les associés nommés, leurs parcours et leurs numéros d'inscription à l'Ordre. La confiance commence par la transparence.</li>
      <li>☐ <strong>Des preuves concrètes</strong> : témoignages clients, chiffres du cabinet (nombre de dossiers, années d'expérience), logos des partenaires ou réseaux.</li>
      <li>☐ <strong>Un site rapide sur mobile</strong> : il s'affiche en moins de 2 secondes, les textes se lisent sans zoom, et les formulaires sont courts.</li>
      <li>☐ <strong>Mentions légales, RGPD et politique de confidentialité à jour</strong> — c'est un gage de sérieux et une obligation déontologique.</li>
    </ul>

    <h3>2. Google avis</h3>
    <p>
      Avant de vous contacter, un prospect tape votre nom sur Google. La fiche Google Business Profile et les avis clients sont souvent le premier contact réel avec votre cabinet.
    </p>
    <ul>
      <li>☐ <strong>Une fiche Google Business Profile complète et à jour</strong> : adresse, téléphone, horaires, photos du cabinet, services proposés.</li>
      <li>☐ <strong>Demander systématiquement un avis après 6 mois de collaboration</strong> — pas au début (trop tôt), pas après un contentieux (trop risqué).</li>
      <li>☐ <strong>Répondre à tous les avis</strong>, y compris les négatifs, avec professionnalisme et sans dénigrer les confrères.</li>
      <li>☐ <strong>Viser un score supérieur à 4,5 étoiles</strong> avec au moins 10 avis pour déclencher la confiance.</li>
    </ul>

    <h3>3. Visibilité sur les moteurs de recherche</h3>
    <p>
      Le SEO reste le canal d'acquisition à plus fort ROI sur le long terme. Il ne s'agit pas d'être premier sur « expert-comptable Paris » mais d'apparaître sur les recherches précises de votre client idéal.
    </p>
    <ul>
      <li>☐ <strong>Cibler les recherches de votre ICP</strong> : « expert-comptable SASU e-commerce Lyon » plutôt que des requêtes génériques où tout le monde est perdu.</li>
      <li>☐ <strong>Un titre et une description unique par page</strong>, avec une structure de titres claire (H1, H2, H3) pour guider le lecteur et Google.</li>
      <li>☐ <strong>Un balisage LocalBusiness</strong> pour que Google affiche le cabinet comme une entreprise locale avec adresse, téléphone et horaires.</li>
      <li>☐ <strong>Des contenus sourcés</strong> : chaque article s'appuie sur des sources officielles (INSEE, CNOEC, Légifrance, BOFiP) pour renforcer l'autorité.</li>
      <li>☐ <strong>Google Search Console et Analytics configurés</strong> : pour savoir quelles pages attirent du trafic et où corriger.</li>
      <li>☐ <strong>Un maillage interne cohérent</strong> : les pages verticales renvoient vers les articles, qui renvoient vers la page de contact.</li>
    </ul>

    <h3>4. Visibilité dans les LLM</h3>
    <p>
      De plus en plus de dirigeants posent leurs questions à une IA avant de taper sur Google (« quel expert-comptable pour une SASU tech à Lyon ? »). Le CNOEC en fait explicitement un enjeu professionnel dans ses <a href="https://www.experts-comptables.fr/travaux-data-et-ia" target="_blank" rel="noopener noreferrer">travaux Data et IA</a>.
    </p>
    <ul>
      <li>☐ <strong>Un fichier <code>llms.txt</code> à la racine du site</strong> pour indiquer aux modèles quelles pages sont importantes.</li>
      <li>☐ <strong>Des pages claires sur votre méthode, vos verticales et vos résultats</strong> — ce que l'IA peut citer sans ambiguïté.</li>
      <li>☐ <strong>Un contenu bien structuré</strong> : titres, listes et tableaux que les modèles extraient facilement.</li>
      <li>☐ <strong>Des mentions externes cohérentes</strong> : annuaire officiel de l'OEC, page LinkedIn du cabinet, articles de presse professionnelle.</li>
      <li>☐ <strong>Un nom de marque identifiable</strong> et une bio cohérente sur tous les canaux — un modèle ne recommande que ce qu'il identifie sans doute.</li>
      <li>☐ <strong>Des contenus datés et à jour</strong> : les modèles récents privilégient les sources récentes et maintenues.</li>
    </ul>

    <h3>5. Réseaux sociaux</h3>
    <p>
      La profession s'installe sur les réseaux — et c'est un mouvement de fond. LinkedIn concentre le trafic B2B utile ; Instagram, TikTok et YouTube émergent pour les cabinets qui parlent aux créateurs de moins de 40 ans.
    </p>
    <ul>
      <li>☐ <strong>LinkedIn</strong> : 1 à 2 posts / semaine, un point de vue, pas des news. Les associés qui postent en leur nom performent mieux que les pages cabinet.</li>
      <li>☐ <strong>Instagram / TikTok</strong> : format court, pédagogie fiscale, réponses aux questions récurrentes des créateurs. Un cabinet qui vulgarise attire son ICP.</li>
      <li>☐ <strong>Podcast / YouTube</strong> : format long, interviews de dirigeants clients, positionnement d'expertise sur une verticale.</li>
      <li>☐ <strong>Objectif</strong> : que le cabinet devienne reconnaissable. Un dirigeant qui a vu 3 posts d'un associé avant de le contacter arrive en RDV déjà à moitié convaincu.</li>
    </ul>

    <h3>6. Faciliter les formulaires de contact</h3>
    <p>
      La meilleure prospection du monde ne sert à rien si le prospect ne peut pas vous joindre facilement. Un créateur qui cherche un expert-comptable aujourd'hui ne vous rappellera pas demain : il appellera le suivant.
    </p>
    <ul>
      <li>☐ <strong>Un formulaire de contact à 3 champs maximum</strong> : nom, email, téléphone. Demandez le reste en RDV.</li>
      <li>☐ <strong>Une prise de RDV en ligne visible</strong> (Cal.com, Calendly) en haut et en bas de chaque page, et dans les signatures d'email.</li>
      <li>☐ <strong>Un numéro de téléphone joignable</strong> et un temps de réponse email inférieur à 4 heures ouvrées.</li>
      <li>☐ <strong>Canaux modernes proposés</strong> : WhatsApp Business pour les questions rapides, Slack partagé pour les clients tech/SaaS.</li>
      <li>☐ <strong>Confirmation immédiate</strong> après soumission : le prospect sait que sa demande est prise en compte.</li>
    </ul>

    <h3>7. Stratégie d'outbound avec Eligibly</h3>
    <p>
      La visibilité inbound ne suffit pas à court terme. Le démarchage direct devient légitime dès qu'il est pertinent : ciblé sur votre ICP, contextualisé et déclenché au bon moment. Eligibly transforme les immatriculations de la veille en décisions commerciales actionnables.
    </p>
    <ul>
      <li>☐ <strong>Définir votre ICP formel</strong> : formes juridiques (SASU, SAS, EURL, SARL, SEL), zone géographique, code NAF, capital et effectif cible.</li>
      <li>☐ <strong>Recevoir chaque matin à 7h les sociétés fraîchement immatriculées</strong> correspondant à votre ICP, filtrées et scorées.</li>
      <li>☐ <strong>Contacter dans les premières semaines</strong> : c'est le moment où le dirigeant choisit encore son expert-comptable.</li>
      <li>☐ <strong>Utiliser l'accroche contextuelle</strong> fournie par Eligibly (ex: « Madame, votre SASU de conseil IT, immatriculée le 12 juillet, entre dans sa première période de TVA. Voici les 3 pièges à éviter. »).</li>
      <li>☐ <strong>Piloter par le nombre de RDV / mois</strong> et par le taux de conversion, pas par le nombre de emails envoyés.</li>
      <li>☐ <strong>Objectif à définir</strong> : fixer le volume exploitable et les taux de rendez-vous et de signature à partir de vos propres mesures, sans extrapoler un cas client.</li>
    </ul>

    <h3>8. Canal prescripteur : banquiers, avocats, notaires, courtiers</h3>
    <p>
      C'est souvent le canal à plus fort taux de conversion — et le moins structuré. Les prescripteurs voient passer des créateurs d'entreprise avant tout le monde. Un bon partenariat génère des rendez-vous chauds sans démarchage froid.
    </p>
    <ul>
      <li>☐ <strong>Identifier 10 à 20 prescripteurs actifs</strong> sur votre zone : banquiers conseiller entreprise, avocats d'affaires, notaires, courtiers en prêts, cabinets de recrutement, incubateurs.</li>
      <li>☐ <strong>Préparer un one-pager de présentation</strong> : votre ICP, vos verticales, votre différence, comment vous rémunérez ou remerciez les recommandations.</li>
      <li>☐ <strong>Organiser 1 déjeuner / trimestre</strong> avec 5 prescripteurs bien choisis. Objectif : rester en tête lorsqu'un créateur leur demande « tu connais un bon expert-comptable ? ».</li>
      <li>☐ <strong>Tracer les recommandations</strong> dans un simple tableau ou votre CRM : origine, date, statut, résultat.</li>
      <li>☐ <strong>Réactiver les prescripteurs inactifs</strong> tous les 6 mois avec un email court et un contenu utile (ex. « 3 changements fiscaux à communiquer à vos créateurs »).</li>
    </ul>

    <h3>9. Lead magnets : transformer les visiteurs en leads</h3>
    <p>
      Un créateur qui arrive sur votre site n'est pas prêt à appeler. Proposez-lui un contenu utile en échange de son email. C'est le principe du lead magnet : faible friction, forte valeur, début d'une relation.
    </p>
    <ul>
      <li>☐ <strong>Choisir 3 sujets ciblés sur votre ICP</strong> : par exemple « Checklist TVA pour SASU tech », « Guide rémunération président SAS », « 5 pièges à éviter à la création d'une SARL ».</li>
      <li>☐ <strong>Formater en PDF de 2 à 5 pages</strong> : concret, sans jargon, avec des cases à cocher et des exemples chiffrés.</li>
      <li>☐ <strong>Proposer le téléchargement contre un email</strong> sur les pages verticales, les articles de blog et la page d'accueil.</li>
      <li>☐ <strong>Envoyer une séquence de 3 emails de nurture</strong> après téléchargement : approfondissement, témoignage, proposition de RDV.</li>
      <li>☐ <strong>Mesurer le taux de conversion</strong> : téléchargements / visiteurs de la page, puis RDV / téléchargements.</li>
    </ul>

    <h3>10. Webinaires et ateliers : vendre en enseignant</h3>
    <p>
      Les dirigeants paient cher leur méconnaissance fiscale. Un cabinet qui enseigne sur une verticale précise attire des prospects déjà qualifiés et positionne l'expert-comptable comme référent.
    </p>
    <ul>
      <li>☐ <strong>Choisir 3 thématiques récurrentes</strong> : « Créer sa SASU en 2026 », « IS ou IR : comment choisir ? », « Optimiser sa rémunération de dirigeant ».</li>
      <li>☐ <strong>Format 45 min + 15 min de questions</strong> : dense, pratique, avec des cas chiffrés.</li>
      <li>☐ <strong>Diffuser sur LinkedIn</strong>, votre newsletter et les partenariats prescripteurs 2 semaines avant.</li>
      <li>☐ <strong>Transformer le replay</strong> en article de blog, post LinkedIn et extrait court pour les réseaux.</li>
      <li>☐ <strong>Proposer un RDV individuel à la fin</strong> : le taux de conversion est élevé car le public est déjà engagé.</li>
    </ul>

    <h3>11. Témoignages et cas clients : la preuve sociale</h3>
    <p>
      Un prospect doute toujours. Les avis et les témoignages réduisent ce doute avant le premier contact. Ils sont aussi un signal fort pour Google et les LLM.
    </p>
    <ul>
      <li>☐ <strong>Collecter 1 témoignage vidéo par verticale</strong> : 2 à 3 minutes, client qui raconte son problème, la solution et le résultat chiffré.</li>
      <li>☐ <strong>Afficher des chiffres concrets</strong> : « temps gagné sur la paie », « réduction des délais de clôture », « taux de satisfaction ».</li>
      <li>☐ <strong>Intégrer les témoignages sur les pages verticales</strong> et la page d'accueil, pas seulement sur une page isolée.</li>
      <li>☐ <strong>Demander un avis Google après 6 mois de collaboration</strong> — et répondre à tous les avis, positifs comme négatifs.</li>
      <li>☐ <strong>Créer des fiches cas clients écrites</strong> : situation, actions, résultats, nom du client (avec autorisation).</li>
    </ul>

    <h3>12. Programme de parrainage : activer ses clients ambassadeurs</h3>
    <p>
      Vos clients existants sont votre meilleur canal d'acquisition — s'ils ont un motif simple et immédiat de recommander. Un programme de parrainage structuré transforme le bouche-à-oreille en levier pilotable.
    </p>
    <ul>
      <li>☐ <strong>Formaliser l'offre de parrainage</strong> : crédit d'honoraires, remise sur la prochaine mission, ou cadeau professionnel.</li>
      <li>☐ <strong>Communiquer à chaque nouvelle signature</strong> : « Vous connaissez un créateur qui aurait besoin d'un expert-comptable ? ».</li>
      <li>☐ <strong>Faciliter l'action</strong> : un formulaire simple, un email type, ou un lien à partager.</li>
      <li>☐ <strong>Traiter les recommandations sous 48 h</strong> : un prospect parrainé qui attend perd confiance.</li>
      <li>☐ <strong>Mesurer le nombre de clients signés par parrainage</strong> par trimestre et le coût moyen de ce canal.</li>
    </ul>

    <h2>Conclusion — Osez, sobrement.</h2>
    <KitFourCategories />
    <p>
      Le message du 75<sup>e</sup> Congrès de l'OEC tient en une ligne : <em>le marketing n'est plus un tabou, c'est un devoir de gestion</em>. Un cabinet qui ne pilote pas son acquisition subit son marché ; un cabinet qui structure sa démarche — ICP, offre, visibilité, démarchage, mesure — reprend la main.
    </p>
    <p>
      <strong>Le bon client, au bon moment, avec le bon message.</strong> C'est l'objet d'Eligibly : rendre le cabinet vérifiable, puis signaler chaque jour les sociétés nouvellement créées qui correspondent à sa cible.
    </p>
    <h3>Pour passer à l'action</h3>
    <ul>
      <li><a href="/demo">Prendre rendez-vous pour une démonstration</a> : 30 minutes sur votre zone et votre cible.</li>
      <li><a href="/leads-experts-comptables">Offre Détection &amp; prospection</a> : leads scorés à partir de 10 € par lead, pilote de 14 jours sans carte bancaire.</li>
      <li><a href="/marque-et-visibilite-expert-comptable">Offre Marque &amp; visibilité</a> : site, fiche Google, avis et présence dans les assistants IA.</li>
      <li><a href="/prospection-cabinet-comptable">Méthode de prospection en cabinet</a> et <a href="/simulateur-roi-ia-cabinet">simulateur de valeur client</a> pour chiffrer l'enjeu.</li>
      <li>Les cas <a href="/blog/cas-client-empartners">EM Partners</a> et <a href="/blog/cas-client-san-group">San Group</a>, pour voir le détail de ce qui a été réalisé.</li>
    </ul>
  </ArticleShell>
);

export default GuideDemarchageClientCabinet;
