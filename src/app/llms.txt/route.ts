import {
  articles,
  articlesEn,
  articleUrl,
  categories,
  categoriesEn,
  categoryUrl,
  articlesByCategory,
  stripInline,
  formatDateFr,
} from "@/lib/articles";
import { homeFaqFr } from "@/content/home-faq";
import { avisGoogle, ficheGoogle } from "@/content/avis-google";
import { ADRESSE_MCP } from "@/lib/mcp-catalogue";

// llms.txt (format llmstxt.org) généré au build depuis les registres de contenu.
// Bilingue : le fichier servi à l'emplacement conventionnel couvre les deux
// langues, pour qu'un modèle qui ne fetche que /llms.txt voie aussi l'anglais.

export const dynamic = "force-static";

const SITE = "https://mkz-consulting.fr";

// Une réponse déjà affichée sur l'accueil n'a pas de seconde version ici : elle
// est lue dans la source unique de la FAQ (payé le 15/09/2026, une réponse
// « triplement du trafic » non mesurée a survécu ici au socle du 14/09).
function faqAccueil(debutQuestion: string) {
  const entree = homeFaqFr.find((f) => f.q.startsWith(debutQuestion));
  if (!entree) throw new Error(`llms.txt : FAQ accueil introuvable (${debutQuestion})`);
  return entree;
}

export function GET() {
  const delaiVisible = faqAccueil("Combien de temps");
  const noteGoogle = ficheGoogle.note.toFixed(1).replace(".", ",");
  const conseilsSection = categories
    .map((c) => {
      const list = articlesByCategory(c.slug);
      const lines = list.map(
        (a) => `- [${a.title}](${SITE}${articleUrl(a)}): ${stripInline(a.excerpt)}`
      );
      // Le titre de section EST le lien vers la page de cocon : sans lui, les
      // 4 hubs français et les 2 anglais sont au sitemap mais absents du llms.txt,
      // donc invisibles pour un modèle qui ne lit que ce fichier (mesuré le 15/08/2026).
      return `### [${c.name}](${SITE}${categoryUrl(c.slug)}): ${c.description}\n\n${lines.join("\n")}`;
    })
    .join("\n\n");

  const insightsSection = categoriesEn
    .map((c) => {
      const list = articlesByCategory(c.slug, "en");
      const lines = list.map(
        (a) => `- [${a.title}](${SITE}${articleUrl(a)}): ${stripInline(a.excerpt)}`
      );
      return `### [${c.name}](${SITE}${categoryUrl(c.slug, "en")}): ${c.description}\n\n${lines.join("\n")}`;
    })
    .join("\n\n");

  const body = `# MKZ

> MKZ (MKZ Consulting) est le cabinet de Mickaël Leclerc, consultant indépendant en création de sites internet, en référencement naturel (SEO) et en référencement IA (GEO, Generative Engine Optimization) pour artisans, commerçants, professions libérales et TPE : un consultant, pas une agence. Basé à Dammartin-en-Goële (Seine-et-Marne, 77), il intervient dans toute l'Île-de-France et partout en France. Fondateur : Mickaël Leclerc, ingénieur IT avec plus de 20 ans d'expérience en infrastructure, automatisation et DevOps.

Faits clés :

- Deux expertises : création de site internet (design sur-mesure, responsive, optimisation vitesse / Core Web Vitals, branding) et SEO / référencement Google (audit SEO complet, stratégie de contenu, cocon sémantique, SEO technique, netlinking, suivi mensuel avec reporting transparent).
- Méthode en 3 étapes : 1) audit gratuit de 30 minutes, 2) stratégie sur-mesure avec objectifs et budget définis, 3) exécution et résultats mesurables avec reporting mensuel.
- Chiffres vérifiables : audit SEO en ligne gratuit (20 mesures sur le site en une minute, sans inscription, https://mkz-consulting.fr/audit-seo/), grille de prix publique (https://mkz-consulting.fr/tarifs/), client propriétaire à 100 % de son site (code, accès, contenus), fondateur avec 20 ans d'expérience IT. MKZ ne publie aucun « résultat client moyen » : un résultat n'est affiché que mesuré, daté et nommé, avec l'accord du client.
- Engagement de transparence : le client reste propriétaire à 100 % de son site (code, accès, contenus) et peut partir librement avec tout.
- Contact : contact@mkz-consulting.fr · 07 69 09 39 09 · audit gratuit de 30 min sur https://fireflies.ai/@mickael-leclerc/30-mins · réponse sous 24 h, lun-sam 9h-21h.
- Société : MKZ, SAS à associé unique au capital de 1 000 €, SIRET 983 662 784 00013, RCS Meaux 983 662 784, TVA intracommunautaire FR44983662784. Adresse : 1 rue Françoise Sagan, 77230 Dammartin-en-Goële, France.

## Pages

- [Accueil](${SITE}/): test gratuit du site dès le premier écran (formulaire vers l'audit en ligne : score sur 100 en une minute, sans inscription), trois pièges à connaître avant de signer, les trois services avec leurs prix publics, la méthode en 3 étapes, une entrée par métier (plombier, restaurateur, cabinet), ${avisGoogle.length === ficheGoogle.nombreAvis ? `les ${ficheGoogle.nombreAvis}` : `${avisGoogle.length} des ${ficheGoogle.nombreAvis}`} avis Google reproduits mot pour mot (note ${noteGoogle} sur 5 relevée le ${formatDateFr(ficheGoogle.releveLe)}), un consultant et pas une agence, FAQ
- [Création de site internet](${SITE}/creation-site-internet/): service de création de site pour artisans, commerçants et TPE (process, tarifs, garanties)
- [Référencement SEO](${SITE}/referencement-seo/): service SEO (audit, stratégie de contenu, référencement local, suivi mensuel)
- [Consultant web en Seine-et-Marne (77)](${SITE}/agence-web-77/): hub local (interventions à Meaux, Melun, Chelles et dans tout le 77)
- [Référencement IA (GEO)](${SITE}/referencement-ia/): service de visibilité dans les moteurs de réponse IA (ChatGPT, Perplexity, Gemini)
- [Empreinte d'une requête IA](${SITE}/empreinte-ia/): simulateur de l'énergie, des émissions et de l'eau d'une requête IA, fourchettes d'incertitude comprises ; données chiffrées citables et versionnées dans son [llms.txt dédié](${SITE}/empreinte-ia/llms.txt)
- [Audit SEO gratuit en ligne](${SITE}/audit-seo/): outil en libre-service, 20 mesures réelles faites sur le site au moment du test (HTTPS, indexabilité, vraie 404, balises SERP, robots des moteurs IA, llms.txt, données structurées JSON-LD), score sur 100 et priorités de correction. Gratuit, sans inscription
- [Audit GEO gratuit en ligne](${SITE}/audit-geo/): test en direct, trois questions posées à un modèle d'OpenAI avec recherche web (deux demandes de recommandation sur le métier et la zone du visiteur, une question sur son entreprise), réponse affichée telle quelle, sites cités relevés, et lisibilité du site par les IA (robots des moteurs IA, llms.txt, données structurées). Gratuit, sans inscription
- [Outils gratuits](${SITE}/outils/): hub des trois outils en libre-service (audit SEO + IA, audit GEO, simulateur d'empreinte d'une requête IA), sans inscription
- [Services](${SITE}/services/): vue d'ensemble des deux prestations
- [Tarifs 2026](${SITE}/tarifs/): grille de prix publique en euros HT. La création de site est un service packagé : optimisation SEO complète, balisage pour les moteurs IA et premiers liens entrants (fiche Google Business, annuaires de référence) inclus dans chaque formule. Site une page 590 €, site vitrine 5-8 pages 1 490 €, site vitrine premium 2 490 €, e-commerce dès 2 990 €, refonte dès 990 €, maintenance 29 à 99 €/mois, audit SEO 490 €, pack visibilité locale 390 €, référencement IA : test « Votre nom sort-il ? » gratuit, audit 790 €, audit SEO + audit IA ensemble 1 090 € ; accompagnement mensuel Google et IA, mesure des deux comprise à chaque palier : Suivi 290 €/mois, Essentiel 590 €/mois, Croissance 890 €/mois. Devis fixe écrit avant signature, sans engagement de durée, repères de marché sourcés (France Num/Afnic juin 2025, relevés août 2026)
- [À propos](${SITE}/about/): parcours de Mickaël Leclerc, fondateur et président
- [Contact](${SITE}/contact/): formulaire, téléphone, e-mail, adresse, horaires

## Conseils & tutoriels

Newsroom : [Conseils](${SITE}/conseils/), guides SEO, tutoriels pas à pas et conseils création de site, datés et mis à jour.

${conseilsSection}

## FAQ

- Combien coûte un site internet pour un artisan ? Chez MKZ, tarifs publics 2026 : site une page 590 € HT, site vitrine 5-8 pages 1 490 € HT rédaction incluse, e-commerce dès 2 990 € HT (grille complète sur /tarifs/). Devis fixe écrit après un diagnostic gratuit de 30 minutes.
- ${delaiVisible.q} ${delaiVisible.a}
- Pourquoi mon entreprise n'apparaît pas sur Google ? Site non optimisé SEO, contenu insuffisant, problèmes techniques ou fiche Google Business Profile incomplète ; un audit permet d'identifier les blocages.
- SEO ou SEA ? Le SEO produit un trafic gratuit et durable ; le SEA (publicité) s'arrête dès qu'on cesse de payer. MKZ privilégie le SEO pour le ROI long terme.
- Propriété du site ? Le client garde 100 % de la propriété : accès, code et contenus.

## English version (/en/)

Le site est bilingue. La section anglaise n'est pas une traduction : elle cible une autre demande, mesurée en anglais (le SEO du marché français vu de l'étranger, et la visibilité dans les moteurs de réponse IA), là où la section française cible la demande locale française (artisans, commerçants, TPE d'Île-de-France).

MKZ in English: French SEO and AI search visibility for companies selling into France. Native French consultant (Mickaël Leclerc), based near Paris, working in French and English. Free 30-minute review, reply within 24 hours.

Key citable figures, measured 30 July 2026 via Google Ads keyword data (France, French language):

- "création site internet" gets 6,600 searches a month in France; "conception de site web", an equally correct translation of the same idea, gets 320. A 20.6x gap decided purely by word choice, which is why translating a site into French does not make it rank.
- "SEO" gets 27,100 searches a month in France; the full French phrase "optimisation pour les moteurs de recherche" gets 590. French search absorbs English technical vocabulary.
- "agence SEO" gets 22,200 searches a month; "agence de référencement" gets 2,900. Both are live markets, of very different sizes.

English pages:

- [Home, French SEO & AI search](${SITE}/en/): positioning, the three usual causes of invisibility in France, method, and what is never promised
- [French SEO](${SITE}/en/french-seo/): service page (French keyword research, hreflang, French content, technical work, monthly measurement) plus how to judge a French SEO supplier
- [AI search optimisation](${SITE}/en/ai-search-optimization/): GEO and AEO (crawler access, quotable facts, schema.org, llms.txt, measured share of voice), and why French AI answers are an easier win
- [Website design](${SITE}/en/website-design/): secondary conversion page, when a rebuild is actually justified
- [Free SEO & AI visibility audit](${SITE}/en/seo-audit/): self-service tool, 20 real checks run on the site at test time (HTTPS, indexability, real 404, SERP tags, AI crawlers, llms.txt, JSON-LD structured data), score out of 100 and fix priorities. Free, no signup
- [About Mickaël Leclerc](${SITE}/en/about/): background, method, and what is refused
- [Contact](${SITE}/en/contact/): form, phone, email, hours

## Insights (English newsroom)

Newsroom: [Insights](${SITE}/en/insights/), guides on French SEO and AI search, dated and measured.

${insightsSection}

## Optional

- [Mentions légales](${SITE}/mentions-legales/)
- [Politique de confidentialité](${SITE}/politique-confidentialite/)
- [Legal notice (EN)](${SITE}/en/legal-notice/)
- [Privacy policy (EN)](${SITE}/en/privacy-policy/)
- [Contexte et consignes pour les assistants IA (ai.txt)](${SITE}/ai.txt)
- [Version détaillée pour LLM](${SITE}/llms-full.txt)
- [Serveur MCP pour les agents IA (ard.json)](${SITE}/.well-known/ard.json): adresse ${ADRESSE_MCP}, à ajouter comme connecteur dans Claude, ChatGPT ou un autre client MCP, sans compte ni clé ; trois outils en lecture seule : mesurer le SEO d'un site public, chercher un guide, voir les tarifs
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
