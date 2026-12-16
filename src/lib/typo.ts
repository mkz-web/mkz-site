// Typographie française posée à l'affichage, sur de la PROSE seulement (jamais sur une adresse,
// une valeur technique ou un attribut). Le texte source reste écrit avec des espaces ordinaires :
// un article publié par la veille prend la correction sans retouche. Les mots ne changent pas.
//
// espacesFr : les espaces seules (03/12/2026). Insécable avant la ponctuation haute, dans les
// guillemets, entre les milliers et devant le signe euro ou pour cent : sans elle, une ligne
// commençait par un deux-points et « 5 000 € » se coupait en deux (mesuré : 3 967 endroits sur
// 35 pages). L'insécable n'est posée devant la ponctuation que si celle-ci est précédée d'une
// espace ET suivie d'une espace, d'une fin ou d'un signe fermant : le deux-points d'une adresse
// ou d'une heure n'est donc jamais touché.
// typoFr : espacesFr, plus l'apostrophe typographique entre deux lettres et les points de
// suspension en un caractère. Appliquée depuis le 16/12/2026 à tous les articles français, à leurs
// cartes et aux rubriques (une apostrophe suivie d'un **gras**, d'un [lien](/) ou d'un `code` compte aussi).
import type { Article, ArticleFaqItem, Block } from "@/lib/articles/types";

const INSECABLE = String.fromCharCode(160);

export function espacesFr(texte: string): string {
  return texte
    .replace(/ ([?!;:])(?=[\s)»"”*\]]|$)/g, INSECABLE + "$1")
    .replace(/« /g, "«" + INSECABLE)
    .replace(/ »/g, INSECABLE + "»")
    .replace(/(?<![\d.,])\d{1,3}(?: \d{3})+(?![\d\p{L}])/gu, (n) => n.replace(/ /g, INSECABLE))
    .replace(/(\d) (?=[€%])/g, "$1" + INSECABLE);
}

export function typoFr(texte: string): string {
  return espacesFr(texte.replace(/\.\.\./g, "…").replace(/(\p{L})'(?=[\p{L}\d*«[]|$)/gu, "$1’"));
}

/** Mini-markdown des contenus : le `code` n'est pas de la prose, il reste tel quel. */
export function typoInline(texte: string): string {
  return texte
    .split(/(`[^`]+`)/)
    .map((t) => (t.startsWith("`") ? t : typoFr(t)))
    .join("");
}

/** FAQ affichée ET balisée (FAQPage) : les deux reçoivent ce même résultat. */
export function espacesFaq<T extends ArticleFaqItem>(faq: T[]): T[] {
  return faq.map((f) => ({ ...f, q: espacesFr(f.q), a: espacesFr(f.a) }));
}

function typoBloc(b: Block): Block {
  switch (b.type) {
    case "p":
      return { ...b, text: typoInline(b.text) };
    case "h2":
    case "h3":
      return { ...b, text: typoFr(b.text) };
    case "ul":
    case "ol":
      return { ...b, items: b.items.map(typoInline) };
    case "table":
      return {
        ...b,
        caption: b.caption && typoFr(b.caption),
        headers: b.headers.map(typoFr),
        rows: b.rows.map((r) => r.map(typoInline)),
      };
    case "callout":
      return {
        ...b,
        title: b.title && typoFr(b.title),
        text: b.text && typoInline(b.text),
        items: b.items?.map(typoInline),
      };
    case "cta":
      return { ...b, title: typoFr(b.title), text: typoInline(b.text), button: typoFr(b.button) };
    case "screenshot":
      return { ...b, caption: typoFr(b.caption) };
    case "quote":
      return { ...b, text: typoFr(b.text), author: b.author && typoFr(b.author) };
    case "code":
      return b;
  }
}

/** Article prêt à afficher. Adresses, ancres, code, métadonnées et textes alternatifs intacts. */
export function typoArticle(a: Article): Article {
  return {
    ...a,
    title: typoFr(a.title),
    excerpt: typoInline(a.excerpt),
    tldr: a.tldr.map(typoInline),
    blocks: a.blocks.map(typoBloc),
    faq: a.faq.map((f) => ({ ...f, q: typoFr(f.q), a: typoFr(f.a) })),
  };
}
