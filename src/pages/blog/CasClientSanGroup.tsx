import { ArticleShell } from "./ArticleShell";
import sanGroupAccueil from "@/assets/cas-clients/san-group-accueil.jpg.asset.json";

const CasClientSanGroup = () => (
  <ArticleShell
    badge="Cas client cabinet EC"
    title="Cas client San Group : rendre les missions du cabinet concrètes sur son site"
    subtitle="Comment Eligibly a accompagné Claire et Ilan Koohen, associés du Cabinet S.A.N Group à Levallois-Perret, sur quatre volets : identité et positionnement, site, contenus et référencement, formulaires et parcours de contact."
    date="2026-12-29"
    readTime="8 min de lecture"
    url="/blog/cas-client-san-group"
    description="Cas client San Group : cabinet d'expertise comptable de Levallois-Perret accompagné par Eligibly sur l'identité, le site, les contenus, le référencement et le parcours de contact. Périmètre, choix et livrables, sans résultat commercial non mesuré."
    category="Cas client cabinet EC"
    sources={[
      { label: "Cabinet S.A.N Group — site officiel", url: "https://www.san-group.fr" },
      { label: "Cabinet S.A.N Group — exemples de livrables (données fictives)", url: "https://www.san-group.fr/exemples-livrables" },
      { label: "OEC — Code de déontologie des professionnels de l'expertise comptable", url: "https://www.experts-comptables.fr/code-de-deontologie" },
      { label: "Google Search Central — Créer du contenu utile, fiable et centré sur l'utilisateur", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=fr" },
    ]}
    related={[
      { title: "Offre Marque & visibilité pour cabinet d'expertise comptable", href: "/marque-et-visibilite-expert-comptable" },
      { title: "Cas client EM Partners : de la présence digitale à la prospection", href: "/blog/cas-client-empartners" },
      { title: "Créer le site web d'un cabinet d'expertise comptable", href: "/blog/creer-site-web-expert-comptable-guide" },
      { title: "Marketing cabinet comptable : le plan en 12 axes", href: "/marketing-cabinet-comptable" },
    ]}
  >
    <p>
      <strong>En bref.</strong> Le Cabinet S.A.N Group, fondé en 2022 par Claire et Ilan Koohen à Levallois-Perret, a été accompagné par Eligibly dans le cadre de l'offre <a href="/marque-et-visibilite-expert-comptable">Marque &amp; visibilité</a>. Le périmètre couvre quatre volets : identité et positionnement, création du site, contenus et référencement, formulaires et parcours de contact. Ce cas décrit les choix effectués et ce qui est vérifiable sur <a href="https://www.san-group.fr" target="_blank" rel="noopener noreferrer">san-group.fr</a>. Il ne présente aucun gain de trafic ni de clientèle : ces mesures ne sont pas encore documentées.
    </p>

    <table>
      <thead><tr><th scope="col">Repère</th><th scope="col">Cabinet S.A.N Group</th></tr></thead>
      <tbody>
        <tr><td>Associés</td><td>Claire et Ilan Koohen</td></tr>
        <tr><td>Implantation</td><td>Levallois-Perret (Hauts-de-Seine), missions partout en France</td></tr>
        <tr><td>Création du cabinet</td><td>2022</td></tr>
        <tr><td>Missions présentées</td><td>Expertise comptable, fiscalité, paie, DAF externalisé et pilotage</td></tr>
        <tr><td>Offre Eligibly</td><td>Marque &amp; visibilité</td></tr>
        <tr><td>Volets confiés</td><td>Identité et positionnement · site · contenus et référencement · formulaires et parcours de contact</td></tr>
      </tbody>
    </table>

    <figure>
      <img
        src={sanGroupAccueil.url}
        alt="Page d'accueil du site san-group.fr : promesse « Des comptes à jour pour décider », associés nommés, boutons Prendre rendez-vous et Échanger par WhatsApp"
        width={1440}
        height={810}
        loading="lazy"
        decoding="async"
      />
      <figcaption>Page d'accueil de san-group.fr, capture du 29 décembre 2026. La promesse, les associés, l'inscription à l'Ordre et les deux moyens de contact sont visibles sans défilement.</figcaption>
    </figure>

    <h2>1. Le point de départ : des missions difficiles à distinguer de celles d'un confrère</h2>
    <p>
      Un site de cabinet énumère en général les mêmes rubriques : tenue, bilan, fiscalité, social, conseil. Le dirigeant qui compare trois cabinets ne peut alors arbitrer que sur le prix ou la proximité. L'enjeu pour San Group était différent : montrer <strong>ce que le cabinet s'engage à tenir</strong> et <strong>ce que le dirigeant reçoit</strong>, avant le premier rendez-vous.
    </p>
    <p>
      Les quatre volets ont été traités dans cet ordre, car chacun conditionne le suivant : le positionnement fixe ce que le site doit dire, le site fixe les pages à rédiger, les contenus amènent les visiteurs, le parcours de contact les transforme en échanges qualifiés.
    </p>

    <h2>2. Volet 1 — Identité et positionnement</h2>
    <p>Le positionnement tient en une phrase, affichée en tête de site : <strong>« Des comptes à jour pour décider. »</strong> Elle relie la mission réglementaire (comptabilité, fiscalité, paie suivies toute l'année) à son usage par le dirigeant (trésorerie, décisions de gestion).</p>
    <ul>
      <li><strong>Des associés nommés</strong> : Claire et Ilan Koohen apparaissent dès la première phrase, avec la mention « missions supervisées » et l'inscription à l'Ordre des experts-comptables.</li>
      <li><strong>Six engagements comparables</strong> plutôt qu'une liste de qualités : un associé qui répond sous 48 h, des échéances tenues, une comptabilité à jour au fil de l'eau, des chiffres pour décider, des outils sans ressaisie, des honoraires détaillés dans la lettre de mission.</li>
      <li><strong>Un ancrage local explicite</strong> : Levallois-Perret, Neuilly et les Hauts-de-Seine, sans renoncer aux missions à distance.</li>
      <li><strong>Une identité visuelle propre</strong> : illustrations à l'aquarelle et palette sobre, pour éviter les banques d'images interchangeables.</li>
    </ul>
    <p>
      Chaque engagement est formulé de façon vérifiable par le client, ce qui reste conforme à l'exigence d'information loyale du Code de déontologie.
    </p>

    <h2>3. Volet 2 — Le site : une entrée par mission, par clientèle et par situation</h2>
    <p>L'arborescence part des questions du dirigeant et non de l'organigramme du cabinet. Trois entrées coexistent :</p>
    <table>
      <thead><tr><th scope="col">Entrée</th><th scope="col">Pages</th><th scope="col">Question à laquelle elle répond</th></tr></thead>
      <tbody>
        <tr><td>Par mission</td><td>Expertise comptable · DAF &amp; pilotage</td><td>« Que fait précisément le cabinet ? »</td></tr>
        <tr><td>Par clientèle</td><td>Indépendants · dirigeants de TPE · sociétés en croissance</td><td>« Est-ce un cabinet pour une entreprise comme la mienne ? »</td></tr>
        <tr><td>Par structure ou activité</td><td>SASU · SCI · holding · e-commerce · profession libérale · indépendant</td><td>« Connaît-il les règles propres à mon statut ? »</td></tr>
        <tr><td>Preuves</td><td>Le cabinet · FAQ · exemples de livrables · simulateurs</td><td>« Que vais-je recevoir, et dans quel délai ? »</td></tr>
      </tbody>
    </table>
    <p>
      Deux choix méritent d'être repris par d'autres cabinets. D'abord, la page d'accueil montre <strong>l'état d'un dossier semaine après semaine</strong> (rapprochement bancaire, acompte d'IS, paie, pièces manquantes, trésorerie à 13 semaines) plutôt qu'une description abstraite du suivi. Ensuite, la page « Exemples de livrables » présente un reporting mensuel, un plan de trésorerie et un bilan commentés, <strong>explicitement signalés comme fictifs</strong> : le prospect voit le format sans qu'aucune donnée client ne soit exposée.
    </p>

    <h2>4. Volet 3 — Contenus et référencement</h2>
    <p>Les contenus traitent des décisions que le dirigeant a réellement sur son bureau, et chacun renvoie vers la mission correspondante :</p>
    <ul>
      <li><strong>Trésorerie</strong> : construire un plan à 13 semaines, avec un simulateur de délais clients.</li>
      <li><strong>Fiscalité</strong> : TVA sur les encaissements ou sur les débits, actions à vérifier avant le 31 décembre, apport-cession et report d'imposition.</li>
      <li><strong>Dirigeant</strong> : rémunération en SAS et en SARL, préparation de la clôture.</li>
      <li><strong>Réglementaire</strong> : échéance de septembre 2026 pour la facturation électronique.</li>
    </ul>
    <p>Sur le plan du référencement, trois principes ont guidé le travail :</p>
    <ul>
      <li><strong>Une page par intention de recherche</strong> : « expert-comptable SASU », « expert-comptable SCI », « DAF externalisé » ont chacune leur page, au lieu d'une page « Services » unique.</li>
      <li><strong>Une FAQ rédigée comme des réponses de cabinet</strong> : périmètre de la mission, délais de production, livrables, transmission des pièces, confidentialité. Ce format est lisible par les moteurs de recherche comme par les assistants IA.</li>
      <li><strong>Un maillage du contenu vers l'action</strong> : chaque guide propose la mission associée et un accès direct à la prise de contact.</li>
    </ul>

    <h2>5. Volet 4 — Formulaires et parcours de contact</h2>
    <p>Le parcours a été conçu pour que le premier échange porte sur le dossier, pas sur la collecte d'informations :</p>
    <ul>
      <li><strong>Une promesse de contact précise</strong> : premier échange de 30 minutes, retour sous 48 heures ouvrées avec une première lecture et, si la mission correspond, une proposition chiffrée.</li>
      <li><strong>Deux voies visibles partout</strong> : « Prendre rendez-vous » et « Échanger par WhatsApp », en tête de page et après chaque section.</li>
      <li><strong>Un message WhatsApp pré-rempli</strong> : société, forme juridique, sujet et échéance à traiter. Le cabinet reçoit une demande déjà qualifiée.</li>
      <li><strong>Des liens de contact contextualisés</strong> : depuis une page mission, le formulaire s'ouvre avec le besoin déjà sélectionné (par exemple « DAF externalisé — plan de trésorerie à 13 semaines »).</li>
      <li><strong>Des avis reproduits sans reformulation</strong> : la page Contact cite des extraits d'avis Google publics et renvoie vers la fiche du cabinet.</li>
    </ul>

    <h2>6. Ce qui est vérifiable aujourd'hui, et ce qui ne l'est pas encore</h2>
    <table>
      <thead><tr><th scope="col">Élément</th><th scope="col">Statut</th></tr></thead>
      <tbody>
        <tr><td>Positionnement, arborescence, contenus et parcours de contact</td><td>Vérifiables sur san-group.fr</td></tr>
        <tr><td>Note Google du cabinet</td><td>5,0 / 5 sur 42 avis, affichés par le cabinet sur son site (relevé du 29 décembre 2026). Ces avis reflètent le travail du cabinet auprès de ses clients, non un effet de l'accompagnement.</td></tr>
        <tr><td>Trafic, demandes entrantes, lettres de mission signées</td><td>Non publiés : aucune mesure n'est documentée à ce stade</td></tr>
      </tbody>
    </table>
    <p>
      Nous compléterons ce cas lorsque des mesures datées seront disponibles. Pour un exemple chiffré, le <a href="/blog/cas-client-empartners">cas EM Partners</a> présente des résultats confirmés par le cabinet six mois après l'activation de la détection de leads.
    </p>

    <h2>7. Ce qu'un autre cabinet peut en retenir</h2>
    <ol>
      <li><strong>Remplacer les qualités par des engagements.</strong> « Réactif » ne se compare pas ; « réponse d'un associé sous 48 h » si.</li>
      <li><strong>Montrer un livrable avant le rendez-vous.</strong> Un exemple fictif clairement signalé suffit à rendre la mission tangible.</li>
      <li><strong>Créer une page par situation de dirigeant.</strong> Statut, taille, activité : chaque page répond à une recherche précise.</li>
      <li><strong>Écrire sur les décisions, pas sur l'actualité du cabinet.</strong> Un guide de trésorerie ou de rémunération attire le bon lecteur.</li>
      <li><strong>Qualifier la demande dès le premier message.</strong> Forme juridique, sujet et échéance évitent un aller-retour.</li>
    </ol>

    <h2>8. Appliquer la même méthode à votre cabinet</h2>
    <p>
      Ces quatre volets constituent le socle de l'offre <a href="/marque-et-visibilite-expert-comptable">Marque &amp; visibilité</a>. Une fois ce socle en place, l'offre <a href="/leads-experts-comptables">Détection &amp; prospection</a> peut s'y adosser : un dirigeant contacté vérifie le cabinet en ligne avant de répondre.
    </p>
    <p>
      Pour situer votre cabinet sur ces quatre volets, <a href="/demo">prenez rendez-vous pour un échange de 30 minutes</a>. Vous pouvez aussi commencer par le <a href="/diagnostic-visibilite-ia">diagnostic de visibilité IA</a> ou par le <a href="/marketing-cabinet-comptable">plan marketing en 12 axes</a>.
    </p>
  </ArticleShell>
);

export default CasClientSanGroup;
