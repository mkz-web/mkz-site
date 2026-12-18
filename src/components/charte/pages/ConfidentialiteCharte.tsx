// Page /politique-confidentialite/ à la nouvelle charte (maquette codée du 20/10/2026).
// Texte identique à ConfidentialiteContent.tsx (comparé phrase par phrase le 21/10/2026). Toute
// évolution du dispositif de mesure se répercute aussi dans la version anglaise. Écarts voulus :
// liens internes en next/link, liens externes en nouvel onglet, DPA de Fireflies en nofollow,
// comme sur le site.
// Composant GÉNÉRÉ depuis la maquette (politique-confidentialite.html, version du 20/10/2026) par construire-page.mjs,
// puis branché sur les données du site ; les écarts voulus sont listés ci-dessus.

import Link from "next/link";
import ChartePage from "@/components/charte/ChartePage";
import "@/components/charte/metier.css";
import "@/components/charte/pages.css";

export default function ConfidentialiteCharte() {
  return (
    <ChartePage chemin="/politique-confidentialite/" classes="page-annexe page-clair">
      {/* EN-TÊTE · sobre et centré, comme les articles */}
      <header className="legal-tete" data-theme="clair">
        <div className="enveloppe legal-tete__in">
          <nav className="ariane" aria-label="Fil d'Ariane"><Link href="/">Accueil</Link><span aria-hidden="true">›</span><span aria-current="page">Politique de confidentialité</span></nav>
          <h1>Politique de confidentialité</h1>
          <p className="legal-tete__intro">La présente politique de confidentialité décrit comment MKZ collecte, utilise et protège les informations personnelles que vous nous transmettez via le site <a href="https://mkz-consulting.fr">mkz-consulting.fr</a>.</p>
        </div>
      </header>

      {/* CORPS · sommaire collant à gauche, colonne de lecture à droite (gabarit des articles) */}
      <div className="enveloppe art-corps">
        <aside className="art-cote">
          <nav className="art-sommaire" aria-label="Sommaire"><details open><summary>Sommaire</summary><ol>
            <li><a href="#responsable-du-traitement">Responsable du traitement</a></li>
            <li><a href="#donnees-collectees">Données collectées</a></li>
            <li><a href="#finalites-du-traitement">Finalités du traitement</a></li>
            <li><a href="#base-legale">Base légale</a></li>
            <li><a href="#duree-de-conservation">Durée de conservation</a></li>
            <li><a href="#partage-des-donnees">Partage des données</a></li>
            <li><a href="#transferts-hors-ue">Transferts de données hors Union européenne</a></li>
            <li><a href="#assistant">Assistant du site</a></li>
            <li><a href="#prospection">Prospection auprès des professionnels</a></li>
            <li><a href="#vos-droits">Vos droits</a></li>
            <li><a href="#cookies">Cookies</a></li>
            <li><a href="#securite">Sécurité</a></li>
            <li><a href="#modifications">Modifications</a></li>
          </ol></details></nav>
        </aside>
        <div className="lecture legal-texte">
          <h2 id="responsable-du-traitement">Responsable du traitement</h2>
          <div className="legal-fiche">
            <p><strong>MKZ</strong>, SAS à associé unique</p>
            <p>1 rue Françoise Sagan, 77230 Dammartin-en-Goële</p>
            <p>Email : <a href="mailto:contact@mkz-consulting.fr">contact@mkz-consulting.fr</a></p>
            <p>Téléphone : <a href="tel:0769093909">07 69 09 39 09</a></p>
          </div>

          <h2 id="donnees-collectees">Données collectées</h2>
          <p>Nous collectons les données que vous nous transmettez volontairement via :</p>
          <ul>
            <li><strong>Le formulaire de contact :</strong> nom, adresse email, sujet et message</li>
            <li><strong>La prise de rendez-vous :</strong> nom et adresse email (via Fireflies)</li>
            <li><strong>Les appels téléphoniques :</strong> numéro de téléphone et informations échangées</li>
            <li><strong>L’outil d’audit SEO gratuit :</strong> adresse email et adresse du site analysé, uniquement si vous demandez le rapport et cochez la case de consentement. Le scan lui-même ne traite qu’une adresse de site publique et ne collecte aucune donnée personnelle</li>
            <li><strong>L’outil d’audit GEO gratuit :</strong> l’adresse du site, le nom de l’entreprise, son métier et sa zone, que vous saisissez. Ces informations entrent dans les questions posées à un modèle d’OpenAI par notre prestataire de mesure (DataForSEO), et les réponses sont gardées 24 heures pour ne pas reposer la même question. Votre adresse email n’est collectée que si vous demandez la lecture de vos réponses et cochez la case de consentement</li>
            <li><strong>L’assistant du site :</strong> les questions posées dans la fenêtre « Une question ? » et, si vous demandez à être rappelé, votre prénom, votre adresse email, votre téléphone si vous le donnez et le fil de la conversation (voir la section <a href="#assistant">Assistant du site</a>)</li>
          </ul>
          <p>Si vous êtes une entreprise, nous pouvons aussi relever vos coordonnées professionnelles publiques pour vous écrire (voir la section <a href="#prospection">Prospection auprès des professionnels</a>).</p>
          <p>Avec votre consentement, recueilli via le bandeau cookies, nous mesurons l’usage du site (pages visitées, clics, défilement) au moyen des outils Google Analytics 4 et Microsoft Clarity, afin d’améliorer le site. MKZ ne s’en sert pas pour faire de la publicité, mais Microsoft utilise aussi les données de Clarity pour ses propres besoins, publicité comprise (voir la section <a href="#partage-des-donnees">Partage des données</a>). Tant que vous n’avez pas accepté, ces outils ne sont pas chargés et aucune donnée de mesure n’est collectée (voir la section Cookies ci-dessous).</p>

          <h2 id="finalites-du-traitement">Finalités du traitement</h2>
          <p>MKZ utilise vos données personnelles exclusivement pour :</p>
          <ul>
            <li>Répondre à vos demandes de contact ou de devis</li>
            <li>Planifier et réaliser un audit gratuit</li>
            <li>Vous envoyer le rapport d’audit que vous avez demandé via l’outil gratuit, et vous recontacter à son sujet</li>
            <li>Répondre aux questions posées à l’assistant du site, à partir des pages publiées, et vous rappeler si vous le demandez</li>
            <li>Assurer le suivi de la relation commerciale</li>
            <li>Proposer nos services à des entreprises</li>
            <li>Mesurer l’usage du site afin de l’améliorer, si vous l’avez accepté dans le bandeau cookies</li>
            <li>Vous envoyer des informations liées à votre projet (uniquement si vous en avez fait la demande)</li>
          </ul>

          <h2 id="base-legale">Base légale</h2>
          <p>Le traitement de vos données repose sur votre <strong>consentement</strong> (formulaire de contact, prise de rendez-vous, mesure d’audience via le bandeau cookies) et sur l’<strong>intérêt légitime</strong> de MKZ à répondre aux demandes commerciales et à faire connaître ses services aux entreprises.</p>

          <h2 id="duree-de-conservation">Durée de conservation</h2>
          <p>Vos données sont conservées pendant une durée maximale de <strong>3 ans</strong> à compter de votre dernier contact avec MKZ ou, pour la prospection, de leur collecte si vous ne nous avez pas répondu. Au-delà, elles sont supprimées définitivement.</p>

          <h2 id="partage-des-donnees">Partage des données</h2>
          <p>MKZ ne vend pas et ne loue pas vos données personnelles.</p>
          <p>Elles peuvent être traitées, pour le compte de MKZ, par les sous-traitants suivants :</p>
          <ul>
            <li><strong>Cloudflare, Inc.</strong> : hébergement et diffusion du site web (États-Unis)</li>
            <li><strong>Web3Forms</strong> (Web3Creative) : acheminement des messages envoyés via le formulaire de contact et des demandes de rapport de l’outil d’audit (Inde)</li>
            <li><strong>Fireflies.ai Corp.</strong> : gestion de la prise de rendez-vous en ligne (États-Unis)</li>
            <li><strong>Google Ireland Limited</strong> : mesure d’audience via Google Analytics 4, uniquement après votre consentement (Irlande, avec transfert possible vers Google LLC aux États-Unis)</li>
            <li><strong>Anthropic Ireland, Limited</strong> : rédaction des réponses de l’assistant du site par l’API Claude, à partir des pages publiées (Irlande, avec traitement possible hors de l’Union européenne par ses prestataires d’hébergement)</li>
            <li><strong>DataForSEO OÜ</strong> : questions posées à un modèle d’OpenAI pour l’outil d’audit GEO gratuit (Estonie, avec traitement possible hors de l’Union européenne par ses propres prestataires)</li>
          </ul>
          <p><strong>Microsoft Corporation</strong> (États-Unis) n’est pas un sous-traitant de MKZ. Si vous acceptez la mesure d’audience, Microsoft reçoit les données de Microsoft Clarity et les utilise aussi pour ses propres besoins, sous sa propre responsabilité : améliorer ses produits et créer des profils, notamment à des fins publicitaires. Ces usages sont décrits dans <a href="https://clarity.microsoft.com/terms" target="_blank" rel="noopener noreferrer">les conditions de Clarity, en anglais</a> et dans <a href="https://privacy.microsoft.com/fr-fr/privacystatement" target="_blank" rel="noopener noreferrer">la déclaration de confidentialité de Microsoft</a>, qui explique aussi comment exercer vos droits auprès de Microsoft. Si vous refusez, Clarity n’est pas chargé et Microsoft ne reçoit aucune donnée de ce site.</p>

          <h2 id="transferts-hors-ue">Transferts de données hors Union européenne</h2>
          <p>Trois de nos six sous-traitants sont établis hors de l’Union européenne : <strong>Cloudflare, Inc.</strong> et <strong>Fireflies.ai Corp.</strong> aux États-Unis, <strong>Web3Forms</strong> en Inde. Les trois autres sont établis dans l’Union européenne mais peuvent faire traiter des données en dehors : <strong>Google Ireland Limited</strong> par Google LLC aux États-Unis, <strong>Anthropic Ireland, Limited</strong> et <strong>DataForSEO OÜ</strong> par leurs propres prestataires. <strong>Microsoft Corporation</strong>, qui reçoit les données de Clarity, est établi aux États-Unis. L’hébergement du site, l’envoi du formulaire de contact, la prise de rendez-vous, la mesure d’audience, l’audit GEO et l’assistant peuvent donc impliquer un transfert de données personnelles hors de l’Union européenne.</p>
          <p>Ces transferts sont encadrés par les garanties prévues au chapitre V du RGPD :</p>
          <ul>
            <li>un <strong>accord de traitement des données</strong> (DPA) conclu avec chaque sous-traitant, au sens de l’article 28 du RGPD ;</li>
            <li>les <strong>clauses contractuelles types</strong> de la Commission européenne (article 46 du RGPD). Elles constituent le seul fondement du transfert vers <strong>Web3Forms</strong>, l’Inde ne bénéficiant d’aucune décision d’adéquation, et elles sont intégrées aux accords de traitement d’<strong>Anthropic</strong> et de <strong>DataForSEO</strong> ;</li>
            <li>pour Cloudflare, Fireflies, Google LLC et Microsoft uniquement, leur certification au <strong>Data Privacy Framework UE - États-Unis</strong>, qui fait l’objet d’une décision d’adéquation de la Commission européenne du 10 juillet 2023 (article 45 du RGPD).</li>
          </ul>
          <p>Le détail de ces engagements est consultable sur <a href="https://www.cloudflare.com/trust-hub/gdpr/" target="_blank" rel="noopener noreferrer">le centre de conformité de Cloudflare</a>, <a href="https://web3forms.com/dpa" target="_blank" rel="noopener noreferrer">l’accord de traitement de Web3Forms</a>, <a href="https://fireflies.ai/data-processing-agreement" target="_blank" rel="noopener noreferrer nofollow">celui de Fireflies</a>, <a href="https://privacy.microsoft.com/fr-fr/privacystatement" target="_blank" rel="noopener noreferrer">la déclaration de confidentialité de Microsoft</a>, <a href="https://business.safety.google/adsprocessorterms/" target="_blank" rel="noopener noreferrer">les conditions de traitement des données de Google</a>, <a href="https://www.anthropic.com/legal/data-processing-addendum" target="_blank" rel="noopener noreferrer">l’avenant sur le traitement des données d’Anthropic</a> et <a href="https://dataforseo.com/privacy-policy" target="_blank" rel="noopener noreferrer">la politique de confidentialité de DataForSEO</a>. Le délégué à la protection des données de Cloudflare est joignable à <a href="mailto:dpo@cloudflare.com">dpo@cloudflare.com</a>.</p>

          <h2 id="assistant">Assistant du site</h2>
          <p>L’assistant de questions-réponses du site (bouton « Une question ? ») est un service d’intelligence artificielle : vos questions, avec les messages précédents de la même conversation et l’adresse de la page consultée, sont transmises par notre serveur à l’API Claude d’Anthropic Ireland, Limited, qui rédige la réponse à partir des pages publiées sur ce site. MKZ ne conserve pas le contenu des conversations : elles disparaissent à la fermeture de la page, et nos journaux techniques n’en gardent que des données de fonctionnement (page consultée, statut, durée et volume du traitement), jamais le texte. La fenêtre de l’assistant est masquée pour Microsoft Clarity : le texte des conversations n’entre pas dans ses enregistrements.</p>
          <p>Anthropic efface les entrées et les sorties de son API sous 30 jours, sauf conversation signalée pour violation de sa politique d’usage (jusqu’à 2 ans) ou obligation légale, et ne les utilise pas pour entraîner ses modèles (<a href="https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data" target="_blank" rel="noopener noreferrer">durée de conservation</a>, <a href="https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training" target="_blank" rel="noopener noreferrer">entraînement des modèles</a>).</p>
          <p>Ne saisissez pas de données personnelles dans vos questions. Pour être rappelé, utilisez le formulaire proposé dans l’assistant : votre demande est acheminée par Web3Forms, comme le formulaire de contact, et conservée dans les mêmes conditions. Ce traitement repose sur l’intérêt légitime de MKZ à répondre aux questions des visiteurs à partir du contenu publié, et sur votre consentement pour la demande de rappel.</p>

          <p>Les réponses de l’assistant sont rédigées par une intelligence artificielle et marquées comme telles. Claude, le modèle d’Anthropic, y inscrit un filigrane invisible qui suit le texte quand vous le copiez et ne contient aucune information sur vous (<a href="https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content" target="_blank" rel="noopener noreferrer">fonctionnement du marquage, en anglais</a>). La page les étiquette aussi pour les logiciels qui la lisent. Sur une réponse très courte, le filigrane peut ne pas être détectable. Pour toute question sur l’origine d’un texte attribué à l’assistant, écrivez à <a href="mailto:contact@mkz-consulting.fr">contact@mkz-consulting.fr</a>.</p>
          <p>Si votre navigateur intègre un agent IA compatible (proposition de standard WebMCP), le site lui propose quelques outils : lire nos tarifs, chercher un guide, mesurer un site public, poser une question à l’assistant, remplir un formulaire. Aucun de ces outils n’envoie de message : l’envoi d’un formulaire attend votre clic. Une question posée à l’assistant par votre agent est traitée comme une question posée dans la fenêtre. L’éditeur de votre navigateur ou de votre agent applique, de son côté, sa propre politique de confidentialité.</p>

          <h2 id="prospection">Prospection auprès des professionnels</h2>
          <p>MKZ peut écrire à des entreprises pour leur proposer ses services. Nous utilisons alors le nom, l’adresse mail et le téléphone professionnels, relevés sur les sites internet et les fiches publiques des entreprises. Cet usage repose sur l’intérêt légitime de MKZ à faire connaître ses services. Ces données sont gardées trois ans au plus après leur collecte ou votre dernier message.</p>
          <p>Vous pouvez refuser à tout moment, sans donner de raison, en répondant « non » au message reçu ou en écrivant à <a href="mailto:contact@mkz-consulting.fr">contact@mkz-consulting.fr</a>. Votre adresse rejoint alors une liste de refus, gardée au moins trois ans, qui sert uniquement à ne plus vous écrire.</p>

          <h2 id="vos-droits">Vos droits</h2>
          <p>Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez des droits suivants :</p>
          <ul>
            <li><strong>Droit d’accès :</strong> obtenir la confirmation que vos données sont traitées et en recevoir une copie</li>
            <li><strong>Droit de rectification :</strong> demander la correction de données inexactes</li>
            <li><strong>Droit de suppression :</strong> demander l’effacement de vos données</li>
            <li><strong>Droit d’opposition :</strong> vous opposer au traitement de vos données</li>
            <li><strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré</li>
            <li><strong>Droit de retrait du consentement :</strong> retirer votre consentement à tout moment</li>
          </ul>
          <p>Pour exercer vos droits, contactez-nous à : <a href="mailto:contact@mkz-consulting.fr">contact@mkz-consulting.fr</a>. Nous nous engageons à répondre dans un délai de 30 jours.</p>
          <p>En cas de litige, vous pouvez également adresser une réclamation à la CNIL : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>.</p>

          <h2 id="cookies">Cookies</h2>
          <p>Avec votre <strong>consentement</strong>, ce site utilise deux outils de mesure d’audience qui analysent la façon dont les visiteurs utilisent le site (pages vues, clics, défilement) afin de l’améliorer : <strong>Google Analytics 4</strong>, qui dépose les cookies _ga et _ga_* (durée de vie de 13 mois, adresse IP non conservée, aucun signal publicitaire), et <strong>Microsoft Clarity</strong>, qui dépose les cookies _clck (un an) et _clsk (un jour) sur ce site, ainsi que des cookies de Microsoft sur ses propres domaines clarity.ms et bing.com : MUID et SRM_B (13 mois), MR (7 jours), ANONCHK (10 minutes) et SM (le temps de la session). Clarity enregistre aussi le déroulé des visites (rediffusion des pages parcourues), sans le contenu des champs de saisie ni celui de la fenêtre de l’assistant. Microsoft utilise aussi les données de Clarity pour ses propres besoins, dont la création de profils à des fins publicitaires (voir <a href="#partage-des-donnees">Partage des données</a>).</p>
          <p>Ces cookies ne sont déposés que si vous acceptez la catégorie correspondante dans le bandeau affiché lors de votre première visite. Sans votre accord, ces outils ne sont pas chargés et aucun cookie de mesure n’est déposé. Vous pouvez retirer votre consentement à tout moment via le lien « Gérer les cookies » en pied de page : le suivi s’arrête alors immédiatement et les cookies de mesure déposés sur ce site sont effacés. Votre choix, accord ou refus, est conservé six mois dans un cookie technique (mkz-consent) avec sa date et un identifiant aléatoire qui en tient lieu de preuve ; passé ce délai, la question vous est reposée.</p>
          <p>Ce site n’affiche aucune publicité. Des cookies techniques strictement nécessaires au fonctionnement du site, dont la mémorisation de vos choix de consentement, peuvent être déposés sans consentement, conformément à la réglementation en vigueur.</p>

          <h2 id="securite">Sécurité</h2>
          <p>MKZ met en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, perte, destruction ou altération. Le site est hébergé sur l’infrastructure de Cloudflare, Inc. et utilise le protocole HTTPS pour sécuriser les échanges.</p>

          <h2 id="modifications">Modifications</h2>
          <p>MKZ se réserve le droit de modifier la présente politique de confidentialité à tout moment. Toute modification sera publiée sur cette page avec une date de mise à jour.</p>
          <p className="legal-maj">Dernière mise à jour : décembre 2026</p>
        </div>
      </div>
    </ChartePage>
  );
}
