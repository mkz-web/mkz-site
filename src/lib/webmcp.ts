// WebMCP, API impérative : les outils que le site propose aux agents IA du navigateur. Module
// chargé à la demande par src/components/WebMcp.tsx, seulement si le navigateur connaît WebMCP.
//
// Quatre outils en français, trois en anglais (les pages anglaises ne publient pas de grille).
// Tous en lecture seule : aucun n'envoie de message, aucun ne change le site.
// Ce que font les outils vit dans src/lib/outils-agents.ts, partagé avec le serveur MCP
// (functions/mcp/) ; seul l'assistant est propre au navigateur (il coûte un appel de modèle).
// Budgets conseillés par Chrome : nom 30 caractères, description 500, paramètre 150, sortie 1 500.
// Contrôle : scripts/tester-webmcp.mjs.

import type { ModelContext, OutilWebMcp } from "@/types/webmcp";
import { gaEvent } from "@/lib/ga";
import type { Locale } from "@/lib/i18n";
import { SITE, SORTIE_MAX, TEXTES, borner, chercherGuide, lireTexte, mesurerSite, voirTarifs, type AccesSite, type Reponse } from "@/lib/outils-agents";

// La route de l'assistant refuse une question posée moins de 3 s après l'arrivée sur la page.
const DELAI_ASSISTANT_MS = 3200;

const acces = (signal?: AbortSignal): AccesSite => ({
  async lire(chemin) {
    const r = await fetch(chemin, { signal });
    if (!r.ok) throw new Error("lecture " + r.status);
    return r.text();
  },
  async scanner(corps) {
    const r = await fetch("/api/scan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(corps),
      signal,
    });
    if (r.status === 422) throw new Error("cible");
    if (r.status === 429) throw new Error("debit");
    if (!r.ok) throw new Error("indisponible");
    return r.json();
  },
  annule: () => !!signal?.aborted,
});

const enTexte = async (reponse: Promise<Reponse>) => (await reponse).texte;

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
        execute: (e, o) => enTexte(chercherGuide(acces(o?.signal), "en", e.topic)),
      },
      {
        name: "check_site_seo",
        description: "Checks a public website live: HTTPS, robots.txt, AI crawlers, llms.txt, titles, structured data, security headers, real 404. Returns a score and the main defects, in about 20 seconds.",
        inputSchema: { type: "object", properties: { address: texte("Address of the public website, for example example.com") }, required: ["address"] },
        // Le résultat reprend des textes du site mesuré (titres, adresses), donc écrits par d'autres.
        annotations: { ...LECTURE, untrustedContentHint: true },
        execute: (e, o) => enTexte(mesurerSite(acces(o?.signal), "en", e.address)),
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
      execute: (_, o) => enTexte(voirTarifs(acces(o?.signal))),
    },
    {
      name: "chercher_guide",
      description: "Trouve les guides et tutoriels de MKZ sur un sujet : apparaître sur Google, fiche Google, prix d'un site, backlinks, être cité par ChatGPT. Rend jusqu'à trois titres avec leur adresse et un résumé.",
      inputSchema: { type: "object", properties: { sujet: texte("Sujet ou question, en quelques mots") }, required: ["sujet"] },
      annotations: LECTURE,
      execute: (e, o) => enTexte(chercherGuide(acces(o?.signal), "fr", e.sujet)),
    },
    {
      name: "mesurer_site_seo",
      description: "Mesure en direct un site public : HTTPS, robots.txt, robots des IA, llms.txt, balises, données structurées, en-têtes de sécurité, vraie 404. Rend un score et les principaux défauts, en 20 secondes environ.",
      inputSchema: { type: "object", properties: { adresse: texte("Adresse du site public, par exemple exemple.fr") }, required: ["adresse"] },
      annotations: { ...LECTURE, untrustedContentHint: true },
      execute: (e, o) => enTexte(mesurerSite(acces(o?.signal), "fr", e.adresse)),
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
