// Les outils que le site propose aux agents IA, sans rien de propre au lieu où ils tournent.
// Deux portes les appellent, avec les mêmes réponses :
// - le navigateur du visiteur (WebMCP, src/lib/webmcp.ts) ;
// - le serveur MCP (functions/mcp/), pour Claude, ChatGPT et les autres clients MCP.
// Chaque porte fournit sa façon de lire une page et de lancer une phase du scan (AccesSite).
//
// - Les prix viennent du JSON-LD de /tarifs/, les guides de llms.txt, lus au moment de l'appel :
//   aucune copie ici, donc rien à mettre à jour quand la grille ou un article change.
// - Le scan laisse de côté la phase « autorite », payante (base DataForSEO) : un agent qui enchaîne
//   les sites ne doit pas consommer le plafond quotidien des visiteurs.
// - Aucun client n'est tenu d'appliquer le schéma des paramètres : chaque entrée est vérifiée ici.
// Contrôles : scripts/tester-webmcp.mjs (navigateur) et scripts/tester-mcp.mjs (serveur).

import type { Locale } from "./i18n";
import { resumerScan, type MesureScan } from "./webmcp-resume";

export const SITE = "https://mkz-consulting.fr";
export const SORTIE_MAX = 1500;
const PHASES = ["robots", "page", "notfound"] as const;

/** `erreur` : l'outil n'a pas rendu ce qui était demandé, et le texte dit quoi corriger ou où aller. */
export interface Reponse {
  texte: string;
  erreur?: boolean;
}

export interface AccesSite {
  /** Lit un fichier du site ; rejette si la réponse n'est pas en 200. */
  lire(chemin: string): Promise<string>;
  /** Lance une phase du scan ; rejette avec le message « cible », « debit » ou autre. */
  scanner(corps: Record<string, string>): Promise<{ origin?: string; checks?: MesureScan[] }>;
  /** Vrai quand l'appelant a renoncé : l'erreur remonte telle quelle. */
  annule?(): boolean;
}

export const TEXTES = {
  fr: {
    adresseVide: "Adresse manquante : donnez l'adresse d'un site public, par exemple exemple.fr.",
    sujetVide: "Sujet manquant : donnez un ou plusieurs mots, par exemple « fiche Google ».",
    questionVide: "Question manquante : écrivez la question à poser, en une ou deux phrases.",
    cible: "Adresse refusée : il faut l'adresse d'un site public, par exemple exemple.fr.",
    injoignable: "Le site ne répond pas en HTTPS : aucune mesure possible.",
    debit: "Trop de demandes pour le moment : réessayez dans une minute, ou ouvrez la page " + SITE + "/outils/.",
    indisponible: "Service indisponible pour le moment. Contact direct : " + SITE + "/contact/.",
    aucunGuide: "Aucun guide ne correspond. Tous les guides : " + SITE + "/conseils/.",
    tarifs: "Tarifs publics de MKZ, en euros HT :",
    tarifsSuite: "Détail de chaque prestation : " + SITE + "/tarifs/",
    tarifsErreur: "Grille illisible pour le moment : elle est publiée sur " + SITE + "/tarifs/.",
    des: "à partir de ",
    a: " à ",
    par: " par ",
    gratuit: "gratuit",
    ia: "Réponse rédigée par une IA à partir des pages du site :",
    sources: "Sources :",
  },
  en: {
    adresseVide: "Missing address: give the address of a public website, for example example.com.",
    sujetVide: "Missing topic: give one or more words, for example \"hreflang\".",
    questionVide: "Missing question: write the question to ask, in one or two sentences.",
    cible: "Address refused: it must be a public website, for example example.com.",
    injoignable: "The site does not answer over HTTPS: nothing could be measured.",
    debit: "Too many requests right now: try again in a minute, or open " + SITE + "/en/tools/.",
    indisponible: "Service unavailable right now. Direct contact: " + SITE + "/en/contact/.",
    aucunGuide: "No guide matches. All the guides: " + SITE + "/en/insights/.",
    tarifs: "",
    tarifsSuite: "",
    tarifsErreur: "",
    des: "from ",
    a: " to ",
    par: " per ",
    gratuit: "free",
    ia: "Answer written by an AI from the pages of this site:",
    sources: "Sources:",
  },
} as const;

/** Coupe à la dernière phrase ou ligne entière sous le budget, jamais en plein mot. */
export function borner(texte: string, max = SORTIE_MAX): string {
  if (texte.length <= max) return texte;
  const tete = texte.slice(0, max - 1);
  const fin = Math.max(tete.lastIndexOf("\n"), tete.lastIndexOf(". ") + 1);
  return (fin > max / 2 ? tete.slice(0, fin) : tete.slice(0, tete.lastIndexOf(" "))).trimEnd() + "…";
}

export function lireTexte(valeur: unknown, max: number): string {
  return typeof valeur === "string" ? valeur.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

// ── Tarifs ──────────────────────────────────────────────────────────────────

interface Offre {
  name?: string;
  price?: string | number;
  priceSpecification?: { price?: number; minPrice?: number; maxPrice?: number; unitText?: string };
}

/** Les offres du catalogue publié dans le JSON-LD d'une page. */
export function lireOffres(html: string): Offre[] {
  for (const [, brut] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    let donnees: { hasOfferCatalog?: { itemListElement?: Offre[] } };
    try {
      donnees = JSON.parse(brut);
    } catch {
      continue;
    }
    const offres = donnees?.hasOfferCatalog?.itemListElement;
    if (Array.isArray(offres) && offres.length) return offres;
  }
  return [];
}

export function prixLisible(offre: Offre): string {
  const t = TEXTES.fr;
  const euros = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, " ") + " €";
  const s = offre.priceSpecification;
  const unite = s?.unitText ? t.par + s.unitText : "";
  const fixe = offre.price ?? s?.price;
  if (fixe !== undefined) return Number(fixe) === 0 ? t.gratuit : euros(Number(fixe)) + unite;
  if (s?.minPrice !== undefined && s.maxPrice !== undefined) return euros(s.minPrice) + t.a + euros(s.maxPrice) + unite;
  if (s?.minPrice !== undefined) return t.des + euros(s.minPrice) + unite;
  return "";
}

export async function voirTarifs(acces: AccesSite): Promise<Reponse> {
  const t = TEXTES.fr;
  try {
    const lignes = lireOffres(await acces.lire("/tarifs/"))
      .map((o) => ({ nom: o.name, prix: prixLisible(o) }))
      .filter((o) => o.nom && o.prix)
      .map((o) => `- ${o.nom} : ${o.prix}`);
    if (!lignes.length) return { texte: t.tarifsErreur, erreur: true };
    return { texte: [t.tarifs, ...lignes, t.tarifsSuite].join("\n") };
  } catch (e) {
    if (acces.annule?.()) throw e;
    return { texte: t.tarifsErreur, erreur: true };
  }
}

// ── Guides ──────────────────────────────────────────────────────────────────

interface Guide {
  titre: string;
  url: string;
  resume: string;
  rubrique: string;
}

const SECTION_GUIDES: Record<Locale, string> = { fr: "## Conseils", en: "## Insights" };

/** Mots qui ne disent rien du sujet. Les mots de moins de trois lettres sont écartés d'office, sauf MOTS_COURTS. */
const MOTS_VIDES = new Set(
  (
    "les des une pour par sur dans avec sans que qui est sont son ses mon mes ton tes nos vos notre votre leur leurs nous vous ils elle elles " +
    "cette ces aux plus moins tout tous toute quand quoi comment pourquoi combien quel quelle quels quelles etre avoir fait faire faut doit " +
    "peut entre comme meme soi the and for how what why when with your you our from that this are does not can get into its who " +
    "reponse reponses trouver trouve changer answer answers find"
  ).split(" ")
);
/** Mots présents dans presque tous les guides : ils départagent deux guides, ils n'en font pas entrer un. */
const MOTS_COMMUNS = new Set(["site", "internet", "web", "website", "pas"]);
const MOTS_COURTS = new Set(["ia", "ai"]);

/** Qui demande « IA » demande aussi ChatGPT ou Gemini, à poids égal ; l'inverse ne vaut que pour moitié (PROCHES). */
const ASSISTANTS = new Set(["chatgpt", "gemini", "perplexity", "claude"]);

/** Le client dit « lent », le guide dit « vitesse » : les mots d'une même ligne se répondent, pour moitié. */
const PROCHES = [
  "ia ai geo aeo llm chatgpt gemini perplexity claude copilot mistral",
  "vitesse lent lente lenteur rapide rapidite rame accelerer performance chargement",
  "prix cout coute couter tarif budget devis",
  "refonte refaire moderniser renover vieux vieilli redesign",
  "backlink netlinking lien",
  "avis temoignage etoile commentaire",
  "fiche gmb maps etablissement",
  "visible visibilite visibility apparaitre apparait indexer indexee indexation classer position rank ranking cite cites citer citation recommande cited quoted recommended",
  "client chantier prospect",
  "donner ajouter inviter deleguer partager",
  "bloquer interdire autoriser",
  "hebergement hebergeur ovh",
  "traduire traduction translate translated translating translation",
  "agency agence consultant freelance choose choisir hire",
].map((l) => l.split(" "));

export function lireGuides(llms: string, locale: Locale): Guide[] {
  const lignes = llms.split("\n");
  const debut = lignes.findIndex((l) => l.startsWith(SECTION_GUIDES[locale]));
  if (debut < 0) return [];
  const guides: Guide[] = [];
  let rubrique = "";
  for (const l of lignes.slice(debut + 1)) {
    if (l.startsWith("## ")) break;
    rubrique = l.match(/^### \[(.+?)\]/)?.[1] ?? rubrique;
    const m = l.match(/^- \[(.+?)\]\((https?:[^)\s]+)\):? ?(.*)$/);
    if (m) guides.push({ titre: m[1], url: m[2], resume: m[3], rubrique });
  }
  return guides;
}

/** Pluriel ramené au singulier : « robots » et « robot » se répondent. */
const racine = (m: string) => (m.length > 4 ? m.replace(/[sx]$/, "") : m);

function mots(texte: string): string[] {
  return texte
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((m) => MOTS_COURTS.has(m) || (m.length > 2 && !MOTS_VIDES.has(m)))
    .map(racine);
}

/** Même famille : « optimiser » et « optimisation ». Six lettres communes au moins, sinon « compte » vaudrait « comptabilité ». */
function memeFamille(a: string, b: string): boolean {
  if (a === b) return true;
  const court = Math.min(a.length, b.length);
  let n = 0;
  while (n < court && a[n] === b[n]) n++;
  return n >= Math.max(6, court - 2);
}

/**
 * Classe les guides : un mot du titre vaut trois fois un mot du résumé ou de la rubrique, et un mot rare
 * pèse plus qu'un mot répandu (« Google »). Un guide loin derrière le premier est écarté :
 * mieux vaut un seul bon lien que trois dont deux hors sujet.
 */
export function classerGuides(guides: Guide[], sujet: string): Guide[] {
  const champs = guides.map((g) => ({ g, champs: [[3, mots(g.titre)], [1, mots(g.resume)], [1, mots(g.rubrique)]] as [number, string[]][] }));
  const noter = (c: (typeof champs)[number], mot: string, proches: string[]) =>
    c.champs.reduce((n, [poids, liste]) => {
      if (liste.some((m) => memeFamille(m, mot) || (MOTS_COURTS.has(mot) && ASSISTANTS.has(m)))) return n + poids;
      return liste.some((m) => proches.includes(m)) ? n + poids / 2 : n;
    }, 0);
  const notes = champs.map(() => 0);
  const demandes = [...new Set(mots(sujet))].sort((a, b) => Number(MOTS_COMMUNS.has(a)) - Number(MOTS_COMMUNS.has(b)));
  const precise = demandes.some((m) => !MOTS_COMMUNS.has(m));
  for (const mot of demandes) {
    const proches = (PROCHES.find((l) => l.some((p) => racine(p) === mot)) ?? []).map(racine).filter((p) => p !== mot);
    const points = champs.map((c) => noter(c, mot, proches));
    const vus = points.filter((p) => p > 0).length;
    const commun = MOTS_COMMUNS.has(mot);
    const rarete = Math.log(1 + guides.length / (vus || 1)) / (commun ? 2 : 1);
    points.forEach((p, i) => {
      if (!commun || !precise || notes[i] > 0) notes[i] += p * rarete;
    });
  }
  const seuil = Math.max(...notes, 0) * 0.4;
  return champs
    .map((c, i) => ({ g: c.g, note: notes[i] }))
    .filter((x) => x.note > 0 && x.note >= seuil)
    .sort((a, b) => b.note - a.note)
    .map((x) => x.g);
}

export async function chercherGuide(acces: AccesSite, locale: Locale, demande: unknown): Promise<Reponse> {
  const t = TEXTES[locale];
  const sujet = lireTexte(demande, 200);
  if (!sujet) return { texte: t.sujetVide, erreur: true };
  try {
    const trouves = classerGuides(lireGuides(await acces.lire("/llms.txt"), locale), sujet).slice(0, 3);
    if (!trouves.length) return { texte: t.aucunGuide };
    return { texte: trouves.map((g) => `- ${g.titre}\n  ${g.url}\n  ${borner(g.resume, 220)}`).join("\n") };
  } catch (e) {
    if (acces.annule?.()) throw e;
    return { texte: t.indisponible, erreur: true };
  }
}

// ── Scan d'un site ──────────────────────────────────────────────────────────

export async function mesurerSite(acces: AccesSite, locale: Locale, demande: unknown): Promise<Reponse> {
  const t = TEXTES[locale];
  const url = lireTexte(demande, 200);
  if (!url) return { texte: t.adresseVide, erreur: true };
  try {
    const premier = await acces.scanner({ phase: "origin", url });
    if (!premier.origin) return { texte: t.injoignable, erreur: true };
    const mesures = [...(premier.checks ?? [])];
    for (const phase of PHASES) mesures.push(...((await acces.scanner({ phase, origin: premier.origin })).checks ?? []));
    return { texte: resumerScan(locale, premier.origin, mesures, { partiel: true }) };
  } catch (e) {
    if (acces.annule?.()) throw e;
    const cause = e instanceof Error ? e.message : "";
    return { texte: cause === "cible" ? t.cible : cause === "debit" ? t.debit : t.indisponible, erreur: true };
  }
}
