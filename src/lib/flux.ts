// Flux RSS 2.0 des articles, un par langue (/feed.xml et /en/feed.xml, ajoutés le 14/12/2026).
// Généré au build depuis le registre, comme le sitemap : un article publié par la veille y entre
// tout seul. Le flux porte le chapô et le lien, pas l'article entier : la lecture se fait sur le site.
// La date est celle de publication, à minuit heure de Paris (le registre ne connaît pas l'heure) ;
// une mise à jour ne remonte pas un article en tête des lecteurs, elle ne change que lastBuildDate.
import {
  articleUrl,
  articlesOf,
  authorOf,
  getCategory,
  hubPath,
  stripInline,
} from "@/lib/articles";
import { FLUX, SITE, type Locale } from "@/lib/i18n";
import { espacesFr } from "@/lib/typo";

const CANAL: Record<Locale, { langue: string; description: string }> = {
  fr: {
    langue: "fr-FR",
    description:
      "Guides SEO, référencement IA, tutoriels et création de site pour artisans, commerçants et TPE, par Mickaël Leclerc.",
  },
  en: {
    langue: "en",
    description: "Guides to French SEO and AI search visibility, by Mickaël Leclerc.",
  },
};

const xml = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** « 2026-12-14 » rendu « Mon, 14 Dec 2026 00:00:00 +0100 » (RFC 822, décalage de Paris ce jour-là). */
export function dateRfc822(iso: string): string {
  const midi = new Date(`${iso}T12:00:00Z`);
  const morceaux = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", ...options }).formatToParts(midi);
  const lire = (liste: Intl.DateTimeFormatPart[], type: string) =>
    liste.find((p) => p.type === type)!.value;
  const jour = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short" }).format(midi);
  const mois = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short" }).format(midi);
  // À midi UTC, l'heure de Paris moins 12 donne le décalage (1 ou 2).
  const decalage = Number(lire(morceaux({ hour: "2-digit", hourCycle: "h23" }), "hour")) - 12;
  const [annee, , quantieme] = iso.split("-");
  return `${jour}, ${quantieme} ${mois} ${annee} 00:00:00 +0${decalage}00`;
}

export function fluxRss(locale: Locale): string {
  const { langue, description } = CANAL[locale];
  const { chemin, titre } = FLUX[locale];
  const prose = (t: string) => xml(locale === "fr" ? espacesFr(stripInline(t)) : stripInline(t));
  const articles = articlesOf(locale);
  const modifie = articles.map((a) => a.dateModified).sort().at(-1);
  const entrees = articles.map((a) => {
    const url = `${SITE}${articleUrl(a)}`;
    return `    <item>
      <title>${prose(a.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${dateRfc822(a.datePublished)}</pubDate>
      <dc:creator>${xml(authorOf(locale).name)}</dc:creator>
      <category>${xml(getCategory(a.category, locale)?.name ?? a.category)}</category>
      <description>${prose(a.excerpt)}</description>
    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${xml(titre)}</title>
    <link>${SITE}${hubPath(locale)}</link>
    <atom:link href="${SITE}${chemin}" rel="self" type="application/rss+xml"/>
    <description>${xml(description)}</description>
    <language>${langue}</language>${modifie ? `\n    <lastBuildDate>${dateRfc822(modifie)}</lastBuildDate>` : ""}
${entrees.join("\n")}
  </channel>
</rss>
`;
}

export function reponseFlux(locale: Locale): Response {
  return new Response(fluxRss(locale), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
