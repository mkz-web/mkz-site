import Script from "next/script";

// Google Analytics 4 (propriété 480932780 « mkz-consulting.fr », flux web 10345084267), chargé
// UNIQUEMENT après consentement, sur le modèle exact de ClarityScript.tsx.
//
// Pourquoi pas le snippet officiel tel quel : le HTML est statique (output:
// "export"), un script inline s'exécute au parse, avant que le bandeau (un
// composant React monté après hydratation) ait pu recueillir un choix. gtag.js
// partirait donc sans consentement au premier affichage. Ici, rien n'est injecté
// tant que la mesure d'audience n'est pas accordée.
//
// Contrat du bandeau maison (src/lib/consent.ts, depuis le 21/08/2026) :
// - cookie « mkz-consent » : JSON encodé {v:1, id, date, audience:bool} ;
// - à chaque choix, document.dispatchEvent(CustomEvent("mkz-consent",
//   {detail:{audience:bool}})).
// Jusqu'au 21/08/2026 : bandeau hu-manity, cookie « hu-consent », catégorie 4.
//
// Consent Mode v2 : comme le tag n'est injecté qu'APRÈS acceptation, le
// « default » est posé à granted pour analytics_storage et denied pour tout ce
// qui est publicitaire (le site n'a aucune pub, pas de Google Signals).
//
// Durée des cookies _ga et _ga_<flux> : 13 mois (33 696 000 s), plafond CNIL,
// au lieu des 2 ans par défaut de GA4.
//
// Retrait du consentement : consent update à denied, window["ga-disable-ID"]
// à true (gtag n'envoie plus rien, API documentée), et effacement des cookies
// _ga* sur l'hôte et sur le domaine nu. Le prochain chargement ne charge rien, et efface encore ce qui
// resterait sans accord valide : le choix expire à 6 mois, _ga vit 13 mois (16/12/2026).
//
// ⚠️ Toute nouvelle ressource externe passe par la CSP de public/_headers :
// www.googletagmanager.com (script, img, connect) et *.google-analytics.com,
// *.analytics.google.com (connect, img) y sont déclarés. Contrôler la console
// après tout changement ici.
const GA_ID = "G-YE680NFBYZ";

const gaLoader = `(function () {
  var w = window, d = document, loaded = false;
  var ID = "${GA_ID}";
  function consented() {
    var m = d.cookie.match(/(?:^|;\\s*)mkz-consent=([^;]*)/);
    if (!m) return false;
    var raw = m[1];
    try { raw = decodeURIComponent(raw); } catch (e) {}
    try {
      var c = JSON.parse(raw);
      return !!(c && c.v === 1 && c.audience === true);
    } catch (e) { return false; }
  }
  function gtag() { (w.dataLayer = w.dataLayer || []).push(arguments); }
  function load() {
    w["ga-disable-" + ID] = false;
    if (loaded) { gtag("consent", "update", { analytics_storage: "granted" }); return; }
    loaded = true;
    w.dataLayer = w.dataLayer || [];
    gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "granted"
    });
    gtag("js", new Date());
    gtag("config", ID, {
      cookie_expires: 33696000,
      cookie_flags: "SameSite=Lax;Secure",
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var s = d.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    var f = d.getElementsByTagName("script")[0];
    if (f && f.parentNode) { f.parentNode.insertBefore(s, f); } else { d.head.appendChild(s); }
  }
  function forget() {
    var names = d.cookie.split(";").map(function (c) { return c.split("=")[0].trim(); })
      .filter(function (n) { return n === "_ga" || n.indexOf("_ga_") === 0; });
    var bare = location.hostname.replace(/^www\\./, "");
    names.forEach(function (n) {
      d.cookie = n + "=; Max-Age=0; path=/";
      d.cookie = n + "=; Max-Age=0; path=/; domain=" + location.hostname;
      d.cookie = n + "=; Max-Age=0; path=/; domain=." + bare;
    });
  }
  function halt() {
    if (loaded) {
      gtag("consent", "update", { analytics_storage: "denied" });
      w["ga-disable-" + ID] = true;
    }
    forget();
  }
  // Événements de conversion (28/08/2026). track() ne part que si le tag est
  // chargé (donc consenti) et non désactivé : sans consentement, silence.
  // Exposé en w.mkzTrack pour les composants React (src/lib/ga.ts).
  function track(name, params) {
    if (!loaded || w["ga-disable-" + ID]) return;
    var p = params || {};
    p.transport_type = "beacon";
    gtag("event", name, p);
  }
  w.mkzTrack = track;
  // Clics sortants de contact, délégués au document : Fireflies, téléphone,
  // WhatsApp, où que soit le lien (header, footer, corps). Comparaison par
  // HOSTNAME, jamais par sous-chaîne (les liens de la barre « Résumer avec
  // l'IA » portent l'URL canonique en paramètre).
  d.addEventListener("click", function (ev) {
    var t = ev.target;
    if (!t || typeof t.closest !== "function") return;
    var a = t.closest("a[href]");
    if (!a) return;
    // Barre « Résumer avec l'IA » : un événement par assistant (resume_ia_claude, resume_ia_chatgpt...),
    // lisible dans GA4 sans dimension à déclarer. Clés : src/lib/assistants-ia.ts.
    var ia = a.getAttribute("data-resume-ia");
    if (ia) { track("resume_ia_" + ia, { page: location.pathname }); return; }
    var href = a.getAttribute("href") || "";
    if (href.indexOf("tel:") === 0) { track("clic_tel", { page: location.pathname }); return; }
    var host;
    try { host = new URL(a.href, location.href).hostname; } catch (err) { return; }
    if (host === "fireflies.ai" || host.slice(-13) === ".fireflies.ai") {
      track("clic_calendly", { page: location.pathname });
    } else if (host === "wa.me" || host === "api.whatsapp.com") {
      track("clic_whatsapp", { page: location.pathname });
    }
  }, true);
  if (consented()) load(); else forget();
  d.addEventListener("mkz-consent", function (e) {
    var dt = e && e.detail;
    if (!dt || typeof dt.audience !== "boolean") return;
    if (dt.audience) load(); else halt();
  });
})();`;

export default function GaScript() {
  return (
    <Script id="ga4-consent-loader" strategy="afterInteractive">
      {gaLoader}
    </Script>
  );
}
