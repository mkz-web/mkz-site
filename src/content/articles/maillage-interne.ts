// Article généré depuis _content-staging/maillage-interne.json par scripts/ingest-content.mjs.
// Édition manuelle possible (ex. ajouter "src" à un bloc screenshot après dépôt
// de l'image dans public/images/conseils/) ; penser à mettre à jour dateModified.
import type { Article } from "@/lib/articles/types";

const article: Article = {
  "slug": "maillage-interne",
  "category": "seo",
  "title": "Maillage interne : c'est quoi, et comment bien relier vos pages",
  "metaTitle": "Maillage interne : définition et méthode simple en SEO",
  "metaDescription": "Le maillage interne, ce sont les liens entre les pages de votre site. Ce que Google en fait, les bonnes ancres, et une méthode simple pour relier vos pages.",
  "datePublished": "2026-12-15",
  "dateModified": "2026-12-15",
  "readingMinutes": 4,
  "excerpt": "Les liens entre les pages de votre site (le maillage interne) guident le lecteur et aident Google à trouver vos pages et à comprendre de quoi elles parlent. Ce que Google recommande, les mots à mettre dans un lien, et une méthode simple pour relier vos pages.",
  "tldr": [
    "Le **maillage interne**, ce sont les liens qui relient les pages d'un même site ; Google s'en sert pour découvrir les pages et juger de quoi elles parlent.",
    "Google recommande que chaque page qui compte reçoive un lien d'au moins une autre page du site.",
    "Les mots cliquables du lien doivent décrire la page visée : « cliquez ici » ne dit rien, ni au lecteur ni à Google."
  ],
  "blocks": [
    {
      "type": "p",
      "text": "Le maillage interne, ce sont les liens qui relient les pages de votre site entre elles. Ils servent d'abord au lecteur, qui trouve la page suivante. Google s'en sert aussi, pour découvrir vos pages et comprendre de quoi elles parlent. Une page que rien ne relie au reste existe, mais elle a peu de chances d'être trouvée."
    },
    {
      "type": "p",
      "text": "C'est l'un des points que vérifie un [audit SEO](/conseils/seo/audit-seo/). À ne pas confondre avec les [backlinks](/conseils/seo/backlink/), les liens venus d'autres sites : votre maillage interne, vous le décidez seul, et il ne coûte que votre temps."
    },
    {
      "type": "h2",
      "id": "a-quoi-ca-sert",
      "text": "À quoi sert le maillage interne pour Google"
    },
    {
      "type": "p",
      "text": "Google l'écrit dans ses [bonnes pratiques pour les liens](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) : il se sert des liens pour juger si une page est pertinente, et pour trouver de nouvelles pages que son robot ira lire. Il recommande que chaque page qui compte reçoive un lien d'au moins une autre page du site."
    },
    {
      "type": "p",
      "text": "Imaginez un grand magasin sans panneaux : chaque rayon existe, mais le client ne trouve que ceux qu'il voit depuis l'entrée. Les liens internes sont ces panneaux, pour le visiteur comme pour le robot de Google. Un rayon sans panneau ne voit passer personne."
    },
    {
      "type": "h2",
      "id": "les-mots-du-lien",
      "text": "Texte d'ancrage : choisir les mots du lien"
    },
    {
      "type": "p",
      "text": "Les mots cliquables d'un lien, le texte d'ancrage, disent au lecteur et à Google de quoi parle la page visée. Google demande un texte descriptif, assez court, en rapport avec les deux pages. Il range « cliquez ici » et « en savoir plus » parmi les ancres trop vagues, et met en garde contre l'entassement de mots-clés. Les mots autour du lien comptent aussi, écrit Google : la phrase qui le porte doit dire pourquoi cliquer."
    },
    {
      "type": "h2",
      "id": "ma-mesure",
      "text": "Ce que j'ai mesuré sur mon propre site"
    },
    {
      "type": "p",
      "text": "Une semaine après sa publication, mon article sur les backlinks ne recevait que trois liens placés dans le contenu de mes autres pages, hors menu et pied de page. Deux venaient des listes d'articles, un seul d'une phrase d'un autre article. Celui-ci lui en ajoute un. Publier ne suffit pas, il faut relier."
    },
    {
      "type": "h2",
      "id": "methode",
      "text": "Comment faire un bon maillage interne"
    },
    {
      "type": "p",
      "text": "La stratégie passe avant les liens. La méthode tient en cinq gestes."
    },
    {
      "type": "ol",
      "items": [
        "Listez vos pages importantes et rangez-les par sujet : dans chaque groupe, une page principale, vers laquelle les autres renvoient.",
        "Pour chacune, vérifiez qu'au moins une autre page y renvoie dans une phrase, et pas seulement dans le menu.",
        "Placez le lien là où le lecteur en a besoin : la page qui explique un problème renvoie vers celle qui le règle.",
        "Écrivez une ancre qui décrit la page visée, en quelques mots.",
        "À chaque nouvelle page, ajoutez un lien vers elle depuis une page existante qui parle du même sujet."
      ]
    },
    {
      "type": "p",
      "text": "Combien de liens par page ? Google répond qu'il n'existe pas de nombre idéal, et que s'il vous semble y en avoir trop, c'est sans doute le cas. Un lien se juge à l'aide qu'il apporte au lecteur, pas au nombre."
    },
    {
      "type": "cta",
      "title": "Savoir où en est votre site",
      "text": "L'audit gratuit mesure en une minute la technique de votre site et le nombre de sites qui pointent vers lui. Il ne compte pas les liens entre vos pages : pour eux, la méthode ci-dessus reste le premier geste.",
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
        "Google Search Central, [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) (liens, texte d'ancrage, liens internes), consulté le 15 décembre 2026.",
        "Ma mesure : liens internes vers l'article sur les backlinks, comptés le 15 décembre 2026 sur les pages de mkz-consulting.fr (liens placés dans le contenu, hors menu et pied de page), une semaine après sa publication."
      ]
    }
  ],
  "faq": [
    {
      "q": "Qu'est-ce qu'un maillage interne ?",
      "a": "En SEO, un maillage est le réseau de liens qui relie des pages. Le maillage interne relie celles d'un même site, par exemple votre page de services à votre page de tarifs."
    },
    {
      "q": "Quels sont les différents types de maillages ?",
      "a": "On distingue le maillage interne, les liens entre vos propres pages, et le maillage externe, les liens entre votre site et d'autres sites, dans les deux sens. Ceux que d'autres sites posent vers vous s'appellent des backlinks. Dans un site, on sépare aussi les liens du menu et ceux placés dans le texte."
    },
    {
      "q": "Comment faire du netlinking ?",
      "a": "En donnant à d'autres sites une raison de vous citer : une page qui répond mieux que les autres, une donnée que vous êtes seul à publier, un partenaire qui connaît votre travail. Mon article sur les backlinks détaille ceux qui comptent et ceux que Google interdit."
    }
  ],
  "related": [
    "backlink",
    "audit-seo",
    "pourquoi-mon-site-n-apparait-pas-sur-google"
  ],
  "keywords": [
    "maillage interne",
    "maillage interne seo",
    "lien interne",
    "liens internes",
    "texte d'ancrage"
  ]
};

export default article;
