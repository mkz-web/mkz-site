// Pages Function : /mcp, le serveur MCP public du site.
// Runtime minimal : Cloudflare Workers (ou Node 22 dans le banc). Fichier du site, pas un script
// livré à un client. Dépendances : aucune.
//
// Trois outils en lecture seule, les mêmes que dans le navigateur (src/lib/outils-agents.ts) :
// les pages se lisent dans les fichiers publiés (binding ASSETS), le scan appelle le moteur de
// /api/scan sans passer par le réseau. Rien de payant n'est joignable d'ici : ni la phase
// « autorite », ni l'audit GEO, ni l'assistant. Aucune donnée gardée ; le journal ne porte que le
// nom de l'outil et sa durée, jamais ce qui a été demandé.
// Débit : règle de zone Cloudflare, commune avec /api/scan et /api/chat.
// Contrôle : scripts/tester-mcp.mjs.

import { normalizeTarget, runPhase } from "../api/_engine.mjs";
import { servirMcp } from "./_protocole.mjs";
import { ADRESSE_MCP, CONSIGNES, OUTILS, SERVEUR, VERSIONS_ACTUELLES, VERSIONS_ANCIENNES } from "../../src/lib/mcp-catalogue";
import { chercherGuide, mesurerSite, voirTarifs } from "../../src/lib/outils-agents";

function accesServeur(context) {
  const { request, env } = context;
  return {
    async lire(chemin) {
      const r = await env.ASSETS.fetch(new URL(chemin, request.url));
      if (!r.ok) throw new Error("lecture " + r.status);
      return r.text();
    },
    async scanner({ phase, url, origin }) {
      if (phase === "origin") {
        // Auto-scan : même garde que functions/api/scan.js, les adresses http de notre propre zone
        // ne sont pas mesurables depuis le Worker.
        const cible = normalizeTarget(url);
        const nous = new URL(SERVEUR.websiteUrl).hostname;
        const r = await runPhase("origin", { url, self: !cible.error && cible.host.replace(/^www\./, "") === nous });
        if (r.error) throw new Error("cible");
        return r;
      }
      const r = await runPhase(phase, { origin });
      if (r.error) throw new Error("indisponible");
      return r;
    },
  };
}

async function appeler(context, nom, entree) {
  const acces = accesServeur(context);
  if (entree.langue !== undefined && !["fr", "en"].includes(entree.langue))
    return { erreur: true, texte: "Langue refusée : « fr » ou « en »." };
  const langue = entree.langue || "fr";
  switch (nom) {
    case "voir_tarifs":
      return voirTarifs(acces);
    case "chercher_guide":
      return chercherGuide(acces, langue, entree.sujet);
    case "mesurer_site_seo":
      return mesurerSite(acces, langue, entree.adresse);
    default:
      return { erreur: true, texte: "Outil inconnu." };
  }
}

export function onRequest(context) {
  return servirMcp(context.request, {
    adresse: ADRESSE_MCP,
    serveur: SERVEUR,
    consignes: CONSIGNES,
    outils: OUTILS,
    actuelles: VERSIONS_ACTUELLES,
    anciennes: VERSIONS_ANCIENNES,
    appeler: async (nom, entree) => {
      const debut = Date.now();
      const r = await appeler(context, nom, entree);
      console.log(JSON.stringify({ event: "mcp", outil: nom, erreur: Boolean(r.erreur), ms: Date.now() - debut }));
      return r;
    },
  });
}
