#!/usr/bin/env node
// Éprouve scripts/tester-mcp.mjs : réintroduit un défaut à la fois dans une COPIE du code et exige
// que le banc le voie, sur le cas visé. Témoin d'abord : la copie intacte doit passer.
// Lancement : node scripts/saboter-mcp.mjs (après le build)
// Runtime : Node >= 22.18, comme le banc. Dépendances : aucune.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ICI = path.dirname(fileURLToPath(import.meta.url));
const RACINE = path.join(ICI, "..");
const COPIE = fs.mkdtempSync(path.join(os.tmpdir(), "mcp-sabotage-"));
for (const f of ["functions", "src/lib", "out/tarifs", "out/llms.txt", "out/.well-known"]) fs.cpSync(path.join(RACINE, f), path.join(COPIE, f), { recursive: true });

const PROTOCOLE = "functions/mcp/_protocole.mjs", SERVEUR = "functions/mcp/index.js", CARTE = "functions/mcp/server-card.js", OUTILS = "src/lib/outils-agents.ts", CATALOGUE = "src/lib/mcp-catalogue.ts", ARD = "out/.well-known/ard.json";
const SABOTAGES = [
  ["le scan appelle la phase payante", OUTILS, '"robots", "page", "notfound"]', '"robots", "page", "autorite"]', "quatre phases gratuites"],
  ["le serveur rebranche la base facturée", SERVEUR, "await runPhase(phase, { origin });", 'await runPhase("autorite", { origin, ctx: { login: env.DATAFORSEO_LOGIN, password: env.DATAFORSEO_PASSWORD } });', "aucun appel payant"],
  ["les adresses privées ne sont plus refusées", "functions/api/_engine.mjs", 'if (privateHost) return { error: "prive" };', "", "sans rien appeler"],
  ["une adresse refusée passe pour un succès", OUTILS, "t.debit : t.indisponible, erreur: true };", "t.debit : t.indisponible };", "refuse « localhost »"],
  ["l'auto-scan appelle l'adresse http", SERVEUR, "=== nous }", "=== null }", "notre propre site"],
  ["l'en-tête Origin n'est plus vérifié", PROTOCOLE, 'if (!origineAdmise(request.headers.get("Origin")))', "if (false)", "403"],
  ["l'écart de version entre en-tête et corps est admis", PROTOCOLE, "versionCorps !== undefined && versionCorps !== versionEntete", "false", "version différente"],
  ["Mcp-Name n'est plus comparé", PROTOCOLE, "nomEntete === null || decoder(nomEntete) !== params.name", "false", "Mcp-Name faux"],
  ["le nom en base64 n'est plus décodé", PROTOCOLE, "decoder(nomEntete) !== params.name", "nomEntete !== params.name", "base64"],
  ["une version inconnue est servie quand même", PROTOCOLE, "if (!actuelles.includes(versionEntete))", "if (false)", "version inconnue"],
  ["un ancien client reçoit les champs du nouveau protocole", PROTOCOLE, "result: actuelle\n", "result: true\n", "initialize"],
  ["une méthode absente répond 200", PROTOCOLE, "actuelle ? 404 : 200", "200", "méthode non servie"],
  ["la durée de cache manque", PROTOCOLE, "ttlMs: DUREE_LISTE_MS, ", "", "durée de cache"],
  ["le journal garde la demande", SERVEUR, 'event: "mcp", outil: nom,', 'event: "mcp", outil: nom, entree,', "journal"],
  ["un paramètre inconnu est ignoré en silence", PROTOCOLE, "const r = inconnus.length\n", "const r = false\n", "paramètre inconnu"],
  ["la grille de prix n'est plus lue", OUTILS, "donnees?.hasOfferCatalog?.itemListElement", "donnees?.hasOfferCatalogue?.itemListElement", "offres publiées"],
  ["« IA » est écarté parce que trop court", OUTILS, 'MOTS_COURTS = new Set(["ia", "ai"])', "MOTS_COURTS = new Set([])", "« IA »"],
  ["« IA » ne trouve plus le guide sur ChatGPT", OUTILS, "ASSISTANTS.has(m)", "false", "réponses des IA"],
  ["« lent » ne mène plus au guide sur la vitesse", OUTILS, "proches.includes(m)", "false", "« mon site est lent »"],
  ["les guides loin derrière complètent la liste", OUTILS, "x.note >= seuil", "true", "hors sujet pour compléter"],
  ["un mot présent partout fait entrer un guide", OUTILS, "!commun || !precise || notes[i] > 0", "true", "clignote"],
  ["la carte annonce une autre version que le serveur", CATALOGUE, "supportedProtocolVersions: [...VERSIONS_ACTUELLES, ...VERSIONS_ANCIENNES]", "supportedProtocolVersions: [...VERSIONS_ACTUELLES]", "mêmes versions"],
  ["l'ETag affaibli n'est pas reconnu", CARTE, '.replace(/^W\\//, "")', "", "304"],
  ["ard.json annonce un outil disparu", ARD, '"voir_tarifs"', '"reserver_rendez_vous"', "mêmes outils"],
];

const jouer = () => {
  const r = spawnSync(process.execPath, [path.join(ICI, "tester-mcp.mjs"), "--racine", COPIE], { encoding: "utf8", timeout: 120000 });
  return { code: r.status, rouges: (r.stdout || "").split("\n").filter((l) => l.startsWith("KO ")), erreur: (r.stderr || "").split("\n").find((l) => /Error/.test(l)) || "" };
};

let echecs = 0;
try {
  const temoin = jouer();
  console.log((temoin.code === 0 ? "OK   " : "KO   ") + "témoin : copie intacte acceptée" + (temoin.code ? " : " + temoin.rouges.join(" | ") + temoin.erreur : ""));
  if (temoin.code !== 0) echecs++;
  for (const [nom, fichier, ancre, neuf, vise] of SABOTAGES) {
    const f = path.join(COPIE, fichier);
    const sain = fs.readFileSync(f, "utf8");
    const brut = sain.split("\r\n").join("\n");
    if (brut.split(ancre).length !== 2) throw new Error(`ancre vue ${brut.split(ancre).length - 1} fois dans ${fichier} : ${ancre}`);
    fs.writeFileSync(f, brut.split(ancre).join(neuf));
    const r = jouer();
    fs.writeFileSync(f, sain);
    const vu = r.code !== 0 && r.rouges.some((l) => l.includes(vise));
    if (!vu) echecs++;
    console.log((vu ? "OK   " : "KO   ") + nom + (vu ? "" : ` : non vu sur « ${vise} » (${r.rouges.join(" | ").slice(0, 300)}${r.erreur})`));
  }
} finally {
  fs.rmSync(COPIE, { recursive: true, force: true, maxRetries: 5 });
}
console.log(`\n${SABOTAGES.length + 1 - echecs} sur ${SABOTAGES.length + 1}`);
process.exit(echecs ? 1 : 0);
