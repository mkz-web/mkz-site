#!/usr/bin/env node
// Banc des outils WebMCP, dans un vrai Chrome, sur le site construit (out/) AVEC l'assistant (MKZ_ASSISTANT=1).
// Lancement : node scripts/tester-webmcp.mjs [--out <dossier>] [--verbeux]
// Runtime : Node >= 22 (WebSocket et fetch natifs) et Chrome >= 156 installé. Dépendances : aucune.
// Outil de développement, hors du workflow de mise en production (il lui faut Chrome).
//
// Rien ne sort du poste : le site est servi en local, /api/scan et /api/chat sont simulés, et toute
// requête vers un autre hôte est interceptée (aucun message Web3Forms envoyé, aucun appel facturé).
// Témoin : le même parcours sans WebMCP, où rien ne doit être chargé.
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const option = (n) => { const i = process.argv.indexOf("--" + n); return i > -1 ? process.argv[i + 1] : undefined; };
const OUT = path.resolve(option("out") || path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "out"));
const VERBEUX = process.argv.includes("--verbeux");
const BUDGET = { nom: 30, description: 500, parametre: 150, sortie: 1500 };
const attendre = (ms) => new Promise((ok) => setTimeout(ok, ms));

let echecs = 0, cas = 0;
const verifier = (nom, ok, detail) => {
  cas++;
  if (!ok) echecs++;
  console.log((ok ? "OK   " : "KO   ") + nom + (!ok && detail !== undefined ? " : " + String(detail).slice(0, 400) : ""));
};

// ── Site local et routes simulées ───────────────────────────────────────────
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".txt": "text/plain; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webp": "image/webp" };
const recu = { scan: [], chat: [] };
const simuler = { chat: "ok", scan: "ok" };
const LONG = "Phrase de remplissage du banc. ".repeat(120).trim();
const serveur = http.createServer((q, r) => {
  const url = new URL(q.url, "http://localhost");
  const json = (o, code = 200) => { r.writeHead(code, { "content-type": "application/json" }); r.end(JSON.stringify(o)); };
  if (url.pathname.startsWith("/api/")) {
    const morceaux = [];
    q.on("data", (d) => morceaux.push(d)).on("end", () => {
      const corps = JSON.parse(Buffer.concat(morceaux).toString("utf8") || "{}");
      if (url.pathname === "/api/scan") {
        recu.scan.push(corps);
        if (simuler.scan === "debit") return json({}, 429);
        if (corps.phase === "origin") {
          if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(corps.url)) return json({ error: "cible" }, 422);
          return json({ origin: "https://" + corps.url, checks: [{ id: "https-redirections", bloc: "technique", status: "ok", points: 10, max: 10, data: { origin: "https://" + corps.url, distinctOrigins: ["https://" + corps.url] } }] });
        }
        if (corps.phase === "robots") return json({ checks: [{ id: "robots-txt", bloc: "technique", status: "warn", points: 2, max: 5, data: { absent: true } }] });
        if (corps.phase === "citations") return json({ citation: { n: corps.n, type: corps.n === 3 ? "marque" : "recommandation", question: "Question " + corps.n, statut: "ok", cite: corps.n === 1, reponse: "Réponse simulée", sources: [] } });
        return json({ checks: [] });
      }
      // Comme la vraie route : une question posée trop tôt, ou sans durée, est refusée.
      recu.chat.push({ langue: url.searchParams.get("langue") || "fr", corps });
      if (!(Number(corps.duree) >= 3000)) return json({ ok: false }, 422);
      if (simuler.chat === "debit") return json({ ok: false, indisponible: true }, 429);
      return json({ ok: true, reponse: simuler.chat === "long" ? LONG : "Réponse simulée à : " + corps.messages.at(-1).content, sources: [{ titre: "Tarifs", url: "/tarifs" }], marquage: { genereParIa: true } });
    });
    return;
  }
  let f = path.join(OUT, decodeURIComponent(url.pathname));
  if (f.startsWith(OUT) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!f.startsWith(OUT) || !fs.existsSync(f)) { r.writeHead(404); return r.end("absent"); }
  r.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(r);
});
await new Promise((ok) => serveur.listen(0, "127.0.0.1", ok));
const BASE = "http://localhost:" + serveur.address().port;

// ── Chrome piloté par CDP ───────────────────────────────────────────────────
const CHROME = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find((p) => p && fs.existsSync(p));
if (!CHROME) throw new Error("Chrome introuvable : poser CHROME_PATH");

async function ouvrirChrome(drapeaux) {
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), "webmcp-"));
  const proc = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profil, "--no-first-run", "--window-size=1280,900", ...drapeaux, "about:blank"], { stdio: "ignore" });
  const fichier = path.join(profil, "DevToolsActivePort");
  for (let i = 0; i < 100 && !fs.existsSync(fichier); i++) await attendre(100);
  await attendre(200);
  const port = fs.readFileSync(fichier, "utf8").split("\n")[0];
  const cible = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((c) => c.type === "page");
  const ws = new WebSocket(cible.webSocketDebuggerUrl);
  await new Promise((ok, ko) => { ws.onopen = ok; ws.onerror = ko; });
  let id = 0;
  const attentes = new Map();
  const etat = { erreurs: [], externes: [], scripts: [] };
  const cdp = (method, params = {}) => new Promise((ok, ko) => { const n = ++id; attentes.set(n, { ok, ko }); ws.send(JSON.stringify({ id: n, method, params })); });
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) { const a = attentes.get(m.id); attentes.delete(m.id); return m.error ? a.ko(new Error(m.error.message)) : a.ok(m.result); }
    if (m.method === "Runtime.exceptionThrown") etat.erreurs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(m.params.type)) etat.erreurs.push(m.params.args.map((x) => x.value ?? x.description).join(" "));
    if (m.method === "Fetch.requestPaused") {
      const { requestId, request } = m.params;
      if (request.url.startsWith(BASE) || /^(data|blob|about):/.test(request.url)) { if (/\.js(\?|$)/.test(request.url)) etat.scripts.push(request.url); cdp("Fetch.continueRequest", { requestId }).catch(() => {}); return; }
      etat.externes.push({ url: request.url, corps: request.postData || "" });
      cdp("Fetch.fulfillRequest", { requestId, responseCode: 200, responseHeaders: [{ name: "access-control-allow-origin", value: "*" }, { name: "access-control-allow-headers", value: "*" }, { name: "content-type", value: "application/json" }], body: Buffer.from('{"success":true}').toString("base64") }).catch(() => {});
    }
  };
  for (const d of ["Page", "Runtime"]) await cdp(d + ".enable");
  await cdp("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  // Choix des cookies déjà fait (refus) : le bandeau ne recouvre rien.
  await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `document.cookie = "mkz-consent=" + encodeURIComponent(JSON.stringify({v:1,id:"00000000-0000-4000-8000-000000000000",date:"2026-12-12T00:00:00.000Z",audience:false})) + "; path=/"` });
  const evaluer = async (expression) => {
    const r = await cdp("Runtime.evaluate", { expression: `(async () => { ${expression} })()`, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  const aller = async (chemin) => {
    etat.scripts.length = 0;
    await cdp("Page.navigate", { url: BASE + chemin });
    for (let i = 0; i < 100; i++) { await attendre(100); try { if (await evaluer(`return location.pathname + location.search === ${JSON.stringify(chemin)} && document.readyState === "complete"`)) break; } catch {} }
    await attendre(700);
  };
  return { cdp, evaluer, aller, etat, fermer: async () => { ws.close(); proc.kill(); await attendre(500); try { fs.rmSync(profil, { recursive: true, force: true, maxRetries: 5 }); } catch {} } };
}

const OUTILS = `const c = document.modelContext; const liste = await c.getTools();`;
const lister = (n) => n.evaluer(`${OUTILS} return liste.map((t) => ({ nom: t.name, description: t.description, schema: typeof t.inputSchema === "string" ? JSON.parse(t.inputSchema) : t.inputSchema, annotations: t.annotations }))`);
const executer = (n, nom, entree = {}) => n.evaluer(`${OUTILS} const o = liste.find((t) => t.name === ${JSON.stringify(nom)}); if (!o) return "OUTIL ABSENT"; return await c.executeTool(o, ${JSON.stringify(entree)})`);

// ── Témoin : navigateur sans WebMCP ─────────────────────────────────────────
{
  const n = await ouvrirChrome(["--disable-features=WebMCP,WebMCPTesting"]);
  await n.aller("/");
  verifier("témoin sans WebMCP : API absente", (await n.evaluer(`return "modelContext" in document`)) === false);
  const charges = n.etat.scripts.filter((u) => fs.readFileSync(path.join(OUT, new URL(u).pathname), "utf8").includes("mesurer_site_seo"));
  verifier("témoin sans WebMCP : module des outils non chargé", n.etat.scripts.length > 0 && charges.length === 0, charges.join(" ") || "aucun script vu");
  verifier("témoin sans WebMCP : console vide", n.etat.erreurs.length === 0, n.etat.erreurs.join(" | "));
  await n.fermer();
}

// ── Avec WebMCP ─────────────────────────────────────────────────────────────
const n = await ouvrirChrome(["--enable-features=WebMCP,WebMCPTesting"]);
try {
  const FR = ["chercher_guide", "demander_assistant", "voir_tarifs"], EN = ["ask_assistant", "search_guides"];
  const ATTENDUS = {
    "/": [...FR, "preparer_audit_seo"],
    "/audit-seo/": [...FR, "preparer_audit_seo"],
    "/outils/": [...FR, "preparer_audit_seo"],
    "/audit-geo/": [...FR, "mesurer_site_seo", "preparer_audit_geo"],
    "/contact/": [...FR, "mesurer_site_seo", "preparer_message_contact"],
    "/tarifs/": [...FR, "mesurer_site_seo"],
    "/conseils/seo/backlink/": [...FR, "mesurer_site_seo"],
    "/empreinte-ia/": ["demander_assistant", "estimer_empreinte_ia"],
    "/en/": [...EN, "prepare_seo_audit"],
    "/en/seo-audit/": [...EN, "prepare_seo_audit"],
    "/en/tools/": [...EN, "prepare_seo_audit"],
    "/en/contact/": [...EN, "check_site_seo", "prepare_contact_message"],
  };
  const vus = new Map();
  for (const [page, attendus] of Object.entries(ATTENDUS)) {
    await n.aller(page);
    if (!(await n.evaluer(`return "modelContext" in document`))) throw new Error("WebMCP absent de ce Chrome : rien à mesurer");
    const liste = await lister(n);
    const noms = liste.map((o) => o.nom).sort();
    verifier(`${page} : outils attendus`, JSON.stringify(noms) === JSON.stringify([...attendus].sort()), noms.join(", "));
    liste.forEach((o) => vus.set(o.nom, o));
  }
  for (const o of vus.values()) {
    const params = Object.entries(o.schema?.properties ?? {});
    const trop = [
      o.nom.length > BUDGET.nom && "nom", (!o.description || o.description.length > BUDGET.description) && "description",
      ...params.map(([k, p]) => (k.length > BUDGET.nom || !p.description || p.description.length > BUDGET.parametre) && "paramètre " + k),
    ].filter(Boolean);
    verifier(`${o.nom} : nom, description et paramètres dans les budgets`, trop.length === 0, trop.join(", "));
    if (VERBEUX) console.log(JSON.stringify(o));
    // L'assistant est un formulaire annoté : l'API déclarative n'a pas de marque « lecture seule ».
    if (!/^prepar|assistant$/.test(o.nom)) verifier(`${o.nom} : déclaré en lecture seule`, o.annotations?.readOnlyHint === true, JSON.stringify(o.annotations));
  }
  for (const nom of ["mesurer_site_seo", "check_site_seo"]) verifier(`${nom} : contenu d'un tiers signalé`, vus.get(nom)?.annotations?.untrustedContentHint === true);

  // Tarifs : chaque offre du JSON-LD servi, avec son prix, et rien d'autre.
  await n.aller("/contact/");
  const html = fs.readFileSync(path.join(OUT, "tarifs", "index.html"), "utf8");
  const offres = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).find((j) => j.hasOfferCatalog).hasOfferCatalog.itemListElement;
  const tarifs = await executer(n, "voir_tarifs");
  const lignes = tarifs.split("\n").filter((l) => l.startsWith("- "));
  const manque = offres.filter((o) => {
    const l = lignes.find((x) => x.startsWith(`- ${o.name} : `));
    const prix = [o.price, o.priceSpecification?.price, o.priceSpecification?.minPrice, o.priceSpecification?.maxPrice].filter((v) => v !== undefined);
    return !l || !prix.every((p) => (Number(p) === 0 ? l.endsWith("gratuit") : l.replace(/\s/g, "").includes(String(p) + "€")));
  });
  verifier(`voir_tarifs : les ${offres.length} offres publiées, prix exacts`, offres.length > 5 && lignes.length === offres.length && manque.length === 0, manque.map((o) => o.name).join(", ") + tarifs);
  verifier("voir_tarifs : sortie dans le budget", tarifs.length <= BUDGET.sortie, tarifs.length);
  if (VERBEUX) console.log(tarifs);

  for (const [sujet, attendu] of [["fiche google", "fiche-google"], ["combien coûte un site", "combien-coute-un-site-internet"], ["être cité par ChatGPT", "chatgpt"], ["backlinks", "/backlink/"], ["IA", "/referencement-ia/"], ["mon site est lent", "optimiser-vitesse-wordpress"]]) {
    const r = await executer(n, "chercher_guide", { sujet });
    verifier(`chercher_guide « ${sujet} » : bon guide en tête`, r.split("\n")[1]?.includes(attendu) && r.length <= BUDGET.sortie, r);
    if (VERBEUX) console.log(r);
  }
  verifier("chercher_guide sans correspondance : renvoie au sommaire", (await executer(n, "chercher_guide", { sujet: "zzzz" })).includes("/conseils/"));
  verifier("chercher_guide sans sujet : dit quoi donner", /Sujet manquant/.test(await executer(n, "chercher_guide", {})));

  recu.scan.length = 0;
  const scan = await executer(n, "mesurer_site_seo", { adresse: "exemple.fr" });
  verifier("mesurer_site_seo : score et défaut rendus", /12 points sur 15/.test(scan) && /robots\.txt/.test(scan) && scan.length <= BUDGET.sortie, scan);
  verifier("mesurer_site_seo : la phase payante n'est jamais appelée", recu.scan.length === 4 && !recu.scan.some((s) => ["autorite", "citations"].includes(s.phase)), recu.scan.map((s) => s.phase).join(", "));
  verifier("mesurer_site_seo, adresse refusée : message utile", /Adresse refusée/.test(await executer(n, "mesurer_site_seo", { adresse: "pas une adresse" })));
  simuler.scan = "debit";
  verifier("mesurer_site_seo, débit dépassé : message utile", /Trop de demandes/.test(await executer(n, "mesurer_site_seo", { adresse: "exemple.fr" })));
  simuler.scan = "ok";

  // Simulateur : l'outil rend les chiffres que la page affiche pour la même requête.
  await n.aller("/empreinte-ia/");
  const affiche = await n.evaluer(`const v = (k) => [...document.querySelectorAll('[data-indicateur="' + k + '"] [data-champ]')].slice(0, 3).map((e) => e.textContent); return { requete: document.getElementById("requete").value, energyWh: v("energyWh"), co2eG: v("co2eG"), waterMl: v("waterMl") }`);
  const empreinte = await executer(n, "estimer_empreinte_ia", { requete: affiche.requete });
  const absents = ["energyWh", "co2eG", "waterMl"].filter((k) => !(affiche[k].length === 3 && empreinte.split("\n").some((l) => affiche[k].every((x) => l.includes(" " + x + " ")))));
  verifier("estimer_empreinte_ia : mêmes valeurs et mêmes fourchettes que la page", absents.length === 0, JSON.stringify(affiche) + empreinte);
  verifier("estimer_empreinte_ia sans requête : dit quoi donner", /Requête manquante/.test(await executer(n, "estimer_empreinte_ia", {})));
  verifier("estimer_empreinte_ia, modèle inconnu : cite les valeurs permises", /petit, moyen, grand, raisonnement/.test(await executer(n, "estimer_empreinte_ia", { requete: "Bonjour", modele: "constructor" })));
  if (VERBEUX) console.log(empreinte);

  await n.aller("/tarifs/");
  const reponse = await executer(n, "demander_assistant", { question: "Que faites-vous ?" });
  verifier("demander_assistant, posé dès l'arrivée : accepté, présenté comme une réponse d'IA, avec sa source", /rédigée par une IA/.test(reponse) && /Réponse simulée/.test(reponse) && reponse.includes(BASE + "/tarifs/"), reponse);
  const fenetre = () => n.evaluer(`const p = document.getElementById("assistant-panneau"); const c = document.getElementById("assistant-question"); await new Promise((ok) => setTimeout(ok, 100)); return { ouverte: !p.hidden, visiteur: [...p.querySelectorAll(".assistant-msg-visiteur")].map((m) => m.textContent.trim()), dernier: [...p.querySelectorAll(".assistant-msg")].pop().textContent, etiquetee: !!p.querySelector('[data-ai-generated="true"]'), champ: c.value, focus: document.activeElement === c }`);
  const vue = await fenetre();
  verifier("demander_assistant : la personne voit la question et la réponse, étiquetée comme écrite par une IA", vue.ouverte && vue.visiteur.join() === "Que faites-vous ?" && /Réponse simulée/.test(vue.dernier) && vue.etiquetee, JSON.stringify(vue));
  verifier("demander_assistant : champ vidé après la réponse, curseur non pris", vue.champ === "" && !vue.focus, JSON.stringify(vue));
  recu.chat.length = 0;
  const deux = await n.evaluer(`${OUTILS} const o = liste.find((t) => t.name === "demander_assistant"); const partie = new Promise((ok) => document.querySelector(".assistant-saisie").addEventListener("submit", ok, { once: true })); c.executeTool(o, { question: "Première" }).catch(() => {}); await partie; return await Promise.race([c.executeTool(o, { question: "Seconde" }), new Promise((ok) => setTimeout(ok, 9000, "SANS RÉPONSE"))])`);
  // Un formulaire n'a qu'un appel à la fois : Chrome abandonne le premier sans le dire, la page doit servir le second.
  verifier("demander_assistant, deux appels à la fois : posées l'une après l'autre, la dernière reçoit sa réponse", recu.chat.length === 2 && recu.chat[1].corps.messages.at(-1).content === "Seconde" && /Réponse simulée à : Seconde/.test(deux), recu.chat.length + deux);
  verifier("demander_assistant, question vide : dit quoi donner, rien envoyé", /Question manquante/.test(await executer(n, "demander_assistant", { question: "  " })) && recu.chat.length === 2);
  simuler.chat = "long";
  const longue = await executer(n, "demander_assistant", { question: "Détaillez" });
  verifier("demander_assistant, longue réponse : bornée, sources gardées", longue.length <= BUDGET.sortie && longue.includes("/tarifs/"), longue.length);
  simuler.chat = "debit";
  const plafond = await executer(n, "demander_assistant", { question: "Encore ?" });
  verifier("demander_assistant, plafond atteint : message utile, sans se dire écrit par une IA", /disponible/.test(plafond) && /07 69 09 39 09/.test(plafond) && !/rédigée par une IA/.test(plafond), plafond);
  simuler.chat = "ok";
  // Le même champ pour un visiteur, au clavier : envoi par Entrée, page inchangée, champ vidé, curseur gardé.
  await n.aller("/tarifs/");
  recu.chat.length = 0;
  await n.evaluer(`document.querySelector(".assistant-lanceur").click(); document.getElementById("assistant-question").focus(); return 1`);
  await n.cdp("Input.insertText", { text: "Question au clavier" });
  for (const type of ["keyDown", "keyUp"]) await n.cdp("Input.dispatchKeyEvent", { type, key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, text: type === "keyDown" ? "\r" : undefined });
  await attendre(4000);
  const clavier = await fenetre();
  verifier("visiteur au clavier : question posée une fois, réponse affichée, champ vidé et curseur gardé", recu.chat.length === 1 && clavier.visiteur.join() === "Question au clavier" && /Réponse simulée/.test(clavier.dernier) && clavier.champ === "" && clavier.focus && (await n.evaluer("return location.pathname + location.search")) === "/tarifs/", JSON.stringify(clavier));

  await n.aller("/en/contact/");
  recu.chat.length = 0;
  verifier("ask_assistant : index anglais", /written by an AI/.test(await executer(n, "ask_assistant", { question: "What do you do?" })) && recu.chat[0]?.langue === "en", JSON.stringify(recu.chat));
  const guideEn = await executer(n, "search_guides", { topic: "choose a French SEO agency" });
  verifier("search_guides : guide anglais en tête, aucun guide français", guideEn.includes("how-to-choose-a-french-seo-agency") && !guideEn.includes("/conseils/"), guideEn);

  // Navigation sans rechargement : le jeu d'outils suit la page, sans doublon ni reste.
  await n.aller("/");
  await n.evaluer(`window.__temoin = 1; [...document.querySelectorAll('a[href="/tarifs/"]')][0].click(); return 1`);
  for (let i = 0; i < 50 && (await n.evaluer(`return location.pathname`)) !== "/tarifs/"; i++) await attendre(100);
  await attendre(1200);
  const apres = (await lister(n)).map((o) => o.nom).sort();
  verifier("accueil vers /tarifs/ sans rechargement : outils à jour", (await n.evaluer(`return window.__temoin`)) === 1 && JSON.stringify(apres) === JSON.stringify([...ATTENDUS["/tarifs/"]].sort()), apres.join(", "));

  // Formulaires : l'agent remplit, rien ne part avant le clic du visiteur, le résultat revient à l'agent.
  const remplir = (nom, entree) => n.evaluer(`${OUTILS} const o = liste.find((t) => t.name === ${JSON.stringify(nom)}); window.__retour = undefined; c.executeTool(o, ${JSON.stringify(entree)}).then((x) => { window.__retour = { x }; }, (e) => { window.__retour = { e: String(e) }; }); await new Promise((ok) => setTimeout(ok, 900)); return Object.fromEntries(new FormData(document.querySelector('form[toolname="' + ${JSON.stringify(nom)} + '"]')))`);
  const cliquer = async (nom) => {
    const { x, y } = await n.evaluer(`const b = document.querySelector('form[toolname="${nom}"] button[type=submit]'); b.scrollIntoView({ block: "center", behavior: "instant" }); await new Promise((ok) => setTimeout(ok, 400)); const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }`);
    for (const type of ["mousePressed", "mouseReleased"]) await n.cdp("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 });
  };
  const retour = async () => { for (let i = 0; i < 80; i++) { const v = await n.evaluer(`return window.__retour ?? null`); if (v) return v; await attendre(100); } return null; };

  await n.aller("/contact/");
  n.etat.externes.length = 0;
  const saisie = { nom: "Essai Banc", email: "essai@exemple.fr", sujet: "Essai", message: "Message du banc" };
  const champs = await remplir("preparer_message_contact", saisie);
  verifier("contact : champs remplis par l'agent", JSON.stringify(champs) === JSON.stringify(saisie), JSON.stringify(champs));
  verifier("contact : rien envoyé avant le clic", n.etat.externes.length === 0 && (await n.evaluer(`return window.__retour ?? null`)) === null, JSON.stringify(n.etat.externes));
  await cliquer("preparer_message_contact");
  const r1 = await retour();
  const envois = n.etat.externes.filter((e) => e.url.includes("web3forms") && e.corps);
  verifier("contact : après le clic, un seul envoi avec la saisie", envois.length === 1 && envois[0].corps.includes("Message du banc"), JSON.stringify(n.etat.externes));
  verifier("contact : l'agent reçoit la confirmation affichée", !!r1?.x && (await n.evaluer(`return document.querySelector(".formulaire__retour").textContent`)) === r1.x, JSON.stringify(r1));

  verifier("contact : formulaire vidé après l'envoi", (await n.evaluer(`await new Promise((ok) => setTimeout(ok, 300)); return document.getElementById("message").value`)) === "");

  await n.aller("/audit-seo/");
  recu.scan.length = 0;
  await remplir("preparer_audit_seo", { site: "exemple.fr" });
  verifier("audit SEO : rien lancé avant le clic", recu.scan.length === 0);
  await cliquer("preparer_audit_seo");
  const r2 = await retour();
  verifier("audit SEO : après le clic, les cinq phases puis le résultat pour l'agent", recu.scan.length === 5 && /12 points sur 15/.test(r2?.x || ""), JSON.stringify(r2) + recu.scan.length);

  await n.aller("/audit-geo/");
  recu.scan.length = 0;
  await remplir("preparer_audit_geo", { site: "exemple.fr", nom: "Essai", metier: "plombier", zone: "Meaux" });
  verifier("audit GEO : rien lancé avant le clic", recu.scan.length === 0);
  await cliquer("preparer_audit_geo");
  const r3 = await retour();
  verifier("audit GEO : après le clic, trois questions puis le résultat pour l'agent", recu.scan.filter((s) => s.phase === "citations").length === 3 && (r3?.x || "").split("\n").length === 3, JSON.stringify(r3));

  verifier("console vide sur tout le parcours", n.etat.erreurs.length === 0, n.etat.erreurs.join(" | "));
} finally {
  await n.fermer();
  serveur.close();
}
console.log(`\n${cas - echecs} cas sur ${cas}`);
process.exit(echecs ? 1 : 0);
