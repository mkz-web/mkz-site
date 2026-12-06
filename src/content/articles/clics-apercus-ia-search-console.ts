// Article généré depuis _content-staging/clics-apercus-ia-search-console.json par scripts/ingest-content.mjs.
// Édition manuelle possible (ex. ajouter "src" à un bloc screenshot après dépôt
// de l'image dans public/images/conseils/) ; penser à mettre à jour dateModified.
import type { Article } from "@/lib/articles/types";

const article: Article = {
  "slug": "clics-apercus-ia-search-console",
  "category": "referencement-ia",
  "title": "Voir les clics des aperçus IA dans la Search Console",
  "metaTitle": "Clics des aperçus IA dans la Search Console : où les lire",
  "metaDescription": "Depuis décembre 2026, le rapport IA générative de la Search Console compte les clics des aperçus IA et du mode IA. Où l'ouvrir, quoi comparer, ses limites.",
  "datePublished": "2026-12-02",
  "dateModified": "2026-12-06",
  "readingMinutes": 7,
  "excerpt": "Depuis décembre 2026, la Search Console de Google compte les clics que votre site reçoit depuis les aperçus IA et le mode IA, plus seulement les affichages. Voici où ouvrir ce rapport, quoi comparer pour qu'il dise quelque chose, et ce qu'il ne montre toujours pas. C'est une pièce de la méthode pour [mesurer si les IA parlent de vous](/conseils/referencement-ia/mesurer-visibilite-ia/).",
  "tldr": [
    "Le **rapport sur les performances dans l'IA générative** de la Search Console compte désormais les clics et le taux de clics venus des aperçus IA et du mode IA de Google, en plus des impressions.",
    "Il se lit par page, par pays et par appareil. Il n'a pas d'onglet Requêtes : Google ne montre pas les recherches une par une, pour la vie privée des internautes.",
    "Le chiffre utile n'est pas le total : c'est le taux de clics d'une page dans les réponses IA, comparé à son taux de clics global."
  ],
  "blocks": [
    {
      "type": "p",
      "text": "Depuis début décembre 2026, la Search Console, l'outil gratuit où Google montre à un site comment il apparaît dans ses résultats, compte les clics venus de ses réponses IA. Avant, ce rapport comptait les impressions, autrement dit les fois où un lien vers votre site s'est affiché."
    },
    {
      "type": "p",
      "text": "Les réponses IA de Google prennent deux formes : l'aperçu IA, le résumé écrit par Google au-dessus des résultats, et le mode IA, où Google répond comme un assistant. Ce que ces aperçus changent pour une entreprise est détaillé dans [AI Overviews en France](/conseils/referencement-ia/ai-overviews-france/)."
    },
    {
      "type": "p",
      "text": "C'est le commerçant qui comptait les passants devant sa vitrine et qui peut enfin compter ceux qui poussent la porte. Pour Google, la mesure se lit donc dans un rapport. Pour Perplexity et les autres moteurs, il faut toujours [mesurer si les IA parlent de vous](/conseils/referencement-ia/mesurer-visibilite-ia/) en posant vous-même les questions."
    },
    {
      "type": "h2",
      "id": "ouvrir-le-rapport",
      "text": "Lire les clics des aperçus IA : les étapes dans la Search Console"
    },
    {
      "type": "p",
      "text": "Il vous faut un accès à la Search Console de votre site. Si ce n'est pas fait, commencez par [connecter votre site à Google Search Console](/conseils/tutoriels/connecter-site-google-search-console/). Les étapes suivent l'aide officielle de Google, et la capture plus bas montre le rapport tel qu'il s'affiche sur notre propre site."
    },
    {
      "type": "ol",
      "items": [
        "**Ouvrez le rapport.** Ouvrez le [rapport sur les performances dans l'IA générative](https://search.google.com/search-console/performance/search-analytics/ai), puis choisissez votre site si on vous le demande.",
        "**Affichez les clics.** Au-dessus du graphique, activez les clics et le CTR moyen (le taux de clics : le nombre de clics divisé par le nombre d'impressions), en plus des impressions.",
        "**Ouvrez l'onglet Pages.** Vous voyez quelles pages de votre site sont reprises dans les réponses IA, et lesquelles reçoivent des clics.",
        "**Comparez avec le rapport de performances habituel.** Sur la même période, cherchez la même page et notez son taux de clics global. Google compte les affichages IA aussi dans ce rapport habituel : il donne l'ensemble, le rapport IA en isole une part.",
        "**Filtrez par Pays et par Appareils.** Gardez la France si votre clientèle est française, et regardez le mobile à part de l'ordinateur.",
        "**Notez trois chiffres par page, une fois par mois** : impressions IA, clics IA, taux de clics IA. Prenez le même jour du mois, pour comparer des périodes égales."
      ]
    },
    {
      "type": "screenshot",
      "src": "/images/conseils/gsc-rapport-ia-mkz.webp",
      "width": 1400,
      "height": 492,
      "caption": "Le rapport « Fonctionnalités d'IA générative » de la Search Console sur notre site, clics et impressions affichés, sur trois mois.",
      "alt": "Rapport Fonctionnalités d'IA générative de la Search Console sur trois mois : 27 clics, 1,96 k impressions, CTR moyen 1,4 %, avec la courbe quotidienne des clics et des impressions"
    },
    {
      "type": "p",
      "text": "Si le rapport reste vide, ce n'est pas forcément une erreur de votre part : l'aide de Google indique qu'il peut ne pas s'afficher pour un site qui a trop peu d'impressions dans les réponses IA. Les données des derniers jours sont provisoires : elles apparaissent en pointillés sur le graphique. Google ne dit pas non plus si les clics des mois passés sont disponibles."
    },
    {
      "type": "h2",
      "id": "quoi-comparer",
      "text": "Ce que les clics des aperçus IA vous apprennent vraiment"
    },
    {
      "type": "p",
      "text": "Le total des clics IA d'un site ne dit presque rien. Il monte quand votre site est plus souvent repris, et aussi quand Google affiche plus souvent ses aperçus. Le signal est dans l'écart entre le taux de clics IA d'une page et son taux de clics global."
    },
    {
      "type": "table",
      "caption": "Comment lire les clics IA d'une page, comparés à son taux de clics global",
      "headers": [
        "Ce que vous voyez",
        "Ce que ça veut dire",
        "Ce qui se fait"
      ],
      "rows": [
        [
          "Beaucoup d'impressions IA, presque aucun clic",
          "La réponse IA suffit au lecteur, il n'a pas besoin de venir",
          "Donner sur la page ce que la réponse ne peut pas donner : un outil, un devis, un exemple"
        ],
        [
          "Des clics IA réguliers sur une page",
          "Les internautes veulent en savoir plus que la réponse",
          "Vérifier que le bouton de contact est visible dès le haut de la page"
        ],
        [
          "Aucune impression IA sur une page importante",
          "Google ne la reprend pas dans ses réponses",
          "Vérifier qu'elle répond clairement à une question, dès les premières phrases"
        ]
      ]
    },
    {
      "type": "p",
      "text": "Prenez une page de tarifs qui s'affiche souvent dans les réponses IA mais n'est presque jamais cliquée. Google a peut-être déjà donné votre fourchette de prix au lecteur. Faut-il retirer les prix ou garder cette visibilité sans visite ? Ce tableau ne le dit pas. C'est la stratégie qui tranche, pas le tableau de bord."
    },
    {
      "type": "p",
      "text": "Un clic n'est pas encore un client. Pour savoir si ces visites deviennent des demandes, rapprochez ces chiffres des formulaires et des appels reçus sur la même période."
    },
    {
      "type": "h2",
      "id": "limites",
      "text": "Ce que le rapport IA de la Search Console ne montre pas"
    },
    {
      "type": "ul",
      "items": [
        "**Pas de requêtes une par une.** Google écrit qu'il ne peut pas les montrer en respectant ses règles de confidentialité. Un regroupement des requêtes proches arrive dans le rapport Insights de la Search Console, déployé progressivement : il peut ne pas encore apparaître chez vous.",
        "**Pas de position.** L'aide ne liste que les clics, les impressions et le taux de clics : rien ne dit où votre lien apparaît dans la réponse.",
        "**Ni l'application Gemini, ni les essais de Google réservés aux volontaires (Search Labs).** Le rapport couvre les aperçus IA et le mode IA de la recherche Google."
      ]
    },
    {
      "type": "p",
      "text": "Si votre site vit aussi de Discover, le fil d'articles proposé sur les téléphones, son rapport IA reçoit les clics en même temps."
    },
    {
      "type": "callout",
      "variant": "attention",
      "title": "Une mise à jour de Google est annoncée pour décembre",
      "text": "Google a annoncé une mise à jour principale de son classement pour décembre 2026, sans date précise. Pendant qu'elle se déploie, les chiffres bougent pour des raisons qui ne tiennent pas seulement à votre travail du mois : notez la période dans votre tableau."
    },
    {
      "type": "cta",
      "title": "Savoir si votre site est lisible par les IA",
      "text": "L'audit gratuit vérifie en une minute si les robots des IA ont accès à votre site et si vos informations sont lisibles, avant même de regarder ces clics.",
      "button": "Lancer l'audit gratuit",
      "href": "/audit-seo/"
    },
    {
      "type": "h2",
      "id": "checklist",
      "text": "Suivre les clics IA chaque mois : la checklist"
    },
    {
      "type": "callout",
      "variant": "retenir",
      "title": "Votre suivi est en place si",
      "items": [
        "Vous savez ouvrir le rapport IA de la Search Console et y afficher les clics.",
        "Vous connaissez les pages qui reçoivent des clics depuis les réponses IA.",
        "Pour chacune, vous comparez son taux de clics IA à son taux de clics global."
      ],
      "text": "Ce suivi couvre Google. Pour ChatGPT, une entreprise vérifiée peut lire ses propres statistiques dans le [Business Hub](/conseils/referencement-ia/revendiquer-entreprise-chatgpt/)."
    },
    {
      "type": "p",
      "text": "Si vous voulez de l'aide pour lire ces chiffres sur votre site, [écrivez-moi depuis la page contact](/contact/). Je vous dirai quelles pages méritent votre temps, et lesquelles peuvent attendre."
    },
    {
      "type": "h2",
      "id": "sources",
      "text": "Sources"
    },
    {
      "type": "ul",
      "items": [
        "Google Search Central, [Deeper insights into your Search generative AI and property group performance in Search Console](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights), billet du 1er décembre 2026, consulté le 2 décembre 2026.",
        "Aide Search Console, [Rapport sur les performances dans l'IA générative (Recherche)](https://support.google.com/webmasters/answer/16984139?hl=fr), consultée le 2 décembre 2026.",
        "Google Search Central, [Search Generative AI performance reports](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports), billet du 3 juin 2026 complété d'une note sur le 31 août 2026, consulté le 2 décembre 2026.",
        "Google, [Search Status Dashboard, mise à jour principale de décembre 2026](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X), consulté le 2 décembre 2026."
      ]
    }
  ],
  "faq": [
    {
      "q": "Peut-on voir les clics venus des aperçus IA dans la Search Console ?",
      "a": "Oui, depuis début décembre 2026. Le rapport sur les performances dans l'IA générative affiche les clics et le taux de clics venus des aperçus IA et du mode IA de Google, en plus des impressions. Il se lit par page, par pays et par appareil."
    },
    {
      "q": "Pourquoi mon site a-t-il des impressions dans les aperçus IA mais aucun clic ?",
      "a": "Souvent parce que la réponse de Google suffit au lecteur : il a son information sans venir sur le site. Comparez ce taux à celui de la même page dans le rapport habituel, puis donnez sur la page ce que la réponse ne peut pas donner, comme un devis, un outil ou un exemple."
    },
    {
      "q": "Les données des aperçus IA sont-elles aussi dans le rapport de performances habituel ?",
      "a": "Pour les impressions, oui : Google indique qu'elles restent comprises dans le rapport de performances général. Il ne le précise pas encore pour les clics. Le rapport IA isole donc une part de l'ensemble, ce qui permet de comparer le taux de clics IA d'une page à son taux global."
    },
    {
      "q": "Ce rapport mesure-t-il ChatGPT, Perplexity ou Gemini ?",
      "a": "Non. Il couvre les aperçus IA et le mode IA de la recherche Google ; l'application Gemini n'y est pas comptée. Pour ChatGPT, une entreprise vérifiée peut lire ses statistiques dans le Business Hub. Pour les autres moteurs, il faut poser soi-même ses questions clients et noter les réponses."
    }
  ],
  "related": [
    "mesurer-visibilite-ia",
    "ai-overviews-france",
    "revendiquer-entreprise-chatgpt"
  ],
  "keywords": [
    "clics des aperçus ia",
    "search console aperçus ia",
    "clics aperçus ia search console",
    "rapport ia générative search console",
    "mode ia search console",
    "ctr aperçus ia"
  ]
};

export default article;
