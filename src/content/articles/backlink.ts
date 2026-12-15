// Article généré depuis _content-staging/backlink.json par scripts/ingest-content.mjs.
// Édition manuelle possible (ex. ajouter "src" à un bloc screenshot après dépôt
// de l'image dans public/images/conseils/) ; penser à mettre à jour dateModified.
import type { Article } from "@/lib/articles/types";

const article: Article = {
  "slug": "backlink",
  "category": "seo",
  "title": "Backlink : c'est quoi, et lesquels comptent vraiment",
  "metaTitle": "Backlink : définition et liens qui comptent pour Google",
  "metaDescription": "Un backlink est un lien d'un autre site vers le vôtre. Ce que Google en fait, les liens que ses règles interdisent, et comment voir les vôtres gratuitement.",
  "datePublished": "2026-12-08",
  "dateModified": "2026-12-14",
  "readingMinutes": 4,
  "excerpt": "Un lien d'un autre site vers le vôtre (un backlink) aide Google à juger vos pages, mais ses règles interdisent les liens fabriqués pour le manipuler. Avant de payer pour des liens ou d'en échanger, voyez lesquels comptent, lesquels Google classe comme spam, et comment retrouver gratuitement les sites qui parlent déjà de vous.",
  "tldr": [
    "Un **backlink** (lien entrant) est un lien placé sur un autre site qui renvoie vers le vôtre ; Google s'en sert comme d'un signal.",
    "Acheter des liens pour monter dans Google, ou en échanger à l'excès, est contraire à ses règles ; un lien payé signalé comme tel est permis.",
    "Le rapport « Liens » de la Search Console montre gratuitement un échantillon des sites qui vous citent."
  ],
  "blocks": [
    {
      "type": "p",
      "text": "Google se sert des liens pour juger vos pages. Mais tous ne se valent pas : ses règles interdisent ceux qui sont fabriqués pour manipuler son classement. Un backlink pèse comme une recommandation : celle d'un confrère qui vous cite compte, celle d'un inconnu payé ne convainc personne."
    },
    {
      "type": "p",
      "text": "Les liens sont l'un des volets d'un [audit SEO](/conseils/seo/audit-seo/), avec la technique et le contenu."
    },
    {
      "type": "h2",
      "id": "pourquoi-ils-comptent",
      "text": "Pourquoi les backlinks comptent en SEO"
    },
    {
      "type": "p",
      "text": "Google l'écrit dans ses [bonnes pratiques pour les liens](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) : il se sert des liens pour juger si une page répond bien à une recherche, et pour [découvrir des pages qu'il ne connaissait pas](/conseils/seo/maillage-interne/). Les mots cliquables du lien, le texte d'ancrage, le renseignent aussi sur la page visée."
    },
    {
      "type": "h2",
      "id": "lesquels-comptent",
      "text": "Backlinks utiles et backlinks interdits"
    },
    {
      "type": "p",
      "text": "Google appelle spam de liens les liens créés d'abord pour manipuler son classement. Sa liste d'exemples cite l'achat de liens, les articles payés dont les liens comptent dans Google et les échanges excessifs : des pratiques courantes du netlinking, autrement dit le travail pour obtenir des liens."
    },
    {
      "type": "table",
      "caption": "Les types de liens et ce qu'en disent les règles de Google",
      "headers": [
        "Le lien",
        "Ce qu'en disent les règles de Google"
      ],
      "rows": [
        [
          "Un média, un partenaire ou un client qui vous cite parce que c'est utile à ses lecteurs",
          "Rien à redire : c'est le lien qui compte"
        ],
        [
          "Un lien acheté pour monter dans Google",
          "Spam de liens, interdit"
        ],
        [
          "Un lien publicitaire signalé à Google comme payé",
          "Permis"
        ],
        [
          "Des échanges de liens excessifs entre partenaires",
          "Spam de liens"
        ],
        [
          "Des liens en pied de page diffusés sur de nombreux sites",
          "Spam de liens"
        ],
        [
          "Des liens créés par des programmes automatiques",
          "Spam de liens"
        ]
      ]
    },
    {
      "type": "p",
      "text": "J'ai trié un par un les liens vers mon propre site, relevés à l'automne dans une base de liens : 53 sites pointaient vers lui. Trois seulement étaient de vrais articles qui me citaient ; 44 étaient des pages produites automatiquement. Le nombre impressionne, la qualité décide."
    },
    {
      "type": "h2",
      "id": "voir-ses-backlinks",
      "text": "Voir vos backlinks dans la Search Console"
    },
    {
      "type": "p",
      "text": "La Search Console est l'outil gratuit où Google montre à un site comment il le voit. Pour y inscrire votre site, voyez [comment apparaître sur Google](/conseils/seo/comment-apparaitre-sur-google/)."
    },
    {
      "type": "ol",
      "items": [
        "Dans la Search Console, ouvrez le rapport sur les **Liens**.",
        "Sous **Liens externes**, lisez **Principaux sites d'origine** : les sites qui vous citent le plus.",
        "Lisez **Principaux textes d'ancrage** : les mots cliquables le plus souvent utilisés vers vous.",
        "Ouvrez un site inconnu de la liste : une page sans auteur, sans date et sans rapport avec votre métier n'a guère de lecteurs."
      ]
    },
    {
      "type": "screenshot",
      "src": "/images/conseils/gsc-rapport-liens-mkz.webp",
      "width": 595,
      "height": 939,
      "caption": "Les liens externes vers mon site dans la Search Console. J'ai masqué les noms des sites d'origine.",
      "alt": "Rapport Liens de la Search Console pour mkz-consulting.fr : 184 liens externes, les principales pages de destination, puis les principaux sites d'origine aux noms masqués",
      "maxWidth": 370
    },
    {
      "type": "p",
      "text": "Ce rapport n'est qu'un échantillon, selon Google : il ne liste pas tous vos liens."
    },
    {
      "type": "h2",
      "id": "desavouer",
      "text": "Faut-il désavouer les mauvais liens ?"
    },
    {
      "type": "p",
      "text": "Presque jamais. L'[outil de désaveu](https://support.google.com/webmasters/answer/2648487?hl=fr) demande à Google d'ignorer certains liens. Google écrit qu'il n'a pas d'utilité pour la majorité des sites, et le réserve à ceux qui ont beaucoup de liens artificiels et une sanction manuelle, prononcée ou probable."
    },
    {
      "type": "h2",
      "id": "obtenir",
      "text": "Comment obtenir de bons backlinks"
    },
    {
      "type": "p",
      "text": "Les liens qui durent viennent d'une raison de vous citer : une page qui répond mieux que les autres, une donnée que vous êtes seul à publier, un partenaire qui connaît votre travail. Avant d'en chercher, vérifiez [pourquoi votre site n'apparaît pas sur Google](/conseils/seo/pourquoi-mon-site-n-apparait-pas-sur-google/) : un lien ne répare pas une page qui ne répond à rien."
    },
    {
      "type": "cta",
      "title": "Savoir où en est votre site",
      "text": "L'audit gratuit lit dans une base de liens le nombre de sites qui pointent vers le vôtre, en même temps que la technique de votre site, en une minute.",
      "button": "Lancer l'audit gratuit",
      "href": "/audit-seo/"
    },
    {
      "type": "h2",
      "id": "sources",
      "text": "Sources"
    },
    {
      "type": "ul",
      "items": [
        "Google Search Central, [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), consulté le 8 décembre 2026.",
        "Google Search Central, [Spam policies for Google web search, section Link spam](https://developers.google.com/search/docs/essentials/spam-policies), consulté le 8 décembre 2026.",
        "Google Search Central, [Qualify your outbound links to Google](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) (liens marqués rel=\"sponsored\" ou rel=\"nofollow\"), consulté le 8 décembre 2026.",
        "Aide Search Console, [Rapport sur les liens](https://support.google.com/webmasters/answer/9049606?hl=fr) et [Désavouer des liens vers votre site](https://support.google.com/webmasters/answer/2648487?hl=fr), consultées le 8 décembre 2026.",
        "Ma mesure : liens vers mkz-consulting.fr relevés le 22 octobre 2026 dans la base de liens de DataForSEO, puis triés un par un."
      ]
    }
  ],
  "faq": [
    {
      "q": "C'est quoi un backlink ?",
      "a": "C'est un lien placé sur un autre site qui renvoie vers le vôtre, aussi appelé lien retour ou lien entrant. Google s'en sert pour juger vos pages."
    },
    {
      "q": "Comment obtenir des backlinks ?",
      "a": "En donnant à d'autres sites une raison de vous citer. Acheter des liens pour monter dans Google, ou en échanger à l'excès, est contraire à ses règles."
    },
    {
      "q": "Quel est le prix d'un backlink ?",
      "a": "Il n'existe pas de prix officiel. Retenez surtout la règle : un lien payé pour monter dans Google est contraire aux règles de Google, alors qu'un lien publicitaire signalé comme payé est permis."
    },
    {
      "q": "C'est quoi du netlinking ?",
      "a": "C'est le travail pour obtenir des liens d'autres sites vers le vôtre, des partenariats aux articles sponsorisés. Les règles de Google interdisent les liens créés d'abord pour manipuler son classement."
    }
  ],
  "related": [
    "audit-seo",
    "pourquoi-mon-site-n-apparait-pas-sur-google",
    "comment-apparaitre-sur-google"
  ],
  "keywords": [
    "backlink",
    "backlink c'est quoi",
    "backlinks seo",
    "lien entrant",
    "netlinking",
    "comment obtenir des backlinks"
  ]
};

export default article;
