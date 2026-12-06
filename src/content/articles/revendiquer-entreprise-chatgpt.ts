// Article généré depuis _content-staging/revendiquer-entreprise-chatgpt.json par scripts/ingest-content.mjs.
// Édition manuelle possible (ex. ajouter "src" à un bloc screenshot après dépôt
// de l'image dans public/images/conseils/) ; penser à mettre à jour dateModified.
import type { Article } from "@/lib/articles/types";

const article: Article = {
  "slug": "revendiquer-entreprise-chatgpt",
  "category": "referencement-ia",
  "title": "Revendiquer la fiche de votre entreprise dans ChatGPT (Business Hub)",
  "metaTitle": "Business Hub ChatGPT : revendiquer sa fiche en France",
  "metaDescription": "Business Hub ChatGPT : revendiquer la fiche de son entreprise en France. Les étapes, la vérification par le domaine que j'ai suivie, les limites.",
  "datePublished": "2026-11-26",
  "dateModified": "2026-12-06",
  "readingMinutes": 7,
  "excerpt": "Depuis novembre 2026, une entreprise en ligne éligible qui a un site peut revendiquer sa fiche dans ChatGPT, depuis le Business Hub. Je l'ai fait pour MKZ, en France, par le nom de domaine. Voici les étapes et ce que la fiche corrige : elle complète le travail pour [être cité par ChatGPT](/conseils/referencement-ia/etre-cite-par-chatgpt/), elle ne le remplace pas.",
  "tldr": [
    "Le **Business Hub** est l'espace de ChatGPT réservé aux entreprises, ouvert en bêta (version d'essai, qui peut encore changer), sans compte publicitaire.",
    "Deux validations peuvent se suivre : la preuve du lien avec l'entreprise, puis, pour certaines fonctions, la vérification d'identité par Persona, un service tiers.",
    "La fiche corrige l'information, elle ne garantit pas une meilleure visibilité : OpenAI l'écrit dans sa propre aide."
  ],
  "blocks": [
    {
      "type": "p",
      "text": "Revendiquer, c'est déclarer à OpenAI que vous représentez l'entreprise. Vous prenez alors la main sur sa fiche, la page que le lecteur ouvre quand une réponse de ChatGPT la mentionne. Vous la corrigez et vous lisez ses statistiques."
    },
    {
      "type": "h2",
      "id": "qui-peut-revendiquer",
      "text": "Business Hub en France : qui peut revendiquer sa fiche"
    },
    {
      "type": "table",
      "caption": "Ce que le Business Hub ouvre selon votre activité, d'après l'aide d'OpenAI",
      "headers": [
        "Votre activité",
        "Revendiquer sa fiche"
      ],
      "rows": [
        [
          "Commerce ou service en ligne avec un site",
          "Oui, si OpenAI l'accepte après ses contrôles et si la vérification est prise en charge"
        ],
        [
          "Commerce de proximité ou restaurant, hors États-Unis",
          "Parfois : certaines fiches existantes se revendiquent par le téléphone ou le nom de domaine. Créer une fiche locale neuve reste en général impossible"
        ]
      ]
    },
    {
      "type": "p",
      "text": "La France n'est ni nommée ni exclue par OpenAI, qui ne publie pas de liste de pays : l'écran montre les méthodes ouvertes pour votre fiche. Pour un commerce de quartier, la priorité reste la [fiche Google de votre établissement](/conseils/tutoriels/creer-fiche-google-business-profile/)."
    },
    {
      "type": "callout",
      "variant": "astuce",
      "title": "Avant de commencer",
      "items": [
        "Un accès au téléphone de l'entreprise, à son adresse e-mail professionnelle, à sa boutique Shopify, ou à la zone DNS du domaine (le réglage qui dit à Internet où mène votre adresse web).",
        "Une pièce d'identité, les informations d'immatriculation de l'entreprise et un justificatif de votre droit à la représenter : ils peuvent être demandés.",
        "Si vous créez une fiche en passant par Persona, elle est publiée dès l'accord d'OpenAI : préparez d'abord le nom, le site, la catégorie et quelques photos."
      ],
      "text": "Le nom légal, l'adresse et les numéros d'immatriculation ou fiscaux donnés doivent correspondre aux documents officiels de l'entreprise."
    },
    {
      "type": "h2",
      "id": "etapes",
      "text": "Revendiquer votre entreprise : les étapes"
    },
    {
      "type": "p",
      "text": "Les libellés des étapes suivent l'aide d'OpenAI ; ceux de la fiche et des statistiques sont ceux que l'écran m'a affichés en français."
    },
    {
      "type": "ol",
      "items": [
        "**Ouvrez le Business Hub.** Connectez-vous à ChatGPT sur le web, puis allez sur chatgpt.com/business-hub.",
        "**Cherchez votre entreprise par son nom.** Sélectionnez la fiche qui lui correspond. Si elle n'existe pas, une entreprise en ligne éligible peut voir une option pour l'ajouter.",
        "**Prouvez le lien avec l'entreprise.** Choisissez l'une des méthodes affichées : **Téléphone de l'entreprise** (SMS ou appel automatisé, puis **Obtenir un code**), **Adresse e-mail professionnelle**, **Domaine du site web** ou **Boutique Shopify**.",
        "**Attendez la décision d'OpenAI**, envoyée par e-mail. Tant que la demande est en examen, le bouton **Annuler la revendication** reste disponible.",
        "**Faites vérifier votre identité si l'écran le demande.** Certaines modifications de la fiche peuvent exiger Persona (un service de vérification d'identité) : sélectionnez **Vérifier avec Persona**, puis **Continuer vers Persona**, tout de suite ou plus tard. La coche bleue signale qu'OpenAI a vérifié qu'un propriétaire ou un représentant autorisé gère la fiche."
      ]
    },
    {
      "type": "screenshot",
      "src": "/images/conseils/business-hub-liste.webp",
      "width": 1400,
      "height": 304,
      "caption": "La liste Business du Business Hub, avec la fiche de MKZ revendiquée.",
      "alt": "Écran Business de ChatGPT : Gérez la façon dont vos entreprises apparaissent dans ChatGPT, avec la fiche MKZ et son adresse à Dammartin-en-Goële"
    },
    {
      "type": "h3",
      "text": "La méthode du domaine, si le téléphone ou l'e-mail ne conviennent pas"
    },
    {
      "type": "p",
      "text": "Sélectionnez **Domaine du site web** : ChatGPT affiche une ligne de texte (un enregistrement TXT) à ajouter dans la zone DNS de votre domaine. Copiez exactement le type, le nom et la valeur ; chez MKZ, le nom commençait par openai-business-profile. Si un prestataire gère votre domaine, envoyez-lui ces trois éléments."
    },
    {
      "type": "p",
      "text": "Revenez ensuite dans ChatGPT et sélectionnez **Vérifier le domaine**. OpenAI prévient que ce changement peut mettre du temps à apparaître : un échec juste après l'ajout ne veut pas dire que la ligne est fausse. Chez MKZ, la validation est arrivée en quelques minutes. Par prudence, laissez ensuite la ligne en place."
    },
    {
      "type": "h2",
      "id": "corriger-la-fiche",
      "text": "Ce que la fiche entreprise corrige, et ce qu'elle ne change pas"
    },
    {
      "type": "p",
      "text": "Une fois la fiche à vous, ouvrez-la depuis **Business** (**Entreprise** dans l'aide en français). Chez MKZ, le bouton **Edit** (modifier) ouvrait cinq onglets : **À propos**, **Informations de contact**, **Photos**, **Emplacement** et **Horaires**. Les vôtres peuvent différer selon votre activité. Trois réglages se préparent :"
    },
    {
      "type": "ul",
      "items": [
        "**Catégorie d'activité** : dans la liste, prenez celle qui se rapproche du mot que vos clients emploieraient pour vous chercher.",
        "**Informations complémentaires sur votre entreprise** : un champ facultatif que ChatGPT peut partager dans les conversations quand c'est utile ou pertinent, dit l'écran. Il a coupé mon texte à 300 caractères.",
        "**Photos** : la fiche m'en a demandé au moins trois, affichées chez moi en vignettes presque carrées : préparez des images carrées."
      ]
    },
    {
      "type": "p",
      "text": "OpenAI examine les modifications avant de les publier, sans vérifier chaque détail : l'entreprise reste responsable de ce qu'elle déclare. ChatGPT peut aussi s'appuyer sur d'autres sources."
    },
    {
      "type": "p",
      "text": "Imaginez le concierge d'un hôtel à qui vous remettez votre carte de visite officielle. Il aura enfin votre bonne adresse, mais il continuera de recommander le restaurant qu'il préfère. La fiche corrige, elle ne recommande pas."
    },
    {
      "type": "h2",
      "id": "statistiques",
      "text": "Statistiques ChatGPT : ce que disent les mentions, les clics et les thèmes"
    },
    {
      "type": "p",
      "text": "La vue d'ensemble affiche les **Statistiques de la marque**, sur 7 ou 28 jours : les mentions, les vues du profil (les ouvertures de votre fiche), les clics vers votre site et les sujets de découverte (les thèmes des réponses qui mentionnent ou citent votre entreprise). Les questions exactes des utilisateurs ne sont pas transmises aux entreprises."
    },
    {
      "type": "screenshot",
      "src": "/images/conseils/business-hub-vue-ensemble.webp",
      "width": 1400,
      "height": 529,
      "caption": "La vue d'ensemble de la fiche MKZ : les Statistiques de la marque sur 7 ou 28 jours, mentions, vues du profil et clics vers le site, encore vides quelques jours après la revendication.",
      "alt": "Vue d'ensemble de la fiche MKZ dans le Business Hub : cartes Premiers pas, puis Statistiques de la marque avec Mentions, Vues du profil et Clics vers le site web encore vides"
    },
    {
      "type": "ul",
      "items": [
        "**Pour une entreprise en ligne, le compteur ne retient une réponse que si elle fait référence à votre site** : votre nom écrit seul n'est pas compté. Pour un commerce local, il compte les réponses qui affichent l'établissement.",
        "**Un compteur vide ne veut pas dire zéro** : activité encore trop faible, collecte en cours ou rapport indisponible. Le jour de la revendication, ceux de MKZ affichaient tous **Indisponible**.",
        "**Accès au site web** affichait **Accès confirmé** chez MKZ. Si le vôtre demande une confirmation, vérifiez l'adresse du site sur la fiche, puis terminez la vérification proposée.",
        "Rien, dans ces statistiques, ne montre quels concurrents ChatGPT cite à votre place."
      ]
    },
    {
      "type": "p",
      "text": "Pour le savoir, il faut poser vos questions clients aux moteurs, comme dans le [protocole pour mesurer si les IA parlent de vous](/conseils/referencement-ia/mesurer-visibilite-ia/). On mesure, on ne suppose pas."
    },
    {
      "type": "cta",
      "title": "Vérifier ce que les IA peuvent lire sur votre site",
      "text": "L'audit gratuit relève en une minute si les robots des IA ont accès à votre site et si vos informations sont lisibles, avant même de toucher à la fiche.",
      "button": "Lancer l'audit gratuit",
      "href": "/audit-seo/"
    },
    {
      "type": "h2",
      "id": "checklist",
      "text": "Fiche ChatGPT : la checklist avant de fermer l'onglet"
    },
    {
      "type": "callout",
      "variant": "retenir",
      "title": "Votre fiche est en ordre si",
      "items": [
        "Votre fiche apparaît dans l'onglet Business, sans vérification en attente.",
        "Le nom, le site et la description sont identiques à ceux de votre site et de votre fiche Google.",
        "Si un prestataire vous aide, il a son propre accès, ajouté depuis le Business Hub."
      ],
      "text": "Les statistiques couvrent 7 ou 28 jours : elles se lisent après quelques semaines, pas le lendemain."
    },
    {
      "type": "h2",
      "id": "besoin-d-aide",
      "text": "Vérification bloquée ou démarche à confier"
    },
    {
      "type": "p",
      "text": "Si la vérification bloque, ou si vous préférez confier la démarche, [écrivez-moi depuis la page contact](/contact/). Je vous dirai aussi si la fiche est prioritaire pour vous, ou si le travail est d'abord sur votre site."
    },
    {
      "type": "h2",
      "id": "sources",
      "text": "Sources"
    },
    {
      "type": "ul",
      "items": [
        "OpenAI, [Introducing Businesses in ChatGPT](https://openai.com/index/introducing-businesses-chatgpt/), annonce du 10 novembre 2026, mise à jour le 19 novembre 2026, consultée le 26 novembre 2026.",
        "OpenAI, [Businesses in ChatGPT](https://openai.com/business/businesses-in-chatgpt/), page produit et FAQ, consultée le 26 novembre 2026.",
        "OpenAI, [Configurer votre entreprise sur ChatGPT](https://help.openai.com/fr-fr/articles/20001635-setting-up-your-business-on-chatgpt), aide officielle traduite automatiquement, consultée le 26 novembre 2026, et sa [version anglaise](https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt), plus récente, relue le 3 décembre 2026.",
        "OpenAI, [Politique Businesses in ChatGPT](https://openai.com/policies/businesses-in-chatgpt/), mise à jour le 10 novembre 2026, consultée le 17 novembre 2026.",
        "Ce que j'ai fait moi-même : la revendication de la fiche de MKZ par le nom de domaine et le relevé de ses écrans, le 3 décembre 2026."
      ]
    }
  ],
  "faq": [
    {
      "q": "Le Business Hub de ChatGPT est-il disponible en France ?",
      "a": "Oui pour une entreprise en ligne éligible : OpenAI l'a ouvert en novembre 2026 hors des États-Unis, sans publier de liste de pays. Certaines fiches de commerces ou de restaurants s'y revendiquent aussi par le téléphone ou le nom de domaine. J'ai revendiqué celle de MKZ depuis la France."
    },
    {
      "q": "Revendiquer sa fiche fait-il monter son entreprise dans les réponses de ChatGPT ?",
      "a": "Non. OpenAI écrit que la revendication ne garantit pas une meilleure visibilité et ne donne aucun contrôle direct sur les recommandations indépendantes de ChatGPT. Elle sert à corriger les informations et à lire les statistiques. Pour être cité, le travail porte sur votre site et sur ce que d'autres sources disent de vous."
    },
    {
      "q": "Faut-il acheter de la publicité pour revendiquer son entreprise dans ChatGPT ?",
      "a": "Non. L'aide d'OpenAI précise qu'il ne faut ni compte publicitaire ni contrat payant pour revendiquer une entreprise éligible. Revendiquer et faire de la publicité sont deux démarches distinctes, et la publicité n'influence pas les réponses indépendantes de ChatGPT."
    },
    {
      "q": "Que faire si quelqu'un a déjà revendiqué la fiche de mon entreprise ?",
      "a": "Si c'est un collègue ou votre prestataire, demandez-lui de vous ajouter à la fiche. Sinon, ouvrez la fiche, sélectionnez le menu à trois points, puis Contester la propriété si l'option est proposée, et suivez les instructions : Persona vérifie que vous êtes habilité à représenter l'entreprise."
    },
    {
      "q": "Un prestataire peut-il gérer la fiche ChatGPT à ma place ?",
      "a": "Oui, si vous lui donnez accès. La personne qui a revendiqué l'entreprise peut ajouter des collègues et un prestataire depuis le Business Hub, chacun avec son propre compte ChatGPT. OpenAI demande de ne jamais transférer une invitation personnelle pour donner cet accès."
    }
  ],
  "related": [
    "mesurer-visibilite-ia",
    "autoriser-robots-ia",
    "llms-txt-a-quoi-ca-sert"
  ],
  "keywords": [
    "business hub chatgpt",
    "fiche entreprise chatgpt",
    "revendiquer entreprise chatgpt",
    "chatgpt business hub france",
    "statistiques chatgpt entreprise"
  ]
};

export default article;
