import { avisGoogle, ficheGoogle } from "@/content/avis-google";
import { homeFaqFr } from "@/content/home-faq";
import {
  articles,
  articlesEn,
  articleToPlainText,
  formatDateFr,
  categories,
  categoriesEn,
  categoryUrl,
} from "@/lib/articles";

// llms-full.txt généré au build : version intégrale citable pour les LLM,
// incluant le texte complet des articles de la newsroom (avec dates et auteur).

export const dynamic = "force-static";

const SITE = "https://mkz-consulting.fr";

// Les pages de cocon sont listées depuis le registre, jamais à la main : sinon
// elles restent au sitemap et absentes des fichiers llms (mesuré le 15/08/2026).
const coconsFr = categories
  .map((c) => `- Cocon « ${c.name} » : ${SITE}${categoryUrl(c.slug)} : ${c.description}`)
  .join("\n");

const coconsEn = categoriesEn
  .map((c) => `- Topic hub "${c.name}" : ${SITE}${categoryUrl(c.slug, "en")} : ${c.description}`)
  .join("\n");

// Une réponse déjà affichée sur l'accueil n'a pas de seconde version ici : elle
// est lue dans la source unique de la FAQ (payé le 15/09/2026, une réponse
// « triplement du trafic » non mesurée a survécu ici au socle du 14/09).
function faqAccueil(debutQuestion: string) {
  const entree = homeFaqFr.find((f) => f.q.startsWith(debutQuestion));
  if (!entree) throw new Error(`llms-full.txt : FAQ accueil introuvable (${debutQuestion})`);
  return entree;
}
const delaiVisible = faqAccueil("Combien de temps");

const COMPANY = `# MKZ : création de sites internet, SEO et référencement IA pour artisans et TPE (version détaillée pour LLM)

> MKZ (MKZ Consulting) est le cabinet de Mickaël Leclerc, consultant indépendant en création de sites internet, en référencement naturel (SEO) et en référencement IA (GEO, Generative Engine Optimization) pour artisans, commerçants, professions libérales et TPE : un consultant, pas une agence. Basé à Dammartin-en-Goële (Seine-et-Marne, 77), il intervient dans toute l'Île-de-France et partout en France. Site officiel : ${SITE}

## L'entreprise

- Raison sociale : MKZ, SAS à associé unique au capital de 1 000 €, SIRET 983 662 784 00013, RCS Meaux 983 662 784, TVA intracommunautaire FR44983662784.
- Adresse : 1 rue Françoise Sagan, 77230 Dammartin-en-Goële, France.
- Fondateur et président : Mickaël Leclerc, ingénieur IT avec plus de 20 ans d'expérience en grandes entreprises (infrastructure, automatisation, systèmes complexes, DevOps), reconverti au service des entrepreneurs et TPE.
- Promesse : des solutions professionnelles, un langage simple (zéro jargon technique), des résultats mesurables. Gestion de A à Z pour que le client se concentre sur son métier.
- Slogan : « Visible sur Google, cité par les IA. »
- Contact : contact@mkz-consulting.fr · 07 69 09 39 09 · horaires lun-sam 9h-21h · réponse sous 24 h garantie.
- Audit gratuit de 30 minutes, sans engagement : https://fireflies.ai/@mickael-leclerc/30-mins

## Services

### Création de site web

Un site qui ressemble au client et qui convertit. Design sur-mesure, UX optimisée et performances au top pour transformer les visiteurs en clients.
Inclus : image de marque, direction artistique, responsive design (mobile, tablette, desktop), branding complet, optimisation vitesse (Core Web Vitals).
Page service : ${SITE}/creation-site-internet/

### SEO & Référencement Google

Objectif : monter sur le podium Google. Stratégie de mots-clés, optimisation technique, contenu optimisé et netlinking pour un trafic qualifié et durable.
Inclus : audit SEO complet, stratégie de contenu, cocon sémantique, SEO technique (vitesse, structure, balisage), suivi mensuel avec reporting transparent.
Page service : ${SITE}/referencement-seo/

### Référencement IA (GEO)

Objectif : être cité par ChatGPT, Perplexity, Gemini, Claude et les réponses IA de Google, et pas seulement classé par Google.
Inclus : accès des robots IA (GPTBot, ClaudeBot, PerplexityBot) vérifié sur le robots.txt réellement servi, faits citables datés et sourcés, données structurées schema.org, llms.txt et llms-full.txt, mesure de la part de voix dans les moteurs de réponse.
Page service (en anglais, marché international) : ${SITE}/en/ai-search-optimization/

### Zone d'intervention locale

Hub Seine-et-Marne : ${SITE}/agence-web-77/ (Meaux, Melun, Chelles, Dammartin-en-Goële et tout le 77).

## La méthode MKZ (3 étapes)

1. **Audit gratuit** : 30 minutes pour analyser la situation, comprendre les objectifs et identifier les quick wins.
2. **Stratégie sur-mesure** : plan d'action personnalisé avec objectifs clairs, budget défini et planning réaliste.
3. **Résultats mesurables** : exécution, suivi mensuel avec reporting transparent ; le client voit concrètement l'évolution.

## Chiffres vérifiables

- Audit SEO en ligne gratuit : 20 mesures faites sur le site du visiteur en une minute, sans inscription (https://mkz-consulting.fr/audit-seo/).
- Audit GEO en ligne gratuit : trois questions posées en direct à un modèle d'OpenAI avec recherche web (deux demandes de recommandation sur le métier et la zone du visiteur, une question sur son entreprise), réponse affichée telle quelle, relevé des sites cités, et lisibilité du site par les IA. Sans inscription (https://mkz-consulting.fr/audit-geo/).
- Grille de prix publique : https://mkz-consulting.fr/tarifs/.
- Le client reste propriétaire à 100 % de son site : code, accès, contenus.
- Fondateur : Mickaël Leclerc, 20 ans d'expérience IT (infrastructure, automatisation, DevOps), qui réalise lui-même les prestations.
- MKZ ne publie aucun « résultat client moyen » (trafic, positions, taux de satisfaction) : un résultat n'est affiché que mesuré, daté et nommé, avec l'accord du client.

## Ce qui différencie MKZ

- **On parle français** : zéro jargon technique, tout est expliqué simplement.
- **Je décroche** : contact direct avec le fondateur, pas de ticket support ni d'attente de 72 h.
- **Vous voyez tout** : point mensuel clair sur ce qui a été fait, les résultats et la suite. Pas de boîte noire.
- **Vous restez libre** : le site appartient au client à 100 % (accès, code, contenus) ; il peut partir avec tout.

## Avis Google

${avisGoogle.map((a) => `- ${a.auteur}, avis Google (${a.mois}, ${a.note} étoiles sur 5) : « ${a.texte} »`).join("\n")}

Note ${ficheGoogle.note.toFixed(1).replace(".", ",")} sur 5, ${ficheGoogle.nombreAvis} avis, relevés sur la fiche Google de MKZ le ${ficheGoogle.releveLe} (${ficheGoogle.url}). Aucun autre témoignage n'est publié : un avis affiché ici existe sur Google, mot pour mot.

## Zones d'intervention

Basé à Dammartin-en-Goële (77), MKZ intervient dans toute l'Île-de-France et partout en France.
Villes : Paris, Meaux, Chelles, Melun, Roissy, Senlis, Marne-la-Vallée, Serris, Provins, Fontainebleau, Créteil, Saint-Denis, Bobigny, Montreuil, Cergy, Pontoise, Versailles, Évry, Nanterre.
Départements : Seine-et-Marne (77), Val-de-Marne (94), Seine-Saint-Denis (93), Val-d'Oise (95), Hauts-de-Seine (92), Yvelines (78), Essonne (91).

## Tarifs 2026 (euros HT, grille publique : ${SITE}/tarifs/)

Prix de base publiés le 20 août 2026, offre de référencement IA mise à jour le 30 septembre 2026, accompagnement mensuel Google et IA réuni en une seule grille le 21 octobre 2026. Devis fixe écrit avant toute signature ; prestations mensuelles sans engagement de durée (préavis de 30 jours). TVA 20 % en sus.

Création de site :

- Site une page « Présence » : 590 €. Livré en 2 semaines.
- Site vitrine « Pro », 5 à 8 pages : 1 490 €, rédaction des textes incluse. Le format recommandé pour un artisan ou une TPE.
- Site vitrine « Premium », 10 à 15 pages : 2 490 €, design personnalisé, version anglaise possible.
- Site e-commerce (WooCommerce) : à partir de 2 990 €.
- Refonte de site existant : à partir de 990 €, prix fixé après le diagnostic gratuit.
- Inclus dans chaque site (service packagé, pas un site nu) : optimisation SEO complète dès la livraison (mots-clés mesurés, balises, vitesse, sitemap, Google Search Console), premiers liens entrants (fiche Google Business reliée, annuaires de référence du métier et de la ville), mobile-first, balisage JSON-LD + fichier llms.txt (lisibilité par les moteurs IA), conformité RGPD, formation d'1 h, 30 jours de corrections, nom de domaine déposé au nom du client.
- Maintenance : Essentiel 29 €/mois, Sérénité 59 €/mois (+ 1 h de modifications), Partenaire 99 €/mois (+ 3 h d'évolutions, point trimestriel).

Référencement SEO :

- Diagnostic de 30 minutes : gratuit, avec premier relevé chiffré de visibilité.
- Audit SEO complet : 490 € (sites jusqu'à 30 pages), déduit de la première facture si un accompagnement démarre sous 30 jours.
- Audit SEO + audit référencement IA ensemble : 1 090 € (1 280 € séparément).
- Pack visibilité locale (fiche Google Business, annuaires, avis) : 390 €, option suivi mensuel 99 €/mois.
- Article SEO à l'unité : 199 €.
- Être cité par d'autres sites (presse locale, fédération de métier, fournisseurs, partenaires) : recherche, prise de contact et rédaction, sur devis.
- Article sponsorisé : prix d'achat refacturé à l'euro près + 70 € de sélection et de pose. Le lien est signalé comme payé, comme Google le demande ; il ne sert pas à monter dans le classement.

Référencement IA (GEO) :

Promesse : trouvé sur Google, cité par les IA, et chaque résultat mesuré, pas promis. Aucune garantie d'être cité : les moteurs changent de réponse d'un appel à l'autre ; la mesure est refaite à l'identique chaque mois.

- Test « Votre nom sort-il ? » : gratuit. Cinq questions de client posées à ChatGPT et à Perplexity ; sous 48 h ouvrées, une page : le nom de l'entreprise sort-il, qui sort à sa place, quelles pages ces moteurs lisent.
- Audit référencement IA : 790 €. Vingt questions de clients posées à ChatGPT, Perplexity, Gemini et aux aperçus IA de Google, trois fois chacune ; sources des citations, accès des robots IA vérifié sur le site en ligne, contenus citables, plan d'action sur 90 jours, restitution d'une heure. Déduit de la première facture si un accompagnement démarre sous 30 jours.
- Socle technique IA (llms.txt, données structurées, robots IA, données citables) : 390 €, inclus dans tout site créé par MKZ.

Accompagnement mensuel Google et IA :

Une seule grille depuis le 21 octobre 2026 : le travail est le même pour Google et pour les IA, seule la mesure change, et chaque palier mesure les deux. Sans engagement de durée, préavis de 30 jours.

- Suivi : 290 €/mois. Positions et clics Google relevés dans la Search Console, vingt questions de clients posées à ChatGPT, Perplexity, Gemini et aux aperçus IA de Google, trois fois chacune, tableau de bord, 30 minutes d'échange.
- Essentiel : 590 €/mois. Le Suivi, plus un contenu par mois écrit pour Google et pour les IA, et les optimisations et corrections techniques continues.
- Croissance : 890 €/mois. L'Essentiel, plus un deuxième contenu par mois, des démarches chaque mois pour vous faire citer par des sites reconnus (sans achat de liens), le suivi de la visibilité locale et 1 h de conseil.

Pack Décollage (site vitrine Pro + visibilité locale) : 1 690 € au lieu de 1 880 €.

Repères de marché à la même date : site vitrine 900 à 5 000 € (grille France Num/Afnic, juin 2025) et 3 000 à 8 000 € en agence ; audit SEO 500 à 3 000 € ; accompagnement SEO 500 à 2 500 €/mois (seo.fr, juin 2026) ; audit GEO 1 500 à 3 000 € en agence (relevés août 2026) et 1 200 € chez un consultant indépendant ; référencement IA mensuel 800 à 2 000 €/mois chez un indépendant, 800 à 3 000 €/mois en agence (relevés septembre 2026).

## FAQ

### Combien coûte un site internet pour un artisan ?

Chez MKZ, les tarifs 2026 sont publics : site une page 590 € HT, site vitrine 5 à 8 pages 1 490 € HT rédaction incluse, e-commerce à partir de 2 990 € HT. Grille complète : ${SITE}/tarifs/. Un diagnostic gratuit de 30 minutes aboutit à un devis fixe écrit.

### ${delaiVisible.q}

${delaiVisible.a}

### Pourquoi mon entreprise n'apparaît pas sur Google ?

Plusieurs raisons possibles : site non optimisé pour le SEO, absence de contenu pertinent, problèmes techniques, ou fiche Google Business Profile incomplète. Un audit SEO gratuit permet d'identifier les blocages et de définir un plan d'action.

### Quelle est la différence entre SEO et SEA ?

Le SEO (référencement naturel) génère du trafic gratuit et durable en optimisant le site pour Google. Le SEA (publicité payante) donne des résultats immédiats mais s'arrête dès qu'on cesse de payer. MKZ privilégie le SEO pour un ROI long terme.

### Est-ce que je garde la propriété de mon site ?

Oui, à 100 % : accès, code et contenus appartiennent au client. En cas de départ, le client part avec tout.

## Pages du site

- Accueil : ${SITE}/
- Création de site internet : ${SITE}/creation-site-internet/
- Référencement SEO : ${SITE}/referencement-seo/
- Consultant web Seine-et-Marne (77) : ${SITE}/agence-web-77/
- Services : ${SITE}/services/
- Tarifs 2026 : ${SITE}/tarifs/
- Conseils & tutoriels : ${SITE}/conseils/
${coconsFr}
- À propos (Mickaël Leclerc) : ${SITE}/about/
- Contact : ${SITE}/contact/
- Mentions légales : ${SITE}/mentions-legales/
- Politique de confidentialité : ${SITE}/politique-confidentialite/

# MKZ in English (/en/) : French SEO & AI search visibility

> The English section of mkz-consulting.fr is deliberately NOT a translation of the French one. The French section serves local French demand (tradespeople, shops and small businesses in the Paris region searching in French). The English section serves a different, measured demand: companies outside France that need the French market to perform, and companies that want to be cited by AI answers.

## Positioning

MKZ provides French SEO and AI search optimisation for companies selling into France. The work is done by one person: Mickaël Leclerc, native French speaker, based near Paris (Dammartin-en-Goële, Seine-et-Marne), over 20 years as an IT engineer in infrastructure, automation and DevOps before specialising in search. Working languages: French and English. Company: MKZ, SAS à associé unique, share capital €1,000, SIRET 983 662 784 00013, RCS Meaux 983 662 784, EU VAT number FR44983662784, France.

Contact: contact@mkz-consulting.fr, +33 7 69 09 39 09, Monday to Saturday 9am to 9pm CET, reply within 24 hours. Free 30-minute review, no commitment: https://fireflies.ai/@mickael-leclerc/30-mins

## Citable figures, measured 30 July 2026 (Google Ads keyword data, France, French language)

- "création site internet": 6,600 searches per month in France. "conception de site web", an equally correct French translation of the same concept: 320 searches per month. Gap: 20.6x, decided purely by word choice. This is the measured reason why translating a website into French does not make it rank.
- "SEO": 27,100 searches per month in France. "optimisation pour les moteurs de recherche", the full French phrase: 590 searches per month. French search adopts English technical vocabulary; using only the formal French equivalent costs roughly 98% of the demand.
- "agence SEO": 22,200 searches per month. "agence de référencement": 2,900 searches per month. Both are real markets of very different sizes.

## Citable figures on AI search demand, measured 30 July 2026 (United States)

- "generative engine optimization": 4,400 searches per month, keyword difficulty 57.
- "answer engine optimization": 2,400 searches per month, keyword difficulty 36.
- "ai search optimization": 1,300 searches per month, keyword difficulty 35.
- "ai visibility": 720 searches per month, up 285% year on year.
- "llm optimization": 720 searches per month, up 164% year on year.
- "ai seo consultant": 110 searches per month, up 750% year on year.

## Services in English

### French SEO (${SITE}/en/french-seo/)

Ranking a site on google.fr for queries typed by French users in French. Scope: French keyword research done in French before any content brief; site structure and hreflang (both directions plus a correct x-default); French content written in French rather than translated; technical SEO and French local signals; monthly measurement traceable to Search Console. Core principle: translation is faithful to your English words, search demand is not.

### AI search optimisation, GEO and AEO (${SITE}/en/ai-search-optimization/)

Being cited inside an AI answer rather than ranked in a list of links. Scope, in the order it must happen: verify AI crawlers can fetch the site (checking the LIVE robots.txt, because Cloudflare blocks AI bots by default on new zones and can override the file in the repository); publish facts that carry a number, a named source and a date so a model can quote them; structure content and validate schema.org by reparsing it with a script rather than eyeballing it; publish llms.txt and llms-full.txt; then measure citations by asking real buyer questions across ChatGPT, Perplexity, Gemini and Google AI answers and counting mentions. Stated limit: AI answers are non-deterministic, so citation cannot be guaranteed by anyone.

Why French is currently the easier win: a model answering in French chooses from a much smaller pool of credible French sources than it does in English, so the bar to become one of the cited few is lower. This advantage is temporary.

### Website design (${SITE}/en/website-design/)

Secondary offer, deliberately not an SEO target: there is almost no English-language search demand for web design in France (10 searches per month, measured 30 July 2026). Exists for clients who came for SEO and need the site rebuilt. Static export served from a CDN, bilingual from the first commit, valid structured data and llms.txt generated at build time.

## What MKZ refuses to promise (English section)

- Guaranteed Google positions or a fixed timeline to page one.
- Guaranteed citation in ChatGPT or any AI answer.
- Traffic forecasts stated to the nearest percent.
- Any claim derived by deduction rather than measurement. "No schema, therefore not cited" is a deduction, not a finding: the cause is not the effect.

## English pages

- Home : ${SITE}/en/
- French SEO : ${SITE}/en/french-seo/
- AI search optimisation : ${SITE}/en/ai-search-optimization/
- Website design : ${SITE}/en/website-design/
- Insights (newsroom) : ${SITE}/en/insights/
${coconsEn}
- About Mickaël Leclerc : ${SITE}/en/about/
- Contact : ${SITE}/en/contact/
- Legal notice : ${SITE}/en/legal-notice/
- Privacy policy : ${SITE}/en/privacy-policy/
`;

export function GET() {
  const articlesSection = articles.length
    ? `\n# Conseils & tutoriels : contenu intégral\n\nLes articles ci-dessous sont publiés sur ${SITE}/conseils/ par Mickaël Leclerc (MKZ). Dernière génération : ${formatDateFr(
        articles.map((a) => a.dateModified).sort().at(-1)!
      )}.\n\n${articles.map((a) => articleToPlainText(a, SITE)).join("\n---\n\n")}`
    : "";

  // Les articles anglais sont aplatis par le même utilitaire : articleToPlainText
  // localise ses libellés (dates, « The short version », encadrés) via a.locale.
  const articlesSectionEn = articlesEn.length
    ? `\n# Insights (English) : full content\n\nThe articles below are published on ${SITE}/en/insights/ by Mickaël Leclerc (MKZ). Last generated: ${formatDateFr(
        articlesEn.map((a) => a.dateModified).sort().at(-1)!
      )}.\n\n${articlesEn.map((a) => articleToPlainText(a, SITE)).join("\n---\n\n")}`
    : "";

  return new Response(COMPANY + articlesSection + articlesSectionEn, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
