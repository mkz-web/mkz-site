#!/usr/bin/env node
// Banc du serveur MCP (/mcp), de sa carte (/mcp/server-card) et de son annonce (/.well-known/ard.json).
// Lancement : node scripts/tester-mcp.mjs [--racine <dossier>] (après le build : les prix et les guides viennent de out/)
// Runtime : Node >= 22.18 (types retirés à la lecture, module.registerHooks). Dépendances : aucune.
//
// Les vraies fonctions sont importées et appelées avec de vraies Request : seuls le réseau (site
// mesuré, simulé) et le binding ASSETS (lu dans out/) sont remplacés. Aucun appel facturé.
// --racine vise une copie du dépôt : c'est ainsi que scripts/saboter-mcp.mjs éprouve ce banc.
import fs from "node:fs";
import path from "node:path";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const i = process.argv.indexOf("--racine");
const RACINE = i > -1 ? path.resolve(process.argv[i + 1]) : path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(RACINE, "out");

// esbuild (Cloudflare) devine l'extension .ts des imports relatifs, Node non.
registerHooks({
  resolve(nom, contexte, suite) {
    try {
      return suite(nom, contexte);
    } catch (e) {
      if (!nom.startsWith(".")) throw e;
      return suite(nom + ".ts", contexte);
    }
  },
});
const charger = (f) => import(pathToFileURL(path.join(RACINE, f)).href);
const { onRequest } = await charger("functions/mcp/index.js");
const { onRequest: carte } = await charger("functions/mcp/server-card.js");
const catalogue = await charger("src/lib/mcp-catalogue.ts");
const outils = await charger("src/lib/outils-agents.ts");

let cas = 0, echecs = 0;
const verifier = (nom, ok, detail) => {
  cas++;
  if (!ok) echecs++;
  console.log((ok ? "OK   " : "KO   ") + nom + (!ok && detail !== undefined ? " : " + (typeof detail === "string" ? detail : JSON.stringify(detail)).slice(0, 500) : ""));
};

// ── Site mesuré, simulé ─────────────────────────────────────────────────────
const demandes = [];
let reseau = "ok";
const PAGE = '<!doctype html><html lang="fr"><head><title>Plombier à Meaux, dépannage et chauffage</title><meta name="viewport" content="width=device-width"></head><body><h1>Plombier à Meaux</h1><p>Texte.</p></body></html>';
globalThis.fetch = async (adresse) => {
  const u = new URL(String(adresse));
  demandes.push(u.href);
  if (reseau === "coupe") throw new TypeError("réseau coupé");
  if (u.protocol === "http:" || u.hostname.startsWith("www.")) return new Response(null, { status: 301, headers: { location: "https://exemple.fr/" } });
  if (u.pathname === "/") return new Response(PAGE, { headers: { "content-type": "text/html; charset=utf-8" } });
  return new Response("absent", { status: 404, headers: { "content-type": "text/html" } });
};
const env = {
  // Faux identifiants, posés exprès : en production les vrais sont présents. Si /mcp rebranchait la
  // base facturée, l'appel partirait et se verrait dans les requêtes relevées.
  DATAFORSEO_LOGIN: "banc",
  DATAFORSEO_PASSWORD: "banc",
  ASSETS: {
    async fetch(adresse) {
      const p = new URL(adresse).pathname;
      const f = path.join(OUT, p.endsWith("/") ? p + "index.html" : p);
      return fs.existsSync(f) ? new Response(fs.readFileSync(f)) : new Response("absent", { status: 404 });
    },
  },
};
console.log = ((brut) => (...a) => { if (!String(a[0]).startsWith('{"event":"mcp"')) brut(...a); else journal.push(String(a[0])); })(console.log);
const journal = [];

// ── Client ──────────────────────────────────────────────────────────────────
const VERSION = catalogue.VERSIONS_ACTUELLES[0];
const K = "io.modelcontextprotocol/";
const META = { [K + "protocolVersion"]: VERSION, [K + "clientInfo"]: { name: "banc", version: "1" }, [K + "clientCapabilities"]: {} };
async function envoyer(corps, { methode = "POST", entetes = {} } = {}) {
  const r = await onRequest({
    env,
    request: new Request("https://mkz-consulting.fr/mcp", {
      method: methode,
      headers: { ...(methode === "POST" ? { "Content-Type": "application/json", Accept: "application/json, text/event-stream" } : {}), ...entetes },
      body: methode === "POST" ? (typeof corps === "string" ? corps : JSON.stringify(corps)) : undefined,
    }),
  });
  const texte = await r.text();
  let json = null;
  try { json = JSON.parse(texte); } catch {}
  return { statut: r.status, entetes: r.headers, texte, json };
}
const actuelle = (method, params = {}, entetes = {}) =>
  envoyer(
    { jsonrpc: "2.0", id: 1, method, params: { ...params, _meta: META } },
    { entetes: { "MCP-Protocol-Version": VERSION, "Mcp-Method": method, ...(params.name ? { "Mcp-Name": params.name } : {}), ...entetes } }
  );
const ancienne = (method, params, version = "2025-11-25") => envoyer({ jsonrpc: "2.0", id: "a", method, params }, { entetes: version ? { "MCP-Protocol-Version": version } : {} });
const outil = async (name, args) => (await actuelle("tools/call", { name, arguments: args })).json?.result;
const texteDe = (r) => r?.content?.[0]?.text ?? "";

// ── Clients actuels (2026-07-28) ────────────────────────────────────────────
{
  const r = await actuelle("server/discover");
  const x = r.json?.result;
  verifier("actuel, server/discover : versions, outils, identité, cache", r.statut === 200 && x?.resultType === "complete" && x.supportedVersions.includes(VERSION) && x.supportedVersions.includes("2025-11-25") && !!x.capabilities.tools && x._meta[K + "serverInfo"].name === catalogue.SERVEUR.name && x.ttlMs > 0 && x.cacheScope === "public", r.json);
  const l = await actuelle("tools/list");
  const noms = l.json?.result?.tools?.map((o) => o.name);
  verifier("actuel, tools/list : les trois outils, avec durée de cache", l.statut === 200 && JSON.stringify(noms) === JSON.stringify(["mesurer_site_seo", "chercher_guide", "voir_tarifs"]) && l.json.result.ttlMs > 0, l.json);
  verifier("identifiant rendu tel quel", l.json?.id === 1 && (await ancienne("tools/list")).json?.id === "a");

  const sansEntete = await envoyer({ jsonrpc: "2.0", id: 1, method: "tools/list", params: { _meta: META } });
  verifier("actuel, en-tête de version absent : refusé (-32020)", sansEntete.statut === 400 && sansEntete.json?.error?.code === -32020, sansEntete.json);
  const ecart = await actuelle("tools/list", {}, { "MCP-Protocol-Version": "2025-11-25" });
  verifier("actuel, version différente entre en-tête et corps : refusé (-32020)", ecart.statut === 400 && ecart.json?.error?.code === -32020, ecart.json);
  const methode = await actuelle("tools/list", {}, { "Mcp-Method": "tools/call" });
  verifier("actuel, Mcp-Method faux : refusé (-32020)", methode.statut === 400 && methode.json?.error?.code === -32020, methode.json);
  const nom = await actuelle("tools/call", { name: "voir_tarifs", arguments: {} }, { "Mcp-Name": "chercher_guide" });
  verifier("actuel, Mcp-Name faux : refusé (-32020)", nom.statut === 400 && nom.json?.error?.code === -32020, nom.json);
  const nom64 = await actuelle("tools/call", { name: "voir_tarifs", arguments: {} }, { "Mcp-Name": "=?base64?" + btoa("voir_tarifs") + "?=" });
  verifier("actuel, Mcp-Name en base64 : accepté", nom64.statut === 200 && nom64.json?.result?.isError === false, nom64.json);
  const inconnue = await envoyer({ jsonrpc: "2.0", id: 1, method: "tools/list", params: { _meta: { ...META, [K + "protocolVersion"]: "1900-01-01" } } }, { entetes: { "MCP-Protocol-Version": "1900-01-01", "Mcp-Method": "tools/list" } });
  verifier("version inconnue : refusée avec la liste des versions (-32022)", inconnue.statut === 400 && inconnue.json?.error?.code === -32022 && inconnue.json.error.data.supported.includes(VERSION) && inconnue.json.error.data.requested === "1900-01-01", inconnue.json);
  const sansCapacites = await envoyer({ jsonrpc: "2.0", id: 1, method: "tools/list", params: { _meta: { [K + "protocolVersion"]: VERSION } } }, { entetes: { "MCP-Protocol-Version": VERSION, "Mcp-Method": "tools/list" } });
  verifier("actuel, capacités du client absentes : refusé (-32602)", sansCapacites.statut === 400 && sansCapacites.json?.error?.code === -32602, sansCapacites.json);
  const absente = await actuelle("resources/list");
  verifier("actuel, méthode non servie : 404 (-32601)", absente.statut === 404 && absente.json?.error?.code === -32601, absente.json);
  const outilAbsent = await actuelle("tools/call", { name: "constructor", arguments: {} });
  verifier("outil inconnu : erreur de protocole (-32602)", outilAbsent.json?.error?.code === -32602, outilAbsent.json);
}

// ── Anciens clients (poignée de main) ───────────────────────────────────────
for (const v of catalogue.VERSIONS_ANCIENNES) {
  const r = await envoyer({ jsonrpc: "2.0", id: 0, method: "initialize", params: { protocolVersion: v, capabilities: {}, clientInfo: { name: "banc", version: "1" } } });
  verifier(`ancien ${v}, initialize : même version rendue, consignes données, aucune session`, r.statut === 200 && r.json?.id === 0 && r.json.result.protocolVersion === v && r.json.result.serverInfo.name === catalogue.SERVEUR.name && /consultant/.test(r.json.result.instructions) && !r.entetes.get("mcp-session-id") && !("resultType" in r.json.result), r.json);
}
{
  const r = await envoyer({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "x", version: "1" } } });
  verifier("ancien, version trop vieille : la plus récente des anciennes est proposée", r.json?.result?.protocolVersion === "2025-11-25", r.json);
  const n = await envoyer({ jsonrpc: "2.0", method: "notifications/initialized" });
  verifier("ancien, notification : 202 sans corps", n.statut === 202 && n.texte === "");
  verifier("ancien, ping", (await ancienne("ping")).json?.result !== undefined);
  verifier("ancien, tools/list sans en-tête de version", (await ancienne("tools/list", undefined, null)).json?.result?.tools?.length === 3);
  const t = await ancienne("tools/call", { name: "voir_tarifs" });
  verifier("ancien, tools/call sans arguments", /Tarifs publics/.test(texteDe(t.json?.result)), t.json);
}

// ── Transport ───────────────────────────────────────────────────────────────
{
  const g = await envoyer(null, { methode: "GET" });
  verifier("GET : 405, avec l'adresse à ajouter", g.statut === 405 && g.texte.includes(catalogue.ADRESSE_MCP) && /POST/.test(g.entetes.get("allow")), g.texte);
  verifier("DELETE : 405", (await envoyer(null, { methode: "DELETE" })).statut === 405);
  const o = await envoyer(null, { methode: "OPTIONS", entetes: { Origin: "https://client.example" } });
  verifier("OPTIONS : en-têtes du protocole permis à un client web", o.statut === 204 && /mcp-protocol-version/i.test(o.entetes.get("access-control-allow-headers")) && o.entetes.get("access-control-allow-origin") === "*");
  for (const origine of ["http://mechant.example", "null", "file://x"]) verifier(`Origin ${origine} : 403`, (await envoyer({ jsonrpc: "2.0", id: 1, method: "ping" }, { entetes: { Origin: origine } })).statut === 403);
  for (const origine of ["https://claude.ai", "http://localhost:6274"]) verifier(`Origin ${origine} : accepté`, (await envoyer({ jsonrpc: "2.0", id: 1, method: "ping" }, { entetes: { Origin: origine } })).statut === 200);
  verifier("JSON illisible : 400 (-32700)", (await envoyer("{")).json?.error?.code === -32700);
  verifier("lot de demandes : 400 (-32600)", (await envoyer([{ jsonrpc: "2.0", id: 1, method: "ping" }])).json?.error?.code === -32600);
  verifier("corps trop long : 413", (await envoyer("x".repeat(20000))).statut === 413);
}

// ── Outils ──────────────────────────────────────────────────────────────────
{
  const html = fs.readFileSync(path.join(OUT, "tarifs", "index.html"), "utf8");
  const offres = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).find((j) => j.hasOfferCatalog).hasOfferCatalog.itemListElement;
  const tarifs = await outil("voir_tarifs", {});
  const lignes = texteDe(tarifs).split("\n").filter((l) => l.startsWith("- "));
  const manque = offres.filter((o) => {
    const l = lignes.find((x) => x.startsWith(`- ${o.name} : `));
    const prix = [o.price, o.priceSpecification?.price, o.priceSpecification?.minPrice, o.priceSpecification?.maxPrice].filter((v) => v !== undefined);
    return !l || !prix.every((p) => (Number(p) === 0 ? l.endsWith("gratuit") : l.replace(/\s/g, "").includes(String(p) + "€")));
  });
  verifier(`voir_tarifs : les ${offres.length} offres publiées, prix exacts`, offres.length > 5 && lignes.length === offres.length && !manque.length && tarifs.isError === false, texteDe(tarifs));

  // Questions telles qu'un client les pose. Un nouveau guide peut prendre légitimement la tête : changer alors l'attendu.
  for (const [sujet, attendu, langue] of [
    ["fiche google", "fiche-google"],
    ["être cité par ChatGPT", "etre-cite-par-chatgpt"],
    ["IA", "/referencement-ia/"],
    ["référencement IA", "/referencement-ia/"],
    ["comment être visible dans les réponses des IA", "etre-cite-par-chatgpt"],
    ["mon site est lent", "optimiser-vitesse-wordpress"],
    ["refaire mon site", "refonte-site-internet"],
    ["mon site n'apparaît pas sur Google", "pourquoi-mon-site-n-apparait-pas"],
    ["donner un accès OVH", "ajouter-prestataire-ovh"],
    ["netlinking", "/backlink/"],
    ["choose a French SEO agency", "how-to-choose-a-french-seo-agency", "en"],
    ["AI", "/ai-search/", "en"],
  ]) {
    const t = texteDe(await outil("chercher_guide", { sujet, langue }));
    verifier(`chercher_guide « ${sujet} » : bon guide en tête`, t.split("\n")[1]?.includes(attendu) && (langue !== "en" || !t.includes("/conseils/")), t);
  }
  const avis = texteDe(await outil("chercher_guide", { sujet: "supprimer un avis Google" }));
  verifier("chercher_guide : pas de guide hors sujet pour compléter la liste", avis.includes("/avis-google/") && (avis.match(/https:/g) ?? []).length === 1, avis);
  for (const sujet of ["recette de cassoulet", "mon site clignote"]) {
    const t = texteDe(await outil("chercher_guide", { sujet }));
    verifier(`chercher_guide « ${sujet} » : aucun guide, renvoi au sommaire`, t.startsWith("Aucun guide") && t.includes("/conseils/"), t);
  }
  const vide = await outil("chercher_guide", {});
  verifier("chercher_guide sans sujet : erreur d'outil qui dit quoi donner", vide.isError === true && /Sujet manquant/.test(texteDe(vide)), vide);
  const param = await outil("chercher_guide", { sujet: "seo", prix: 3 });
  verifier("paramètre inconnu : erreur d'outil qui cite les bons", param.isError === true && /sujet, langue/.test(texteDe(param)), param);
  const langue = await outil("chercher_guide", { sujet: "seo", langue: "de" });
  verifier("langue non servie : erreur d'outil", langue.isError === true && /Langue refusée/.test(texteDe(langue)), langue);

  demandes.length = 0;
  const scan = await outil("mesurer_site_seo", { adresse: "exemple.fr" });
  verifier("mesurer_site_seo : points et défauts rendus", scan.isError === false && /\d+ points sur \d+/.test(texteDe(scan)) && /À corriger en premier/.test(texteDe(scan)) && texteDe(scan).length <= 1500, scan);
  verifier("mesurer_site_seo : aucun appel payant, rien hors du site mesuré", demandes.length > 4 && demandes.every((u) => /^https?:\/\/(www\.)?exemple\.fr\//.test(u)), demandes);
  verifier(`mesurer_site_seo : ${demandes.length} requêtes, sous la limite de 50 par appel`, demandes.length < 50, demandes.length);
  const phases = [];
  await outils.mesurerSite({ lire: async () => "", scanner: async ({ phase }) => { phases.push(phase); return { origin: "https://exemple.fr", checks: [] }; } }, "fr", "exemple.fr");
  verifier("mesurer_site_seo : seules les quatre phases gratuites sont demandées", JSON.stringify(phases) === JSON.stringify(["origin", "robots", "page", "notfound"]), phases);
  const en = texteDe(await outil("mesurer_site_seo", { adresse: "exemple.fr", langue: "en" }));
  verifier("mesurer_site_seo en anglais", /points out of/.test(en) && en.includes("/en/seo-audit/"), en);

  demandes.length = 0;
  for (const adresse of ["localhost", "127.0.0.1", "169.254.169.254", "http://[::1]/", "imprimante.local", "exemple.fr:8080", "ftp://exemple.fr", "pas une adresse"]) {
    const r = await outil("mesurer_site_seo", { adresse });
    verifier(`mesurer_site_seo refuse « ${adresse} » sans rien appeler`, r.isError === true && /Adresse refusée/.test(texteDe(r)) && demandes.length === 0, [texteDe(r), demandes]);
    demandes.length = 0;
  }
  await outil("mesurer_site_seo", { adresse: "mkz-consulting.fr" });
  verifier("mesurer_site_seo sur notre propre site : pas d'adresse http, non mesurable d'ici", demandes.length > 0 && !demandes.some((u) => u.startsWith("http:")), demandes);
  reseau = "coupe";
  const ko = await outil("mesurer_site_seo", { adresse: "exemple.fr" });
  verifier("mesurer_site_seo, site injoignable : erreur d'outil", ko.isError === true && /ne répond pas/.test(texteDe(ko)), ko);
  reseau = "ok";
  verifier("journal : nom de l'outil et durée, jamais la demande", journal.length > 5 && !journal.some((l) => /exemple|fiche|chatgpt/i.test(l)), journal.find((l) => /exemple|fiche|chatgpt/i.test(l)));
}

// ── Carte de serveur ────────────────────────────────────────────────────────
{
  const lire = (entetes = {}, method = "GET") => carte({ request: new Request(catalogue.ADRESSE_CARTE, { method, headers: entetes }) });
  const r = await lire();
  const c = await r.json();
  verifier("carte : type de contenu, accès web, ETag", r.status === 200 && r.headers.get("content-type") === "application/mcp-server-card+json" && r.headers.get("access-control-allow-origin") === "*" && !!r.headers.get("etag"));
  verifier("carte : contraintes du format", /^[a-zA-Z0-9.-]+\/[a-zA-Z0-9._-]+$/.test(c.name) && c.description.length <= 100 && c.title.length <= 100 && c.$schema === "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json" && c.remotes[0].type === "streamable-http", c);
  const d = (await actuelle("server/discover")).json.result;
  verifier("carte : même identité et mêmes versions que le serveur", c.name === d._meta[K + "serverInfo"].name && c.version === d._meta[K + "serverInfo"].version && JSON.stringify(c.remotes[0].supportedProtocolVersions) === JSON.stringify(d.supportedVersions) && c.remotes[0].url === catalogue.ADRESSE_MCP, c);
  verifier("carte : 304 sur ETag connu, affaibli compris", (await lire({ "If-None-Match": r.headers.get("etag") })).status === 304 && (await lire({ "If-None-Match": "W/" + r.headers.get("etag") })).status === 304 && (await lire({ "If-None-Match": '"autre"' })).status === 200);
  verifier("carte : POST refusé", (await lire({}, "POST")).status === 405);
}

// ── Annonce ARD ─────────────────────────────────────────────────────────────
{
  const m = JSON.parse(fs.readFileSync(path.join(OUT, ".well-known", "ard.json"), "utf8"));
  const e = m.entries[0];
  verifier("ard.json : une entrée, rattachée au domaine, vers la carte", m.entries.length === 1 && e.identifier.startsWith("urn:air:mkz-consulting.fr:") && e.type === "application/mcp-server-card+json" && e.url === catalogue.ADRESSE_CARTE && !("data" in e), e);
  verifier("ard.json : mêmes outils que le serveur", JSON.stringify(e.capabilities) === JSON.stringify((await actuelle("tools/list")).json.result.tools.map((o) => o.name)), e.capabilities);
  verifier("ard.json : 2 à 5 questions types", e.representativeQueries.length >= 2 && e.representativeQueries.length <= 5);
}

console.log(`\n${cas - echecs} cas sur ${cas}`);
process.exit(echecs ? 1 : 0);
