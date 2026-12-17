// Validation programmatique du build statique (out/) avant publication.
//
// Usage   : node scripts/validate-out.mjs
// Runtime : Node 18+. Dépendances : aucune (fs/path natifs).
//
// Contrôles (règles vécues GSC, voir CLAUDE.md global) :
// 1. Chaque bloc <script type="application/ld+json"> doit reparser en JSON valide.
// 2. ItemList : CHAQUE itemListElement porte un objet `item` complet (@type, name, url).
// 3. BreadcrumbList : `item` requis sur tous les maillons SAUF le dernier.
// 4. <title> ≤ 65 caractères ; meta description ≤ 160 et ≥ 80 caractères.
//    Seuil ramené de 165 à 160 le 07/08/2026 : le validateur était plus
//    permissif que la règle du standard, et 7 métas anglaises vivaient dans
//    l'écart, vertes ici et fautives au contrôle de livraison.
// 5. Tous les liens internes href="/…" pointent vers un fichier existant de out/.
// 6. Présence de canonical sur chaque page indexable.
// 7. AUCUN tiret cadratin (U+2014) ni demi-cadratin (U+2013) (règle d'écriture Mickaël, 12/06/2026),
//    y compris dans llms.txt et llms-full.txt.
// 8. Bilingue (ajouté le 30/07/2026, création de la version anglaise) :
//    a. <html lang> cohérent avec l'emplacement de la page (/en/… => en).
//    b. hreflang réciproque : si A déclare B comme alternative, B doit déclarer A.
//       Sans réciprocité, Google ignore la paire et choisit lui-même la version.
//    c. x-default présent dès qu'une page déclare des alternatives.
//    d. Chaque cible hreflang existe réellement dans out/ (pas d'alternative en 404).
//    Note : Next émet l'attribut sous la forme `hrefLang` (nom de prop React).
//    HTML étant insensible à la casse des attributs, c'est valide ; les regex
//    ci-dessous doivent donc être insensibles à la casse.
// 9. Segments RSC à plat (ajouté le 17/09/2026) : aucun dossier `__next.*` dans out/.
//    Sous Windows, l'export de Next range les fichiers de segment en sous-dossiers alors que le
//    routeur client les demande sous un nom à points : chaque lien préchargé sortait en 404
//    (15 à 17 requêtes par page). `npm run build` enchaîne scripts/aplatir-segments-export.mjs ;
//    ce contrôle attrape un `next build` lancé seul.
// 11, 12 et 13 : jetons d'essai WebMCP, ard.json et flux RSS, décrits à leur place en fin de fichier.
// 10. ai.txt (ajouté le 04/10/2026) : /ai.txt (format aitxt.ing + lignes Spawning) et
//     /.well-known/ai.txt (brouillon IETF) existent dans out/ et disent la même chose que la
//     ligne Content-Signal du robots.txt de out/. Mesuré sur la sortie : la route vérifie déjà
//     la source au build, ce contrôle attrape une sortie périmée ou un fichier absent.

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { resolve, dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(root, "out");

if (!existsSync(outDir)) {
  console.error("❌ out/ introuvable. Lance `npm run build` d'abord.");
  process.exit(1);
}

function* htmlFiles(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) {
      if (entry === "_next") continue;
      yield* htmlFiles(p);
    } else if (entry.endsWith(".html")) {
      yield p;
    }
  }
}

const errors = [];
const warnings = [];
let pages = 0;
let jsonLdBlocks = 0;

const decodeEntities = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");

// Cadratin (U+2014) et demi-cadratin (U+2013) interdits dans tout texte genere.
// Le motif est construit a l'execution : ce fichier ne contient donc pas les
// caracteres qu'il traque, ce qui evite que le hook lint-livrables sonne sur
// son propre detecteur.
const EM_DASH = String.fromCharCode(0x2014);
const EN_DASH = String.fromCharCode(0x2013);
const FORBIDDEN_DASHES_HTML = new RegExp(
  [EM_DASH, EN_DASH, "&mdash;", "&ndash;"].join("|"),
  "g"
);
const FORBIDDEN_DASHES_TXT = new RegExp([EM_DASH, EN_DASH].join("|"), "g");

const SITE = "https://mkz-consulting.fr";

// 8. Collecte bilingue : chemin de page -> lang declare + alternates hreflang.
// La reciprocite ne peut se verifier qu'apres avoir lu toutes les pages, donc on
// accumule ici et on controle apres la boucle.
const localeGraph = new Map();

/** out/en/french-seo/index.html -> /en/french-seo/ ; out/index.html -> / */
function pathOf(rel) {
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return `/${rel.slice(0, -"index.html".length)}`;
  return `/${rel.replace(/\.html$/, "")}/`;
}

/** URL absolue du site -> chemin, sinon null (alternate externe). */
function pathOfUrl(url) {
  if (!url.startsWith(SITE)) return null;
  const p = url.slice(SITE.length);
  return p === "" ? "/" : p;
}

for (const file of htmlFiles(outDir)) {
  pages++;
  const rel = relative(outDir, file).replace(/\\/g, "/");
  const html = readFileSync(file, "utf8");
  const isErrorPage = rel === "404.html" || rel.startsWith("404/");

  // 7. Tirets longs interdits
  const dashes = (html.match(FORBIDDEN_DASHES_HTML) ?? []).length;
  if (dashes > 0) errors.push(`${rel} : ${dashes} tiret(s) cadratin/demi-cadratin (U+2014 / U+2013) interdit(s)`);

  // 1-3. JSON-LD
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    jsonLdBlocks++;
    let data;
    try {
      data = JSON.parse(m[1]);
    } catch (e) {
      errors.push(`${rel} : JSON-LD invalide : ${e.message}`);
      continue;
    }
    const nodes = Array.isArray(data) ? data : [data];
    for (const node of nodes) {
      if (node["@type"] === "ItemList") {
        for (const el of node.itemListElement ?? []) {
          if (!el.item || typeof el.item !== "object") {
            errors.push(`${rel} : ItemList, itemListElement #${el.position} sans objet item`);
          } else if (!el.item["@type"] || !el.item.name || !el.item.url) {
            errors.push(`${rel} : ItemList, item #${el.position} incomplet (@type/name/url requis)`);
          }
        }
      }
      if (node["@type"] === "BreadcrumbList") {
        const els = node.itemListElement ?? [];
        els.forEach((el, i) => {
          const isLast = i === els.length - 1;
          if (!isLast && !el.item) {
            errors.push(`${rel} : BreadcrumbList, maillon #${i + 1} (non terminal) sans item`);
          }
        });
      }
    }
  }

  if (isErrorPage) continue;

  // 4. Title / meta description
  const title = decodeEntities(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  if (!title) errors.push(`${rel} : <title> manquant`);
  else if (title.length > 65) errors.push(`${rel} : title ${title.length} car. (> 65) : « ${title} »`);
  const desc = decodeEntities(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  if (!desc) errors.push(`${rel} : meta description manquante`);
  else {
    if (desc.length > 160) errors.push(`${rel} : meta description ${desc.length} car. (> 160)`);
    if (desc.length < 80) warnings.push(`${rel} : meta description courte (${desc.length} car.)`);
  }

  // 6. Canonical
  if (!/<link rel="canonical" href="https:\/\/mkz-consulting\.fr/.test(html)) {
    warnings.push(`${rel} : canonical absent`);
  }

  // 8a. <html lang> coherent avec l'emplacement de la page
  const pagePath = pathOf(rel);
  const expectedLang = pagePath.startsWith("/en/") || pagePath === "/en" ? "en" : "fr";
  const declaredLang = html.match(/<html[^>]*\slang="([^"]*)"/i)?.[1] ?? "";
  if (!declaredLang) {
    errors.push(`${rel} : attribut lang absent sur <html>`);
  } else if (declaredLang !== expectedLang) {
    errors.push(
      `${rel} : <html lang="${declaredLang}"> alors que l'emplacement implique "${expectedLang}"`
    );
  }

  // 8b-d. Collecte des alternates (Next emet `hrefLang`, donc regex insensible
  // a la casse : HTML ignore la casse des noms d'attributs).
  const alternates = new Map();
  for (const m of html.matchAll(
    /<link[^>]+rel="alternate"[^>]+hreflang="([^"]+)"[^>]+href="([^"]+)"/gi
  )) {
    alternates.set(m[1].toLowerCase(), m[2]);
  }
  localeGraph.set(pagePath, { rel, lang: declaredLang, alternates });

  // 5. Liens internes
  for (const m of html.matchAll(/href="(\/[^"#?]*)["#?]/g)) {
    const href = m[1];
    if (href.startsWith("/_next/") || href.startsWith("/images/")) continue;
    // mp4, webm et pdf ajoutés le 05/11/2026 (vidéo d'intro de l'accueil) : un fichier se vérifie
    // comme fichier, sinon il était cherché comme page (/videos/x.mp4/index.html) et sortait cassé.
    if (/\.(xml|txt|ico|svg|png|jpg|webp|css|js|woff2?|mp4|webm|pdf)$/.test(href)) {
      if (!existsSync(join(outDir, href))) errors.push(`${rel} : lien fichier cassé ${href}`);
      continue;
    }
    const target = join(outDir, href, "index.html");
    const targetFlat = join(outDir, `${href.replace(/\/$/, "")}.html`);
    if (!existsSync(target) && !existsSync(targetFlat)) {
      errors.push(`${rel} : lien interne cassé ${href}`);
    }
  }
}

// ── 8b-d. Controles hreflang, une fois toutes les pages lues ────────────────
let hreflangPairs = 0;

for (const [pagePath, page] of localeGraph) {
  const langAlternates = [...page.alternates].filter(([lang]) => lang !== "x-default");
  if (langAlternates.length === 0) continue; // page monolingue assumee

  // 8c. x-default obligatoire des qu'il y a des alternatives
  if (!page.alternates.has("x-default")) {
    errors.push(`${page.rel} : declare des alternates hreflang sans x-default`);
  }

  for (const [lang, url] of langAlternates) {
    const targetPath = pathOfUrl(url);
    if (!targetPath) continue; // alternative hors site : hors perimetre
    // Auto-reference (la page se declare dans sa propre langue) : correct et
    // attendu, mais ce n'est pas une paire inter-langues a verifier.
    if (targetPath === pagePath) continue;

    // 8d. La cible existe-t-elle vraiment dans out/ ?
    const target = localeGraph.get(targetPath);
    if (!target) {
      errors.push(
        `${page.rel} : alternate hreflang="${lang}" pointe vers ${targetPath}, absent de out/`
      );
      continue;
    }

    // 8b. Reciprocite : la cible doit renvoyer vers la page courante.
    const backLinks = [...target.alternates.values()].map(pathOfUrl);
    if (!backLinks.includes(pagePath)) {
      errors.push(
        `${page.rel} : hreflang non reciproque, ${targetPath} ne renvoie pas vers ${pagePath} ` +
          `(Google ignore la paire et choisit lui-meme la version)`
      );
    } else {
      hreflangPairs++;
    }
  }
}

for (const txt of ["llms.txt", "llms-full.txt", "sitemap.xml", "ai.txt", ".well-known/ai.txt"]) {
  const p = join(outDir, txt);
  if (!existsSync(p)) {
    errors.push(`${txt} : fichier absent de out/`);
    continue;
  }
  const dashes = (readFileSync(p, "utf8").match(FORBIDDEN_DASHES_TXT) ?? []).length;
  if (dashes > 0) errors.push(`${txt} : ${dashes} tiret(s) cadratin/demi-cadratin (U+2014 / U+2013) interdit(s)`);
}

// 9. Segments RSC à plat : un dossier `__next.*` dans out/ signe un build Windows non aplati.
const nestedSegmentDirs = [];
(function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const p = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) nestedSegmentDirs.push(relative(outDir, p));
    else walk(p);
  }
})(outDir);
if (nestedSegmentDirs.length) {
  errors.push(
    `${nestedSegmentDirs.length} dossier(s) de segments RSC non aplatis (ex. ${nestedSegmentDirs[0]}) : ` +
      `le préchargement des liens sortira en 404. Lance \`node scripts/aplatir-segments-export.mjs\`.`
  );
}

// 10. ai.txt cohérent avec le robots.txt servi. Le texte n'est écrit que pour « tout autorisé » :
// une autre politique dans robots.txt est une erreur ici aussi, jamais une traduction silencieuse.
{
  const lire = (rel) => (existsSync(join(outDir, rel)) ? readFileSync(join(outDir, rel), "utf8") : null);
  const robots = lire("robots.txt");
  const racine = lire("ai.txt");
  const wellKnown = lire(".well-known/ai.txt");
  if (robots && racine && wellKnown) {
    let groupeEtoile = false;
    let signal = null;
    for (const brute of robots.split("\n")) {
      const ligne = brute.trim();
      const min = ligne.toLowerCase();
      if (min.startsWith("user-agent:")) groupeEtoile = ligne.slice(11).trim() === "*";
      else if (groupeEtoile && signal === null && min.startsWith("content-signal:")) signal = ligne.slice(15).trim();
    }
    const valeurs = Object.fromEntries(
      (signal ?? "").split(",").map((p) => p.split("=").map((x) => x.trim()))
    );
    const toutAutorise = ["search", "ai-input", "ai-train"].every((k) => valeurs[k] === "yes");
    if (!signal) {
      errors.push("robots.txt : aucune ligne Content-Signal dans le groupe « User-agent: * » (ai.txt ne peut pas être vérifié)");
    } else if (!toutAutorise) {
      errors.push(`robots.txt déclare « Content-Signal: ${signal} » : ai.txt est écrit pour « tout autorisé », revoir src/lib/ai-txt.ts`);
    } else {
      const lignes = (t) => t.split("\n").map((l) => l.trim());
      const lr = lignes(racine);
      const lw = lignes(wellKnown);
      const attendusRacine = ["User-Agent: *", "Allow: /", `Content-Signal: ${signal}`];
      const attendusWk = ["Training: allow", "Scraping: allow", "Indexing: allow", "Caching: allow", "Site-URL: https://mkz-consulting.fr"];
      for (const l of attendusRacine) if (!lr.includes(l)) errors.push(`ai.txt : ligne attendue absente « ${l} »`);
      for (const l of attendusWk) if (!lw.includes(l)) errors.push(`.well-known/ai.txt : ligne attendue absente « ${l} »`);
      if (lr.some((l) => /^disallow:/i.test(l))) errors.push("ai.txt : une ligne Disallow contredit le robots.txt (tout autorisé)");
    }
  }
}

// 11. Jetons d'essai WebMCP (balises origin-trial des deux accueils et du simulateur, page hors Next) : lisibles et au bon domaine, sinon
//     erreur. Un jeton périmé ou proche de l'échéance n'est qu'un avertissement : le site marche sans lui.
//     L'en-tête Origin-Trial est refusé, voir src/lib/essais-navigateurs.ts.
for (const page of ["index.html", "en/index.html", "empreinte-ia/index.html"]) {
  const html = readFileSync(join(outDir, page), "utf8");
  const jetons = [...html.matchAll(/<meta http-equiv="origin-trial" content="([^"]+)"/gi)].map((m) => m[1]);
  if (!jetons.length) errors.push(`${page} : aucun jeton d'essai WebMCP`);
  for (const jeton of jetons) {
    try {
      // 1 octet de version, 64 de signature, 4 de longueur, puis la charge en JSON.
      const d = JSON.parse(Buffer.from(jeton, "base64").subarray(69).toString("utf8"));
      if (d.origin !== "https://mkz-consulting.fr:443") errors.push(`${page} : jeton d'essai pour un autre domaine (${d.origin})`);
      const jours = Math.floor((d.expiry * 1000 - Date.now()) / 86400000);
      const fin = new Date(d.expiry * 1000).toLocaleDateString("fr-FR", { timeZone: "Europe/Paris" });
      if (jours < 0) warnings.push(`${page} : jeton d'essai PÉRIMÉ depuis le ${fin} (src/lib/essais-navigateurs.ts)`);
      else if (jours < 21) warnings.push(`${page} : jeton d'essai valable jusqu'au ${fin}, encore ${jours} jour(s) (src/lib/essais-navigateurs.ts)`);
    } catch {
      errors.push(`${page} : jeton d'essai illisible`);
    }
  }
}
if (existsSync(join(outDir, "_headers")) && /^\s+Origin-Trial:/im.test(readFileSync(join(outDir, "_headers"), "utf8")))
  errors.push("_headers : en-tête Origin-Trial interdit, il peut bloquer les scripts (src/lib/essais-navigateurs.ts)");

// 12. ard.json (ajouté le 12/12/2026) : annonce du serveur MCP aux annuaires d'agents. Un manifeste
//     faux fait baisser la note Lighthouse, alors qu'un manifeste absent ne coûte rien : erreur ici.
//     Accord avec le serveur et sa carte : scripts/tester-mcp.mjs.
{
  const f = join(outDir, ".well-known", "ard.json");
  if (!existsSync(f)) errors.push(".well-known/ard.json absent");
  else {
    try {
      const { entries } = JSON.parse(readFileSync(f, "utf8"));
      if (!Array.isArray(entries) || !entries.length) errors.push("ard.json : aucune entrée");
      for (const e of entries ?? []) {
        if (!/^urn:air:mkz-consulting\.fr:[\w/-]+(:[\w/-]+)?$/.test(e.identifier ?? "")) errors.push(`ard.json : identifiant invalide « ${e.identifier} »`);
        if (!e.displayName || !/^application\/[\w.+-]+$/.test(e.type ?? "")) errors.push("ard.json : displayName ou type invalide");
        if (("url" in e) === ("data" in e)) errors.push("ard.json : il faut url ou data, jamais les deux");
        if (e.url && !e.url.startsWith("https://mkz-consulting.fr/")) errors.push(`ard.json : ressource hors du site (${e.url})`);
        const q = e.representativeQueries;
        if (!Array.isArray(q) || q.length < 2 || q.length > 5) errors.push("ard.json : 2 à 5 questions types attendues");
      }
    } catch {
      errors.push("ard.json : JSON illisible");
    }
  }
}

// 13. Flux RSS (ajouté le 14/12/2026) : un par langue, qui porte exactement les articles du sitemap,
//     dans l'ordre des dates, avec des dates RFC 822 lisibles et aucun caractère mal échappé. Chaque
//     page du site qui a un canonical annonce le flux de sa langue, et lui seul.
{
  const plan = [...readFileSync(join(outDir, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const fluxDe = {
    fr: { fichier: "feed.xml", hub: "https://mkz-consulting.fr/conseils/", article: /^https:\/\/mkz-consulting\.fr\/conseils\/[^/]+\/[^/]+\/$/ },
    en: { fichier: "en/feed.xml", hub: "https://mkz-consulting.fr/en/insights/", article: /^https:\/\/mkz-consulting\.fr\/en\/insights\/[^/]+\/[^/]+\/$/ },
  };
  const balise = (bloc, nom) => [...bloc.matchAll(new RegExp("<" + nom + "(?: [^>]*)?>([^<]*)</" + nom + ">", "g"))].map((m) => m[1]);
  for (const { fichier, hub, article } of Object.values(fluxDe)) {
    const f = join(outDir, fichier);
    if (!existsSync(f)) { errors.push(`${fichier} absent`); continue; }
    const flux = readFileSync(f, "utf8");
    if (!flux.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) errors.push(`${fichier} : déclaration XML absente en tête`);
    if (/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/i.test(flux)) errors.push(`${fichier} : esperluette non échappée`);
    if (flux.includes(EM_DASH) || flux.includes(EN_DASH)) errors.push(`${fichier} : tiret cadratin ou demi-cadratin`);
    if (!flux.includes(`<atom:link href="https://mkz-consulting.fr/${fichier}" rel="self"`)) errors.push(`${fichier} : adresse propre du flux absente ou fausse`);
    if (balise(flux.split("<item>")[0], "link")[0] !== hub || !plan.includes(hub)) errors.push(`${fichier} : page d'accueil du flux fausse ou absente du sitemap`);
    const items = [...flux.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
    const liens = [];
    let precedente = Infinity;
    for (const item of items) {
      const [lien] = balise(item, "link");
      liens.push(lien);
      for (const nom of ["title", "link", "guid", "pubDate", "dc:creator", "category", "description"]) {
        const v = balise(item, nom);
        if (v.length !== 1 || !v[0].trim()) errors.push(`${fichier} : <${nom}> absent, vide ou mal échappé (${lien})`);
      }
      if (balise(item, "guid")[0] !== lien) errors.push(`${fichier} : guid différent du lien (${lien})`);
      const brut = balise(item, "pubDate")[0] ?? "";
      const date = Date.parse(brut);
      if (!/^\w{3}, \d{2} \w{3} \d{4} 00:00:00 \+0[12]00$/.test(brut) || Number.isNaN(date)) errors.push(`${fichier} : date illisible « ${brut} »`);
      if (date > precedente) errors.push(`${fichier} : articles hors de l'ordre des dates (${lien})`);
      precedente = date;
    }
    const attendus = plan.filter((u) => article.test(u));
    if (!attendus.length) errors.push(`${fichier} : aucun article trouvé au sitemap, contrôle sans objet`);
    for (const u of attendus) if (!liens.includes(u)) errors.push(`${fichier} : article du sitemap absent du flux (${u})`);
    for (const u of liens) if (!attendus.includes(u)) errors.push(`${fichier} : lien absent du sitemap (${u})`);
    if (new Set(liens).size !== liens.length) errors.push(`${fichier} : article en double`);
  }
  for (const p of htmlFiles(outDir)) {
    const html = readFileSync(p, "utf8");
    const page = relative(outDir, p);
    // Hors Next (simulateur) et pages 404 : pas d'annonce attendue.
    if (page.startsWith("empreinte-ia") || /404|not-found/.test(page) || !/<link rel="canonical"/.test(html)) continue;
    const attendu = `https://mkz-consulting.fr/${fluxDe[/<html lang="en"/.test(html) ? "en" : "fr"].fichier}`;
    const annonces = [...html.matchAll(/<link rel="alternate" type="application\/rss\+xml"[^>]*href="([^"]+)"/g)].map((m) => m[1]);
    if (annonces.length !== 1 || annonces[0] !== attendu) errors.push(`${page} : annonce du flux attendue ${attendu}, lue ${annonces.join(", ") || "aucune"}`);
  }
}

// 14. Articles et noindex (ajouté le 17/12/2026) : un article indexable est au sitemap ; un article en noindex
//     n'est cité ni par le sitemap, ni par les fichiers pour moteurs et assistants, ni par aucune autre page.
{
  const site = "https://mkz-consulting.fr";
  const lire = (n) => (existsSync(join(outDir, n)) ? readFileSync(join(outDir, n), "utf8") : "");
  const pagesHtml = htmlFiles(outDir).map((p) => ({ url: "/" + relative(outDir, p).split(/[\\/]/).slice(0, -1).join("/") + "/", html: readFileSync(p, "utf8") }));
  const plan = lire("sitemap.xml");
  for (const { url, html } of pagesHtml) {
    if (!/^\/(conseils|en\/insights)\/[^/]+\/[^/]+\/$/.test(url)) continue;
    const cachee = /<meta name="robots" content="[^"]*noindex/.test(html);
    if (!cachee) { if (!plan.includes(`<loc>${site}${url}</loc>`)) errors.push(`${url} : article indexable absent du sitemap`); continue; }
    for (const n of ["sitemap.xml", "llms.txt", "llms-full.txt", "feed.xml", "en/feed.xml"]) if (lire(n).includes(url)) errors.push(`${url} : article en noindex cité par ${n}`);
    for (const p of pagesHtml) if (p.url !== url && p.html.includes(`href="${url}"`)) errors.push(`${url} : article en noindex lié depuis ${p.url}`);
  }
}

const frPages = [...localeGraph.values()].filter((p) => p.lang === "fr").length;
const enPages = [...localeGraph.values()].filter((p) => p.lang === "en").length;

console.log(
  `Pages analysées : ${pages} · blocs JSON-LD valides reparsés : ${jsonLdBlocks}\n` +
    `Locales : ${frPages} page(s) fr · ${enPages} page(s) en · ${hreflangPairs} paire(s) hreflang réciproque(s)`
);
if (warnings.length) {
  console.log(`\n⚠️  ${warnings.length} avertissement(s) :`);
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length) {
  console.error(`\n❌ ${errors.length} erreur(s) :`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log("\n✅ Validation OK : JSON-LD conformes, titles/metas dans les clous, maillage interne sain.");
