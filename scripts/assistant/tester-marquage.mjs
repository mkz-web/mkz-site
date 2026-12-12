#!/usr/bin/env node
// Garde du marquage des réponses de l'assistant (règlement européen sur l'IA, article 50, paragraphe 2).
// Lancement : node scripts/assistant/tester-marquage.mjs [--module <copie de _assistant.mjs à éprouver>] (après le build)
// Runtime : Node >= 18 (fetch, Request, Response). Dépendances : aucune. Aucun appel réseau : le modèle est simulé.
//
// Ce qui marque le texte, c'est le filigrane d'Anthropic, posé par le modèle : il suffit de changer de modèle, ou
// d'ajouter temperature, top_p ou top_k sur un modèle ancien, pour le perdre sans rien voir. D'où cette garde, jouée
// avant chaque mise en production. La liste vient de l'article d'Anthropic « How Claude marks AI-generated content »
// (support.claude.com, article 16266773), relue le 12/12/2026 : seulement les modèles marqués sans condition de réglage.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const MODELES_MARQUES = ["claude-haiku-5-5", "claude-sonnet-5-5", "claude-sonnet-5", "claude-opus-5-5", "claude-opus-5"];
const TYPE_SOURCE = "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia";
const ICI = path.dirname(fileURLToPath(import.meta.url));
const RACINE = path.join(ICI, "..", "..");
const i = process.argv.indexOf("--module");
const chemin = i > -1 ? path.resolve(process.argv[i + 1]) : path.join(RACINE, "functions", "api", "_assistant.mjs");

let echecs = 0;
const verifier = (nom, ok, detail) => {
  if (!ok) echecs++;
  console.log((ok ? "OK   " : "KO   ") + nom + (!ok && detail ? " : " + detail : ""));
};

const vraiFetch = globalThis.fetch;
for (const langue of ["fr", "en"]) {
  const nomIndex = langue === "en" ? "index-en.json" : "index.json";
  const brut = fs.readFileSync(path.join(RACINE, "out", "_assistant", nomIndex), "utf8");
  // Un import par langue : le module garde l'index en mémoire.
  const { traiterChat } = await import(pathToFileURL(chemin).href + "?marquage=" + langue + Date.now());
  let requete = null;
  let simulation = null;
  globalThis.fetch = async (_, o) => {
    requete = JSON.parse(o.body);
    return new Response(JSON.stringify(simulation), { status: 200, headers: { "content-type": "application/json" } });
  };
  const demander = async (texte, stop = "end_turn") => {
    requete = null;
    simulation = { content: [{ type: "text", text: texte }], stop_reason: stop, usage: {} };
    const r = await traiterChat(
      new Request("https://mkz-consulting.fr/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json", origin: "https://mkz-consulting.fr" },
        body: JSON.stringify({ messages: [{ role: "user", content: langue === "en" ? "What do you do?" : "Que faites-vous ?" }], page: "/", duree: "5000" }),
      }),
      { ANTHROPIC_API_KEY: "cle-simulee", ASSETS: { fetch: async () => new Response(brut, { status: 200 }) } },
      { cheminIndex: "/_assistant/" + nomIndex }
    );
    return r.json();
  };

  const j = await demander(langue === "en" ? "MKZ builds websites." : "MKZ crée des sites internet.");
  const m = j.marquage || {};
  verifier(`${langue} : modèle à filigrane garanti (${requete && requete.model})`, !!requete && MODELES_MARQUES.includes(requete.model), "modèle absent de la liste d'Anthropic");
  verifier(`${langue} : aucun réglage qui fait perdre le filigrane`, !!requete && !["temperature", "top_p", "top_k"].some((c) => c in requete));
  verifier(`${langue} : réponse de l'IA étiquetée`, j.ok === true && m.genereParIa === true && m.typeSource === TYPE_SOURCE && m.modele === requete.model && !Number.isNaN(Date.parse(m.date)), JSON.stringify(j));
  const repli = await demander("", "refusal");
  verifier(`${langue} : texte de repli du site, sans étiquette`, repli.ok === true && !!repli.filtre && !("marquage" in repli), JSON.stringify(repli));
}
globalThis.fetch = vraiFetch;
console.log(echecs ? `\n${echecs} écart(s)` : "\nMarquage des réponses : conforme");
process.exit(echecs ? 1 : 0);
