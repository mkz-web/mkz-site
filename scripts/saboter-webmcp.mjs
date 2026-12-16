#!/usr/bin/env node
// Éprouve scripts/tester-webmcp.mjs : réintroduit un défaut à la fois dans une COPIE de out/ et exige
// que le banc le voie, sur le cas visé. Témoin d'abord : la copie intacte doit passer.
// Lancement : node scripts/saboter-webmcp.mjs [--seul <numéro>] (après le build, environ dix minutes)
// Runtime : Node >= 22 et Chrome, comme le banc. Dépendances : aucune.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ICI = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ICI, "..", "out");
const COPIE = fs.mkdtempSync(path.join(os.tmpdir(), "webmcp-sabotage-"));
fs.cpSync(OUT, COPIE, { recursive: true });

const chunks = fs.readdirSync(path.join(COPIE, "_next"), { recursive: true }).map(String).filter((f) => f.endsWith(".js")).map((f) => path.join(COPIE, "_next", f));
/** Remplace dans les scripts du build ; l'ancre doit exister, sinon le sabotage ne prouve rien. */
const js = (ancre, neuf) => () => {
  const touches = chunks.filter((f) => ancre.test(fs.readFileSync(f, "utf8")));
  if (!touches.length) throw new Error("ancre absente du build : " + ancre);
  touches.forEach((f) => fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace(ancre, neuf)));
  return touches;
};
const fenetre = (ancre, neuf) => html("assistant/fenetre.js", ancre, neuf);
const html = (page, ancre, neuf) => () => {
  const f = path.join(COPIE, page);
  const t = fs.readFileSync(f, "utf8");
  if (!ancre.test(t)) throw new Error("ancre absente de " + page);
  fs.writeFileSync(f, t.replace(ancre, typeof neuf === "function" ? neuf() : neuf));
  return [f];
};
const moduleOutils = () => "/" + path.relative(COPIE, chunks.find((f) => fs.readFileSync(f, "utf8").includes("Tarifs publics de MKZ"))).split(path.sep).join("/");

const SABOTAGES = [
  ["le scan d'agent appelle la phase payante", js(/"robots","page","notfound"\]/, '"robots","page","autorite"]'), "phase payante"],
  ["un outil n'est plus déclaré en lecture seule", js(/\{readOnlyHint:!0\}/, "{readOnlyHint:!1}"), "lecture seule"],
  ["le formulaire de contact part sans clic", html("contact/index.html", /toolname="preparer_message_contact"/, 'toolname="preparer_message_contact" toolautosubmit=""'), "rien envoyé avant le clic"],
  ["le formulaire est vidé avant la réponse à l'agent", js(/setTimeout\(\(\)=>(\w+)\.reset\(\),0\)/, "$1.reset()"), "confirmation affichée"],
  ["le résultat n'est pas rendu à l'agent", js(/\.agentInvoked/, ".agentInconnu"), "pour l'agent"],
  ["la grille de prix n'est plus lue", js(/\.hasOfferCatalog/, ".hasOfferCatalogue"), "offres publiées"],
  ["la sortie n'est plus bornée", js(/Tarifs publics de MKZ(?=[\s\S]*)/, "Tarifs publics de MKZ " + "x".repeat(1200)), "dans le budget"],
  ["le scan a deux portes sur la page du formulaire", js(/\["mesurer_site_seo","check_site_seo"\]/, '["aucun"]'), "outils attendus"],
  ["la question part avant le délai de la route", fenetre(/cfg\.delai - \(Date\.now\(\) - t0\)/, "0"), "posé dès l'arrivée"],
  ["la réponse de l'assistant n'est pas rendue à l'agent", fenetre(/pourAgent = texteAgent\(res\.j\);/, ""), "posé dès l'arrivée"],
  ["la fenêtre reste fermée quand l'agent pose une question", fenetre(/if \(panneau\.hidden\) ouvrir\(true\);/, ""), "la personne voit la question"],
  ["la question de l'agent reste dans le champ", fenetre(/if \(champ\.value === posee\)/, "if (false)"), "champ vidé après la réponse"],
  ["deux questions à la fois : la seconde est perdue", fenetre(/\(enCours \? derniere : Promise\.resolve\(\)\)/, "Promise.resolve()"), "deux appels à la fois"],
  ["la seconde question reçoit la réponse de la première", fenetre(/suivie === pourAgents \? texte : reponsePourAgent\(\)/, "texte"), "deux appels à la fois"],
  ["la réponse longue n'est plus bornée", fenetre(/if \(corps\.length > max\)/, "if (false)"), "longue réponse"],
  ["un refus se présente comme une réponse d'IA", fenetre(/pourAgent = echec\.textContent;/, "pourAgent = T.agentIa + echec.textContent;"), "plafond atteint"],
  ["l'assistant anglais lit l'index français", html("en/contact/index.html", /\/api\/chat\?langue=en/, "/api/chat"), "index anglais"],
  ["le simulateur n'a plus son outil", html("empreinte-ia/index.html", /estimer_empreinte_ia/, "outil_inconnu"), "/empreinte-ia/ : outils attendus"],
  ["le module est chargé sans WebMCP", html("index.html", /<\/body>/, () => `<script src="${moduleOutils()}"></script></body>`), "module des outils non chargé"],
];

const jouer = () => {
  const r = spawnSync(process.execPath, [path.join(ICI, "tester-webmcp.mjs"), "--out", COPIE], { encoding: "utf8", timeout: 240000 });
  return { code: r.status, rouges: (r.stdout || "").split("\n").filter((l) => l.startsWith("KO ")), erreur: (r.stderr || "").trim().split("\n")[0] };
};

let echecs = 0;
try {
  const i = process.argv.indexOf("--seul");
  const choisis = i > -1 ? [SABOTAGES[Number(process.argv[i + 1]) - 1]] : SABOTAGES;
  const temoin = jouer();
  console.log((temoin.code === 0 ? "OK   " : "KO   ") + "témoin : copie intacte acceptée" + (temoin.code ? " : " + temoin.rouges.join(" | ") + temoin.erreur : ""));
  if (temoin.code !== 0) echecs++;
  for (const [nom, saboter, vise] of choisis) {
    const touches = saboter();
    const r = jouer();
    const vu = r.code === 1 && r.rouges.some((l) => l.includes(vise));
    if (!vu) echecs++;
    console.log((vu ? "OK   vu rouge : " : "KO   NON VU : ") + nom + (vu ? "" : ` (code ${r.code}, ${r.rouges.join(" | ") || r.erreur || "aucun rouge"})`));
    touches.forEach((f) => fs.copyFileSync(path.join(OUT, path.relative(COPIE, f)), f));
  }
} finally {
  fs.rmSync(COPIE, { recursive: true, force: true, maxRetries: 5 });
}
process.exit(echecs ? 1 : 0);
