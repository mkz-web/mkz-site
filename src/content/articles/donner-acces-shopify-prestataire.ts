// Article généré depuis _content-staging/donner-acces-shopify-prestataire.json par scripts/ingest-content.mjs.
// Édition manuelle possible (ex. ajouter "src" à un bloc screenshot après dépôt
// de l'image dans public/images/conseils/) ; penser à mettre à jour dateModified.
import type { Article } from "@/lib/articles/types";

const article: Article = {
  "slug": "donner-acces-shopify-prestataire",
  "category": "tutoriels",
  "title": "Donner accès à sa boutique Shopify à un prestataire : le tutoriel",
  "metaTitle": "Donner accès à Shopify à un prestataire : le tutoriel",
  "metaDescription": "Un prestataire vous demande un code collaborateur Shopify ? Où le trouver, quoi envoyer, quelles autorisations accepter, et comment retirer l'accès ensuite.",
  "datePublished": "2026-12-17",
  "dateModified": "2026-12-17",
  "readingMinutes": 5,
  "excerpt": "Votre prestataire vous demande un « code collaborateur » ? C'est la bonne façon d'entrer dans votre boutique Shopify : **il fait la demande, vous acceptez**. Où trouver le code, quoi autoriser, et comment refermer l'accès.",
  "tldr": [
    "Sur Shopify, c'est le prestataire qui demande l'accès. Vous lui envoyez un code à 4 chiffres, puis vous acceptez sa demande.",
    "Le code se trouve dans Paramètres, Utilisateurs, Sécurité. Envoyez avec lui l'adresse de la boutique en .myshopify.com.",
    "Pour du référencement, il a besoin des produits, des contenus, du thème et des statistiques. Pas des finances, des commandes ni des clients.",
    "En fin de mission, supprimez son compte collaborateur, et changez le code si ce n'est pas déjà fait."
  ],
  "blocks": [
    {
      "type": "p",
      "text": "Pour **donner accès à votre boutique Shopify à un prestataire**, envoyez-lui votre code collaborateur : Paramètres, Utilisateurs, Sécurité. Il s'en sert pour vous envoyer une demande d'accès, et vous l'acceptez. Il travaille avec son propre compte, sans connaître votre mot de passe. [Les étapes en images sont ici](#donner-acces)."
    },
    {
      "type": "p",
      "text": "Que vous lui confiiez la [création de la boutique](/creation-site-internet/) ou son référencement, c'est comme un interphone d'immeuble : le code permet de sonner, mais c'est encore vous qui ouvrez la porte."
    },
    {
      "type": "h2",
      "id": "pourquoi-collaborateur",
      "text": "Pourquoi un compte collaborateur plutôt que votre mot de passe"
    },
    {
      "type": "p",
      "text": "Votre compte de propriétaire ouvre tout : les versements, vos coordonnées bancaires, la facturation. Shopify ne permet pas de le limiter. Donner ce mot de passe, c'est donner la caisse avec les clés du magasin."
    },
    {
      "type": "p",
      "text": "Chez Shopify, un « collaborateur » n'est pas un salarié : c'est un freelance ou une agence, inscrit chez eux comme partenaire, que vous laissez entrer dans votre boutique. Son compte n'entre pas dans la limite d'utilisateurs de votre forfait. C'est utile en forfait Basic, qui ne comprend aucun compte d'employé pour l'administration."
    },
    {
      "type": "callout",
      "variant": "attention",
      "title": "Votre prestataire n'a pas de compte partenaire ?",
      "text": "Il ne pourra pas envoyer la demande. L'inscription chez Shopify est à faire de son côté : ce n'est pas une raison pour lui donner votre mot de passe en attendant. Shopify lui demande aussi de prouver son identité : prévoyez un délai."
    },
    {
      "type": "h2",
      "id": "donner-acces",
      "text": "Comment donner accès à votre boutique Shopify"
    },
    {
      "type": "p",
      "text": "Connectez-vous avec le compte **propriétaire** de la boutique, ou avec un compte qui a le rôle Administrateur. Vous avez plusieurs boutiques réunies dans une organisation Shopify ? Prenez le compte du propriétaire de l'organisation : c'est lui qui peut relire et accepter les autorisations demandées."
    },
    {
      "type": "h3",
      "id": "etape-1",
      "text": "Étape 1 : ouvrez la page Sécurité"
    },
    {
      "type": "p",
      "text": "Sur un ordinateur, ouvrez l'administration de votre boutique (admin.shopify.com) et cliquez sur **Paramètres**, en bas à gauche. Puis sur **Utilisateurs** (1) et sur **Sécurité** (2). Dans certaines boutiques, l'entrée s'appelle **Utilisateurs et autorisations** : c'est la même."
    },
    {
      "type": "screenshot",
      "caption": "Dans les paramètres : Utilisateurs (1), puis Sécurité (2).",
      "alt": "Menu des paramètres de Shopify, les entrées Utilisateurs et Sécurité encadrées en orange et numérotées 1 et 2.",
      "src": "/images/conseils/shopify-menu-securite.webp",
      "width": 443,
      "height": 202,
      "maxWidth": 222
    },
    {
      "type": "h3",
      "id": "etape-2",
      "text": "Étape 2 : copiez le code collaborateur"
    },
    {
      "type": "p",
      "text": "Descendez jusqu'à la rubrique **Collaborateurs**. Cliquez sur le code à 4 chiffres : il est copié. À lui seul, il n'ouvre rien, il permet seulement de vous envoyer une demande. Ne touchez pas à la corbeille, juste à côté."
    },
    {
      "type": "screenshot",
      "caption": "Le code à copier, dans une boutique d'essai. Le vôtre sera différent.",
      "alt": "Rubrique Collaborateurs de la page Sécurité de Shopify, le code à 4 chiffres encadré en orange à côté du bouton Générer un nouveau code.",
      "src": "/images/conseils/shopify-code-collaborateur.webp",
      "width": 870,
      "height": 606,
      "maxWidth": 435
    },
    {
      "type": "h3",
      "id": "etape-3",
      "text": "Étape 3 : relevez l'adresse en .myshopify.com"
    },
    {
      "type": "p",
      "text": "Toujours dans les paramètres, ouvrez **Domaines**. Copiez l'adresse qui finit par **.myshopify.com**, même si l'étiquette « Principal » est sur une autre ligne. Elle ne vous dit peut-être rien : vos clients, eux, voient votre nom de domaine. Mais c'est elle que Shopify demande à votre prestataire."
    },
    {
      "type": "screenshot",
      "caption": "L'adresse en .myshopify.com, dans Domaines.",
      "alt": "Page Domaines de Shopify, l'adresse de la boutique d'essai finissant par .myshopify.com encadrée en orange.",
      "src": "/images/conseils/shopify-adresse-myshopify.webp",
      "width": 676,
      "height": 163,
      "maxWidth": 338
    },
    {
      "type": "p",
      "text": "Envoyez les deux à votre prestataire, le code et l'adresse. Rien d'autre."
    },
    {
      "type": "h3",
      "id": "etape-4",
      "text": "Étape 4 : relisez sa demande et acceptez-la"
    },
    {
      "type": "p",
      "text": "Votre prestataire envoie sa demande de son côté. Vous recevez alors un e-mail, et une notification à l'accueil de votre administration. Retournez dans **Paramètres**, **Utilisateurs**, et cliquez sur le statut **Demandes** :"
    },
    {
      "type": "ol",
      "items": [
        "**Ouvrez la demande** et vérifiez que c'est bien votre prestataire. Shopify peut afficher depuis quand il est partenaire et le pays d'où part la demande, mais cela ne prouve pas son identité. Au moindre doute, appelez-le.",
        "**Relisez les autorisations** dans la rubrique Rôles. Shopify y a créé un rôle qui porte le nom du prestataire et celui de votre boutique : ouvrez-le, et retirez ce qui ne sert pas à sa mission.",
        "**Cliquez sur « Accepter la demande »**, puis prévenez-le. Vous pouvez ensuite générer un nouveau code dans Sécurité : il n'a plus besoin de l'ancien."
      ]
    },
    {
      "type": "callout",
      "variant": "attention",
      "title": "Ne refusez pas la demande pour la corriger",
      "text": "Après un refus, votre prestataire doit passer par l'assistance de Shopify avant de pouvoir vous en envoyer une autre. S'il y a trop d'autorisations, retirez-les, puis acceptez. Une demande que vous n'attendiez pas ? Là, ne l'acceptez pas."
    },
    {
      "type": "cta",
      "title": "Bloqué à une étape ?",
      "text": "Décrivez-moi ce que vous voyez à l'écran, je vous dis où cliquer.",
      "button": "Me contacter",
      "href": "/contact/"
    },
    {
      "type": "h2",
      "id": "autorisations",
      "text": "Quelles autorisations accepter, et lesquelles refuser"
    },
    {
      "type": "p",
      "text": "Tout dépend de la mission. Voici mon conseil pour un travail de référencement ou de contenu. Une création de boutique en demande davantage."
    },
    {
      "type": "table",
      "caption": "Les autorisations Shopify pour une mission de référencement.",
      "headers": [
        "Autorisation",
        "À accepter ?",
        "Pourquoi"
      ],
      "rows": [
        [
          "Produits : afficher, créer et modifier",
          "Oui",
          "Corriger les titres, les descriptions et les images. Modifier les prix est une autorisation à part"
        ],
        [
          "Contenu : menus et fichiers",
          "Oui",
          "Relier les pages entre elles, ajouter des images"
        ],
        [
          "Boutique en ligne : thèmes, articles et pages",
          "Oui",
          "Corriger ce que Google lit sur vos pages. Demandez-lui de travailler sur une copie du thème"
        ],
        [
          "Analyses de données",
          "Oui",
          "Voir ce que le travail rapporte. Il verra aussi vos chiffres de vente"
        ],
        [
          "Applis et canaux",
          "Au cas par cas",
          "Laissez « Approuver les montants facturés pour les applis » décoché : il ne pourra pas installer d'appli payante sans vous"
        ],
        [
          "Commandes et Clients",
          "Non, sauf raison claire",
          "Ce sont les données personnelles de vos acheteurs"
        ],
        [
          "Paramètres de la boutique",
          "Non, sauf raison claire",
          "Livraison, taxes, nom de domaine : un mauvais réglage se paie vite"
        ],
        [
          "Finance",
          "Non",
          "Versements, comptes bancaires, forfait, factures : c'est chez vous"
        ]
      ]
    },
    {
      "type": "p",
      "text": "Il a vraiment besoin des commandes ou des clients ? Le RGPD, la loi européenne sur les données personnelles, demande alors un contrat écrit : la [CNIL dit ce qu'il doit contenir](https://www.cnil.fr/fr/securite-gerer-la-sous-traitance)."
    },
    {
      "type": "h2",
      "id": "retirer-acces",
      "text": "Fin de mission : retirer l'accès"
    },
    {
      "type": "ol",
      "items": [
        "**Ouvrez Paramètres, Utilisateurs**, et cliquez sur le nom du prestataire.",
        "**Supprimez son compte collaborateur** : par le menu Actions, puis Supprimer, ou dans la rubrique Supprimer le compte collaborateur de sa fiche, selon votre boutique. Une fenêtre s'ouvre : cliquez encore sur Supprimer. C'est définitif : pour revenir, il devra refaire une demande.",
        "**Retournez dans Sécurité** et cliquez sur Générer un nouveau code, si ce n'est pas déjà fait. L'ancien ne marche plus."
      ]
    },
    {
      "type": "p",
      "text": "Si vous oubliez, Shopify coupe l'accès d'un collaborateur qui ne s'est pas connecté depuis 90 jours. Ne comptez pas dessus : tant qu'il se connecte, son accès reste ouvert."
    },
    {
      "type": "p",
      "text": "Pensez aussi aux autres accès que vous lui avez donnés : la [Search Console](/conseils/tutoriels/donner-acces-search-console/) et la [fiche Google](/conseils/tutoriels/donner-acces-fiche-google/)."
    },
    {
      "type": "h2",
      "id": "checklist",
      "text": "La checklist avant de confier votre boutique"
    },
    {
      "type": "callout",
      "variant": "retenir",
      "title": "Votre boutique Shopify est confiée proprement si :",
      "items": [
        "le compte propriétaire est à votre nom, et vous seul en avez le mot de passe ;",
        "le prestataire a son propre compte collaborateur ;",
        "ses autorisations correspondent à sa mission, sans les versements ni la facturation ;",
        "vous savez quelles applis il installe, et ce qu'elles coûtent ;",
        "la date de fin de mission est notée."
      ]
    },
    {
      "type": "h2",
      "id": "sources",
      "text": "Sources"
    },
    {
      "type": "ul",
      "items": [
        "Aide de Shopify : [Comptes collaborateurs](https://help.shopify.com/fr/manual/your-account/users/security/collaborator-accounts), [nombre d'utilisateurs par forfait](https://help.shopify.com/fr/manual/your-account/users/users-plan-requirements), [détail des autorisations (en anglais)](https://help.shopify.com/en/manual/your-account/users/roles/permissions/store-permissions).",
        "CNIL : [Gérer la sous-traitance](https://www.cnil.fr/fr/securite-gerer-la-sous-traitance).",
        "Étapes 1 à 3 et nouveau code : faits dans une boutique d'essai. Acceptation de la demande et suppression du compte : d'après l'aide de Shopify, non essayées."
      ]
    },
    {
      "type": "cta",
      "title": "Votre prestataire a ses accès. Et votre boutique, on la trouve ?",
      "text": "L'audit gratuit mesure votre site en une minute, sans inscription.",
      "button": "Tester mon site",
      "href": "/audit-seo/"
    }
  ],
  "faq": [
    {
      "q": "Où trouver le code collaborateur Shopify ?",
      "a": "Dans l'administration de votre boutique, ouvrez Paramètres, puis Utilisateurs (ou Utilisateurs et autorisations), puis Sécurité. Le code à 4 chiffres est dans la rubrique Collaborateurs, en bas de page. Cliquez dessus pour le copier."
    },
    {
      "q": "Un collaborateur Shopify compte-t-il dans mon forfait ?",
      "a": "Non. Les comptes collaborateurs n'entrent pas dans la limite d'utilisateurs, quel que soit le forfait. En forfait Basic, c'est même la seule façon de faire entrer un freelance dans l'administration sans partager votre compte de propriétaire."
    },
    {
      "q": "Est-ce risqué de donner son code collaborateur Shopify ?",
      "a": "Peu : le code sert seulement à vous envoyer une demande, que vous acceptez ou non. Donnez-le tout de même à une seule personne à la fois, et générez-en un nouveau une fois la demande acceptée."
    }
  ],
  "related": [
    "deleguer-wordpress-prestataire",
    "deleguer-webflow-freelance",
    "ajouter-prestataire-ovh"
  ],
  "keywords": [
    "donner accès shopify",
    "code collaborateur shopify",
    "collaborateur shopify",
    "prestataire shopify",
    "freelance shopify"
  ]
};

export default article;
