// WebMCP, API impérative : les outils que le site propose aux agents IA du navigateur. Module
// chargé à la demande par src/components/WebMcp.tsx, seulement si le navigateur connaît WebMCP.
//
// Trois outils en français, deux en anglais (les pages anglaises ne publient pas de grille).
// Tous en lecture seule : aucun n'envoie de message, aucun ne change le site.
// Ce que font les outils vit dans src/lib/outils-agents.ts, partagé avec le serveur MCP
// (functions/mcp/). L'assistant, propre au navigateur, est un formulaire annoté : sa déclaration
// vit dans assistant/*.config.json (« outil ») et son code dans assistant/assistant-fenetre.js.
// Budgets conseillés par Chrome : nom 30 caractères, description 500, paramètre 150, sortie 1 500.
// Contrôle : scripts/tester-webmcp.mjs.

import type { ModelContext, OutilWebMcp } from "@/types/webmcp";
import { gaEvent } from "@/lib/ga";
import type { Locale } from "@/lib/i18n";
import { chercherGuide, mesurerSite, voirTarifs, type AccesSite, type Reponse } from "@/lib/outils-agents";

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
