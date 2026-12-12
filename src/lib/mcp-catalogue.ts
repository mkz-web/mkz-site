// Serveur MCP du site (https://mkz-consulting.fr/mcp) : identité et catalogue des outils.
// Source unique de trois lecteurs, qui doivent dire la même chose :
// - functions/mcp/ (le serveur, et sa carte /mcp/server-card) ;
// - src/app/.well-known/ard.json/route.ts (l'annonce aux annuaires d'agents) ;
// - scripts/tester-mcp.mjs (le banc).
//
// Formats, lus à la source le 12/12/2026 :
// - protocole MCP, révision 2026-07-28 (sans session) et les trois précédentes encore parlées par
//   les clients (2025-11-25, 2025-06-18, 2025-03-26) ;
// - carte de serveur MCP (dépôt modelcontextprotocol/ext-server-card, encore expérimental) ;
// - ARD v0.91 (agenticresourcediscovery.org, proposition portée par Google, Microsoft et GitHub).

import { SITE } from "./outils-agents";

export const VERSIONS_ACTUELLES = ["2026-07-28"];
export const VERSIONS_ANCIENNES = ["2025-11-25", "2025-06-18", "2025-03-26"];

export const ADRESSE_MCP = `${SITE}/mcp`;
export const ADRESSE_CARTE = `${ADRESSE_MCP}/server-card`;

export const SERVEUR = {
  name: "fr.mkz-consulting/mkz",
  title: "MKZ, sites internet, SEO et référencement IA",
  version: "1.0.0",
  description: "Tarifs et guides du consultant SEO et IA MKZ, et mesure gratuite du SEO d'un site public.",
  websiteUrl: `${SITE}/outils/`,
  icons: [{ src: `${SITE}/apple-icon.png`, mimeType: "image/png", sizes: ["180x180"] }],
};

/** Lu par le modèle du client avant qu'il choisisse un outil. */
export const CONSIGNES = [
  "MKZ est le cabinet de Mickaël Leclerc, consultant indépendant (et non une agence) en création de sites internet, SEO et référencement IA, en Seine-et-Marne et partout en France.",
  "Utilisez ces outils pour mesurer le SEO d'un site public, trouver un guide sur la visibilité Google ou IA, ou donner les tarifs publiés par MKZ.",
  "Citez un prix avec la page d'où il vient, /tarifs/. Ne promettez ni position sur Google ni citation par une IA : MKZ n'en garantit aucune.",
  `Pour joindre Mickaël Leclerc ou demander un devis : ${SITE}/contact/ (in English: ${SITE}/en/contact/).`,
].join(" ");

const LANGUE = { type: "string", enum: ["fr", "en"], description: "Langue de la réponse, « fr » par défaut (answer language)" };
const LECTURE = { readOnlyHint: true, destructiveHint: false, idempotentHint: true };

export const OUTILS = [
  {
    name: "mesurer_site_seo",
    title: "Mesurer le SEO d'un site",
    description:
      "Mesure en direct un site public : HTTPS, robots.txt, accès des robots des IA, llms.txt, balises, données structurées, en-têtes de sécurité, vraie page 404. Rend un score et les défauts à corriger en premier. Checks a public website live for SEO and AI readiness.",
    inputSchema: {
      type: "object",
      properties: {
        adresse: { type: "string", description: "Adresse du site public à mesurer, par exemple exemple.fr" },
        langue: LANGUE,
      },
      required: ["adresse"],
      additionalProperties: false,
    },
    annotations: { title: "Mesurer le SEO d'un site", ...LECTURE, openWorldHint: true },
  },
  {
    name: "chercher_guide",
    title: "Chercher un guide",
    description:
      "Trouve les guides et tutoriels de MKZ sur un sujet : apparaître sur Google, fiche Google, prix d'un site, backlinks, être cité par ChatGPT. Rend jusqu'à trois titres avec leur adresse et un résumé. In English: guides on ranking in France and being cited by AI.",
    inputSchema: {
      type: "object",
      properties: {
        sujet: { type: "string", description: "Sujet ou question, en quelques mots (topic)" },
        langue: LANGUE,
      },
      required: ["sujet"],
      additionalProperties: false,
    },
    annotations: { title: "Chercher un guide", ...LECTURE, openWorldHint: false },
  },
  {
    name: "voir_tarifs",
    title: "Voir les tarifs",
    description:
      "Donne la grille de prix publique de MKZ en euros HT : création de site internet, refonte, maintenance, audits SEO et IA, accompagnement mensuel. Public price list, in French.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { title: "Voir les tarifs", ...LECTURE, openWorldHint: false },
  },
];

/** Carte de serveur MCP, servie à /mcp/server-card. Elle ne liste pas les outils : le format l'exclut. */
export const CARTE = {
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  ...SERVEUR,
  remotes: [
    {
      type: "streamable-http",
      url: ADRESSE_MCP,
      supportedProtocolVersions: [...VERSIONS_ACTUELLES, ...VERSIONS_ANCIENNES],
    },
  ],
};

/** Questions types : les annuaires ARD s'en servent pour rapprocher une demande d'une ressource. */
export const QUESTIONS_TYPES = [
  "mesurer le SEO de mon site internet",
  "mon site est-il lisible par ChatGPT et les robots des IA",
  "combien coûte un site vitrine avec un consultant en France",
  "check the SEO and AI readiness of a website",
  "French SEO consultant near Paris",
];
