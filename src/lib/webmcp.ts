// WebMCP, API impérative : les outils que le site propose aux agents IA du navigateur. Module
// chargé à la demande par src/components/WebMcp.tsx, seulement si le navigateur connaît WebMCP.
//
// Quatre outils en français, trois en anglais (les pages anglaises ne publient pas de grille).
// Tous en lecture seule : aucun n'envoie de message, aucun ne change le site.
// - Les prix viennent du JSON-LD de /tarifs/, les guides de llms.txt, lus au moment de l'appel :
//   aucune copie ici, donc rien à mettre à jour quand la grille ou un article change.
// - Le scan laisse de côté la phase « autorite », la seule payante (base DataForSEO) : un agent
//   qui enchaîne les sites ne doit pas consommer le plafond quotidien des visiteurs.
// - Chrome n'applique pas inputSchema à l'exécution : chaque entrée est vérifiée ici.
// Budgets conseillés par Chrome : nom 30 caractères, description 500, paramètre 150, sortie 1 500.
// Contrôle : scripts/tester-webmcp.mjs.

import type { ModelContext, OutilWebMcp } from "@/types/webmcp";
import { gaEvent } from "@/lib/ga";
import type { Locale } from "@/lib/i18n";
import { resumerScan, type MesureScan } from "@/lib/webmcp-resume";

const SITE = "https://mkz-consulting.fr";
const SORTIE_MAX = 1500;
// La route de l'assistant refuse une question posée moins de 3 s après l'arrivée sur la page.
const DELAI_ASSISTANT_MS = 3200;
const PHASES = ["robots", "page", "notfound"] as const;

const TEXTES = {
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

function lireTexte(valeur: unknown, max: number): string {
  return typeof valeur === "string" ? valeur.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

async function lire(adresse: string, signal?: AbortSignal): Promise<string> {
  const r = await fetch(adresse, { signal });
  if (!r.ok) throw new Error("lecture " + r.status);
  return r.text();
}

// ── Tarifs ──────────────────────────────────────────────────────────────────

interface Offre {
  name?: string;
  price?: string | number;
  priceSpecification?: { price?: number; minPrice?: number; maxPrice?: number; unitText?: string };
}

export function lireOffres(jsonLd: string[]): Offre[] {
  for (const brut of jsonLd) {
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

async function voirTarifs(signal?: AbortSignal): Promise<string> {
  const t = TEXTES.fr;
  try {
    const page = new DOMParser().parseFromString(await lire("/tarifs/", signal), "text/html");
    const blocs = [...page.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent || "");
    const lignes = lireOffres(blocs)
      .map((o) => ({ nom: o.name, prix: prixLisible(o) }))
      .filter((o) => o.nom && o.prix)
      .map((o) => `- ${o.nom} : ${o.prix}`);
    if (!lignes.length) return t.tarifsErreur;
    return [t.tarifs, ...lignes, t.tarifsSuite].join("\n");
  } catch (e) {
    if (signal?.aborted) throw e;
    return t.tarifsErreur;
  }
}

// ── Guides ──────────────────────────────────────────────────────────────────

interface Guide {
  titre: string;
  url: string;
  resume: string;
}

const SECTION_GUIDES: Record<Locale, string> = { fr: "## Conseils", en: "## Insights" };
const MOTS_VIDES = new Set(
  "les des une pour par sur dans avec que qui est son ses mon mes the and for how what why with your from that comment pourquoi quel quelle".split(" ")
);

export function lireGuides(llms: string, locale: Locale): Guide[] {
  const lignes = llms.split("\n");
  const debut = lignes.findIndex((l) => l.startsWith(SECTION_GUIDES[locale]));
  if (debut < 0) return [];
  const guides: Guide[] = [];
  for (const l of lignes.slice(debut + 1)) {
    if (l.startsWith("## ")) break;
    const m = l.match(/^- \[(.+?)\]\((https?:[^)\s]+)\):? ?(.*)$/);
    if (m) guides.push({ titre: m[1], url: m[2], resume: m[3] });
  }
  return guides;
}

function mots(texte: string): string[] {
  return texte
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((m) => m.length > 2 && !MOTS_VIDES.has(m));
}

/** Un mot du titre vaut trois fois un mot du résumé ; pluriels ramenés à leur racine. */
export function classerGuides(guides: Guide[], sujet: string): Guide[] {
  const racine = (m: string) => (m.length > 4 ? m.replace(/[sx]$/, "") : m);
  const demandes = [...new Set(mots(sujet).map(racine))];
  return guides
    .map((g) => {
      const titre = new Set(mots(g.titre).map(racine));
      const resume = new Set(mots(g.resume).map(racine));
      return { g, note: demandes.reduce((n, d) => n + (titre.has(d) ? 3 : 0) + (resume.has(d) ? 1 : 0), 0) };
    })
    .filter((x) => x.note > 0)
    .sort((a, b) => b.note - a.note)
    .map((x) => x.g);
}

async function chercherGuide(locale: Locale, entree: Record<string, unknown>, signal?: AbortSignal): Promise<string> {
  const t = TEXTES[locale];
  const sujet = lireTexte(locale === "fr" ? entree.sujet : entree.topic, 200);
  if (!sujet) return t.sujetVide;
  try {
    const trouves = classerGuides(lireGuides(await lire("/llms.txt", signal), locale), sujet).slice(0, 3);
    if (!trouves.length) return t.aucunGuide;
    return trouves.map((g) => `- ${g.titre}\n  ${g.url}\n  ${borner(g.resume, 220)}`).join("\n");
  } catch (e) {
    if (signal?.aborted) throw e;
    return t.indisponible;
  }
}

// ── Scan d'un site ──────────────────────────────────────────────────────────

async function mesurerSite(locale: Locale, entree: Record<string, unknown>, signal?: AbortSignal): Promise<string> {
  const t = TEXTES[locale];
  const url = lireTexte(locale === "fr" ? entree.adresse : entree.address, 200);
  if (!url) return t.adresseVide;
  const appel = async (corps: Record<string, string>) => {
    const r = await fetch("/api/scan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(corps),
      signal,
    });
    if (r.status === 422) throw new Error("cible");
    if (r.status === 429) throw new Error("debit");
    if (!r.ok) throw new Error("indisponible");
    return r.json() as Promise<{ origin?: string; checks?: MesureScan[] }>;
  };
  try {
    const premier = await appel({ phase: "origin", url });
    if (!premier.origin) return t.injoignable;
    const mesures = [...(premier.checks ?? [])];
    for (const phase of PHASES) mesures.push(...((await appel({ phase, origin: premier.origin })).checks ?? []));
    return resumerScan(locale, premier.origin, mesures, { partiel: true });
  } catch (e) {
    if (signal?.aborted) throw e;
    const cause = e instanceof Error ? e.message : "";
    return cause === "cible" ? t.cible : cause === "debit" ? t.debit : t.indisponible;
  }
}

// ── Assistant ───────────────────────────────────────────────────────────────

async function demanderAssistant(locale: Locale, entree: Record<string, unknown>, signal?: AbortSignal): Promise<string> {
  const t = TEXTES[locale];
  const question = lireTexte(entree.question, 600);
  if (!question) return t.questionVide;
  try {
    const reste = DELAI_ASSISTANT_MS - performance.now();
    if (reste > 0) await new Promise((ok) => setTimeout(ok, reste));
    signal?.throwIfAborted();
    const r = await fetch(locale === "en" ? "/api/chat?langue=en" : "/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        messages: [{ role: "user", content: question }],
        page: window.location.pathname,
        duree: String(Math.round(performance.now())),
      }),
      signal,
    });
    if (r.status === 429) return t.debit;
    const j = (await r.json()) as {
      ok?: boolean;
      filtre?: string;
      reponse?: string;
      sources?: { titre: string; url: string }[];
    };
    if (!r.ok || !j.ok || !j.reponse) return t.indisponible;
    const sources = (j.sources ?? []).slice(0, 3).map((s) => `- ${s.titre} : ${SITE}${s.url.replace(/\/?$/, "/")}`);
    const pied = sources.length ? "\n" + [t.sources, ...sources].join("\n") : "";
    // Une réponse de repli (« filtre ») est un texte fixe du site, pas un texte de l'IA.
    const tete = j.filtre ? "" : t.ia + "\n";
    return tete + borner(j.reponse, SORTIE_MAX - tete.length - pied.length) + pied;
  } catch (e) {
    if (signal?.aborted) throw e;
    return t.indisponible;
  }
}

/** Écartés quand la page porte le formulaire du scan (voir src/components/WebMcp.tsx). */
export const OUTILS_SCAN = ["mesurer_site_seo", "check_site_seo"];

// ── Catalogue ───────────────────────────────────────────────────────────────

const texte = (description: string) => ({ type: "string", description });
const LECTURE = { readOnlyHint: true } as const;

export function outils(locale: Locale): OutilWebMcp[] {
  if (locale === "en") {
    return [
      {
        name: "search_guides",
        description: "Finds the MKZ guides on a topic: ranking in France, French keywords, hreflang, being cited by AI answers. Returns up to three titles with their address and a summary.",
        inputSchema: { type: "object", properties: { topic: texte("Topic or question, in a few words") }, required: ["topic"] },
        annotations: LECTURE,
        execute: (e, o) => chercherGuide("en", e, o?.signal),
      },
      {
        name: "check_site_seo",
        description: "Checks a public website live: HTTPS, robots.txt, AI crawlers, llms.txt, titles, structured data, security headers, real 404. Returns a score and the main defects, in about 20 seconds.",
        inputSchema: { type: "object", properties: { address: texte("Address of the public website, for example example.com") }, required: ["address"] },
        // Le résultat reprend des textes du site mesuré (titres, adresses), donc écrits par d'autres.
        annotations: { ...LECTURE, untrustedContentHint: true },
        execute: (e, o) => mesurerSite("en", e, o?.signal),
      },
      {
        name: "ask_assistant",
        description: "Asks the site's AI assistant a general question about MKZ, its services and its method. The answer is written from the published pages, with its sources.",
        inputSchema: { type: "object", properties: { question: texte("General question in one or two sentences, free of personal data") }, required: ["question"] },
        annotations: LECTURE,
        execute: (e, o) => demanderAssistant("en", e, o?.signal),
      },
    ];
  }
  return [
    {
      name: "voir_tarifs",
      description: "Donne la grille de prix publique de MKZ en euros HT : création de site internet, refonte, maintenance, audits SEO et IA, accompagnement mensuel.",
      inputSchema: { type: "object", properties: {} },
      annotations: LECTURE,
      execute: (_, o) => voirTarifs(o?.signal),
    },
    {
      name: "chercher_guide",
      description: "Trouve les guides et tutoriels de MKZ sur un sujet : apparaître sur Google, fiche Google, prix d'un site, backlinks, être cité par ChatGPT. Rend jusqu'à trois titres avec leur adresse et un résumé.",
      inputSchema: { type: "object", properties: { sujet: texte("Sujet ou question, en quelques mots") }, required: ["sujet"] },
      annotations: LECTURE,
      execute: (e, o) => chercherGuide("fr", e, o?.signal),
    },
    {
      name: "mesurer_site_seo",
      description: "Mesure en direct un site public : HTTPS, robots.txt, robots des IA, llms.txt, balises, données structurées, en-têtes de sécurité, vraie 404. Rend un score et les principaux défauts, en 20 secondes environ.",
      inputSchema: { type: "object", properties: { adresse: texte("Adresse du site public, par exemple exemple.fr") }, required: ["adresse"] },
      annotations: { ...LECTURE, untrustedContentHint: true },
      execute: (e, o) => mesurerSite("fr", e, o?.signal),
    },
    {
      name: "demander_assistant",
      description: "Pose une question générale sur MKZ, ses prestations et sa méthode à l'assistant IA du site. La réponse est rédigée à partir des pages publiées, avec ses sources.",
      inputSchema: { type: "object", properties: { question: texte("Question générale en une ou deux phrases, sans donnée personnelle") }, required: ["question"] },
      annotations: LECTURE,
      execute: (e, o) => demanderAssistant("fr", e, o?.signal),
    },
  ];
}

/**
 * Enregistre tous les outils, ou aucun : un échec annule le lot entier (consigne de Chrome).
 * L'appelant les retire en annulant le même contrôleur.
 */
export async function enregistrerOutils(
  contexte: ModelContext,
  locale: Locale,
  controleur: AbortController,
  { scanEnPage = false }: { scanEnPage?: boolean } = {}
) {
  if (controleur.signal.aborted) return;
  try {
    await Promise.all(
      outils(locale).filter((o) => !(scanEnPage && OUTILS_SCAN.includes(o.name))).map((o) =>
        contexte.registerTool(
          {
            ...o,
            execute: (entree, options) => {
              gaEvent("webmcp_outil", { outil: o.name });
              return o.execute(entree ?? {}, options);
            },
          },
          { signal: controleur.signal }
        )
      )
    );
  } catch (e) {
    if (controleur.signal.aborted) return;
    controleur.abort();
    console.warn("WebMCP : outils non enregistrés", e);
  }
}
