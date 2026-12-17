// Article généré depuis _content-staging/donner-acces-search-console.json par scripts/ingest-content.mjs.
// Édition manuelle possible (ex. ajouter "src" à un bloc screenshot après dépôt
// de l'image dans public/images/conseils/) ; penser à mettre à jour dateModified.
import type { Article } from "@/lib/articles/types";

const article: Article = {
  "slug": "donner-acces-search-console",
  "category": "tutoriels",
  "title": "Search Console : donner accès à un prestataire sans perdre la main",
  "metaTitle": "Donner accès à Google Search Console : le tutoriel",
  "metaDescription": "Ajoutez un prestataire à votre Google Search Console sans donner votre mot de passe : quel rôle choisir, les étapes en images, et comment retirer l'accès.",
  "datePublished": "2026-11-12",
  "dateModified": "2026-12-16",
  "readingMinutes": 6,
  "excerpt": "Votre prestataire vous demande l'accès à votre Search Console ? Ajoutez-le comme **utilisateur**, avec son propre compte Google, et gardez le rôle de propriétaire. Le bon niveau d'accès, les étapes en images, et ce qu'il faut vérifier quand la mission s'arrête.",
  "tldr": [
    "Pour donner accès à Google Search Console : Paramètres, Utilisateurs et autorisations, Ajouter un utilisateur, puis l'adresse du compte Google du prestataire et son autorisation.",
    "Accès total convient à un suivi de référencement, Accès limité à un simple diagnostic. Le rôle Propriétaire reste à l'entreprise.",
    "Seul un propriétaire peut ajouter ou retirer des utilisateurs.",
    "Sans aucun propriétaire confirmé, plus personne n'accède aux données : validez la propriété avec votre propre compte."
  ],
  "blocks": [
    {
      "type": "p",
      "text": "Pour **donner accès à votre Search Console** à un prestataire, ouvrez Paramètres, puis Utilisateurs et autorisations, et cliquez sur Ajouter un utilisateur. Saisissez l'adresse de son compte Google, choisissez **Accès total** ou **Accès limité**, puis cliquez sur Ajouter. Votre mot de passe ne sort pas de chez vous. Pressé ? [Les étapes en images sont ici](#ajouter-un-utilisateur)."
    },
    {
      "type": "p",
      "text": "La [Search Console](/conseils/tutoriels/connecter-site-google-search-console/), c'est comme un carnet d'entretien pour votre site : on y lit les recherches qui vous amènent des visiteurs, les pages que Google a retenues, celles qui posent problème. Un garagiste a besoin de lire ce carnet et d'y écrire. La carte grise, elle, reste à votre nom."
    },
    {
      "type": "h2",
      "id": "quel-role",
      "text": "Accès total, accès limité ou propriétaire : que choisir ?"
    },
    {
      "type": "p",
      "text": "La Search Console propose trois niveaux. Choisissez selon la mission :"
    },
    {
      "type": "table",
      "caption": "Quel niveau d'accès donner dans la Search Console, selon la mission.",
      "headers": [
        "Niveau",
        "Pour qui",
        "Ce qu'il permet"
      ],
      "rows": [
        [
          "Accès limité",
          "Un devis, un diagnostic, un second avis",
          "Consulter la plupart des données, sans agir"
        ],
        [
          "Accès total",
          "Un suivi ou une mission de référencement",
          "Voir toutes les données, demander l'indexation d'une page, faire vérifier une correction"
        ],
        [
          "Propriétaire",
          "Votre entreprise, jamais le prestataire",
          "Tout le reste : gérer les accès, relier Google Analytics, déclarer un changement de nom de domaine"
        ]
      ]
    },
    {
      "type": "screenshot",
      "caption": "Les trois niveaux à l'écran. Accès total est sélectionné d'office.",
      "alt": "Fenêtre Ajouter un utilisateur de la Search Console, la liste ouverte sur Propriétaire, Accès total et Accès limité, Accès total encadré en orange.",
      "src": "/images/conseils/gsc-roles-utilisateur.webp",
      "width": 979,
      "height": 516,
      "maxWidth": 490
    },
    {
      "type": "p",
      "text": "L'accès total n'est pas anodin : d'après le tableau des autorisations de Google, il permet aussi de masquer des pages dans les résultats pendant environ six mois, une seule ou tout un dossier du site. C'est utile quand un document interne s'est retrouvé en ligne par erreur. C'est aussi une bonne raison de retirer l'accès dès que la mission s'arrête."
    },
    {
      "type": "callout",
      "variant": "attention",
      "title": "« J'ai besoin d'être propriétaire » : demandez pourquoi",
      "text": "Un propriétaire peut ajouter et retirer d'autres personnes, propriétaires compris. Pour un suivi courant, l'accès total suffit. S'il faut relier Google Analytics ou déclarer un changement de nom de domaine, faites le geste vous-même, avec votre prestataire en partage d'écran : il vous guide, et les clés restent chez vous."
    },
    {
      "type": "h2",
      "id": "ajouter-un-utilisateur",
      "text": "Comment ajouter un utilisateur dans la Search Console"
    },
    {
      "type": "p",
      "text": "Demandez d'abord au prestataire l'adresse de son **compte Google** : ce n'est pas forcément celle de ses mails, et une adresse de groupe est refusée. Pas encore de Search Console ? [Créez-la à votre nom](/conseils/tutoriels/connecter-site-google-search-console/), puis revenez ici."
    },
    {
      "type": "h3",
      "id": "etape-1",
      "text": "Étape 1 : ouvrez les Paramètres"
    },
    {
      "type": "p",
      "text": "Sur [search.google.com/search-console](https://search.google.com/search-console), choisissez votre site en haut à gauche. S'il apparaît deux fois, prenez la ligne sans « https:// » : elle couvre tout le site. S'il n'apparaît pas, essayez vos autres comptes Google, puis voyez [la reprise en main](#reprendre-la-main). Descendez ensuite tout en bas du menu et cliquez sur **Paramètres**."
    },
    {
      "type": "screenshot",
      "caption": "Paramètres, en bas du menu de gauche.",
      "alt": "Bas du menu de gauche de la Search Console, l'entrée Paramètres encadrée en orange sous Liens et Réussites.",
      "src": "/images/conseils/gsc-menu-parametres.webp",
      "width": 462,
      "height": 334,
      "maxWidth": 260
    },
    {
      "type": "h3",
      "id": "etape-2",
      "text": "Étape 2 : vérifiez que vous êtes propriétaire"
    },
    {
      "type": "p",
      "text": "La première ligne donne votre statut. Si elle dit **Vous êtes un propriétaire confirmé** (1), cliquez sur **Utilisateurs et autorisations** (2). Si vous êtes propriétaire sans être confirmé, quelqu'un vous a nommé : continuez, puis [validez la propriété vous-même](#reprendre-la-main) pour ne plus dépendre de lui. Et si la page des utilisateurs ne s'ouvre pas, vous n'êtes pas propriétaire : la reprise en main est faite pour vous."
    },
    {
      "type": "screenshot",
      "caption": "Votre statut (1), puis la page des utilisateurs (2).",
      "alt": "Paramètres généraux de la Search Console, les lignes Validation de la propriété et Utilisateurs et autorisations encadrées en orange et numérotées 1 et 2.",
      "src": "/images/conseils/gsc-parametres-utilisateurs.webp",
      "width": 952,
      "height": 398,
      "maxWidth": 476
    },
    {
      "type": "h3",
      "id": "etape-3",
      "text": "Étape 3 : cliquez sur « Ajouter un utilisateur »"
    },
    {
      "type": "screenshot",
      "caption": "Le bouton bleu, en haut de la page Utilisateurs et autorisations.",
      "alt": "Page Utilisateurs et autorisations de la Search Console, le bouton bleu Ajouter un utilisateur encadré en orange.",
      "src": "/images/conseils/gsc-ajouter-utilisateur.webp",
      "width": 990,
      "height": 332,
      "maxWidth": 495
    },
    {
      "type": "h3",
      "id": "etape-4",
      "text": "Étape 4 : saisissez l'adresse et choisissez l'autorisation"
    },
    {
      "type": "ol",
      "items": [
        "**Adresse e-mail** (1) : celle du compte Google du prestataire.",
        "**Autorisation** (2) : Accès total pour un suivi, Accès limité pour un diagnostic.",
        "**Ajouter** (3) : l'accès est ouvert."
      ]
    },
    {
      "type": "screenshot",
      "caption": "L'adresse (1), l'autorisation (2), et Ajouter (3). L'adresse est fictive.",
      "alt": "Fenêtre Ajouter un utilisateur de la Search Console, les champs Adresse e-mail et Autorisation et le bouton Ajouter encadrés en orange et numérotés 1, 2 et 3.",
      "src": "/images/conseils/gsc-formulaire-utilisateur.webp",
      "width": 979,
      "height": 516,
      "maxWidth": 490
    },
    {
      "type": "p",
      "text": "Le prestataire n'a rien à accepter : il ouvre la Search Console avec son compte et choisit votre site dans la liste. Prévenez-le, et demandez-lui de confirmer qu'il le voit."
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
      "id": "retirer-acces",
      "text": "Fin de mission : retirer l'accès"
    },
    {
      "type": "p",
      "text": "Retournez dans **Utilisateurs et autorisations**. Au bout de la ligne du prestataire, ouvrez le menu à trois points, puis **Supprimer l'accès**. Le même menu permet de **modifier les autorisations**, par exemple pour passer d'un accès total à un accès limité. Seule exception : un propriétaire confirmé ne se rétrograde pas, il se retire."
    },
    {
      "type": "p",
      "text": "S'il était propriétaire confirmé (la mention « Vérification effectuée avec succès » figure sous son rôle), le retirer de la liste ne suffit pas. Google lui a donné un jeton, une sorte de badge personnel posé sur votre site ou dans les réglages de votre nom de domaine. Tant que ce badge est en place, il peut revenir."
    },
    {
      "type": "p",
      "text": "Le bouton **Jetons de propriété inutilisés**, en haut de la même page, montre ceux qui restent et comment les supprimer. S'il s'était validé par Google Analytics ou Tag Manager, c'est son accès à ces outils qu'il faut retirer."
    },
    {
      "type": "callout",
      "variant": "attention",
      "title": "Vérifiez à qui est le jeton avant de le supprimer",
      "text": "Supprimez celui du prestataire, jamais le vôtre : si le vôtre disparaît, votre accès finit par tomber. Vérifiez aussi qu'il ne sert pas à d'autres services de Google, comme Merchant Center ou Google Workspace."
    },
    {
      "type": "p",
      "text": "Profitez-en pour faire le tour des autres accès de la mission : la [fiche Google](/conseils/tutoriels/donner-acces-fiche-google/), l'[administration de votre site WordPress](/conseils/tutoriels/deleguer-wordpress-prestataire/) ou de votre [boutique Shopify](/conseils/tutoriels/donner-acces-shopify-prestataire/), l'[hébergement](/conseils/tutoriels/ajouter-prestataire-ovh/)."
    },
    {
      "type": "h2",
      "id": "reprendre-la-main",
      "text": "Votre prestataire a créé la Search Console : reprendre la main"
    },
    {
      "type": "p",
      "text": "Ce n'est pas forcément malveillant : il a installé l'outil avec son compte, et personne n'a pensé au vôtre. Le risque vient plus tard. S'il est le seul propriétaire confirmé et que sa validation disparaît, plus personne n'accède aux données au bout d'un moment, vous compris, tant que quelqu'un ne valide pas de nouveau le site."
    },
    {
      "type": "ol",
      "items": [
        "Demandez-lui de vous ajouter comme **Propriétaire**, avec les étapes ci-dessus.",
        "**Validez la propriété avec votre propre compte** : Paramètres, Validation de la propriété, puis l'une des méthodes de [l'étape 2 de ce tutoriel](/conseils/tutoriels/connecter-site-google-search-console/). Si votre site s'affiche sans « https:// », seul l'enregistrement DNS fonctionne (une ligne à coller dans les réglages de votre nom de domaine). Ajoutez votre code à côté du sien, sans l'écraser.",
        "**Retirez son accès de propriétaire**, jeton compris. Si la mission continue, rajoutez-le en accès total."
      ]
    },
    {
      "type": "p",
      "text": "Il ne répond plus ? Si vous avez la main sur votre nom de domaine, vous pouvez vous passer de lui. Ajoutez votre site avec votre compte, choisissez le type **Domaine**, celui qui couvre tout le site, et validez-le par l'enregistrement DNS, [méthode 3 du même tutoriel](/conseils/tutoriels/connecter-site-google-search-console/). Vous voilà propriétaire. Retirez-le ensuite dans Utilisateurs et autorisations."
    },
    {
      "type": "p",
      "text": "Il n'y figure pas ? Il avait sans doute déclaré l'adresse exacte du site : ajoutez-la aussi, en **Préfixe d'URL**. Elle se valide toute seule, et vous l'y retirez. Si c'est le nom de domaine qui est à son compte, commencez par là : c'est lui qui prouve que le site est à vous."
    },
    {
      "type": "h2",
      "id": "checklist",
      "text": "La checklist avant de fermer l'onglet"
    },
    {
      "type": "callout",
      "variant": "retenir",
      "title": "Votre Search Console est déléguée proprement si :",
      "items": [
        "vous êtes propriétaire confirmé, avec votre propre compte Google ;",
        "le prestataire a son propre accès, total ou limité selon la mission ;",
        "il vous a confirmé qu'il voit votre site dans sa liste ;",
        "la fin de mission est notée quelque part, avec les accès à retirer."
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
        "Aide Search Console : [Gérer les propriétaires, les utilisateurs et les autorisations](https://support.google.com/webmasters/answer/7687615?hl=fr), [Valider la propriété de votre site](https://support.google.com/webmasters/answer/9008080?hl=fr), [Ajouter une propriété](https://support.google.com/webmasters/answer/34592?hl=fr), [Outil de suppression](https://support.google.com/webmasters/answer/9689846?hl=fr).",
        "Google Search Central : [Demander à Google d'explorer à nouveau vos URL](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=fr).",
        "Parcours et boutons de l'ajout (étapes 1 à 4) : vérifiés sur la Search Console de MKZ, sans ajouter d'utilisateur. Le retrait d'un accès et la reprise en main suivent l'aide de Google et n'ont pas été rejoués. L'aide écrit « accès complet » et « Supprimer l'utilisateur » là où l'écran affiche « Accès total » et « Supprimer l'accès » : l'article reprend les mots de l'écran. Pour masquer une page, l'aide se contredit : le tableau des autorisations l'ouvre à l'accès total, la page de l'outil le réserve aux propriétaires."
      ]
    },
    {
      "type": "cta",
      "title": "Vos chiffres Google, lus avec vous",
      "text": "Trente minutes au téléphone pour regarder ce que votre Search Console dit de votre site, sans engagement.",
      "button": "Réserver un appel",
      "href": "https://calendly.com/mkz-consulting/30min"
    }
  ],
  "faq": [
    {
      "q": "Comment ajouter un utilisateur dans la Search Console ?",
      "a": "Ouvrez Paramètres, puis Utilisateurs et autorisations, et cliquez sur Ajouter un utilisateur. Saisissez l'adresse du compte Google de la personne, choisissez Accès total ou Accès limité, puis Ajouter. Il faut être propriétaire de la Search Console pour le faire."
    },
    {
      "q": "Quelle différence entre accès total et accès limité ?",
      "a": "L'accès limité permet de consulter la plupart des données, sans agir. L'accès total montre toutes les données et permet certaines actions, comme demander l'indexation d'une page ou masquer temporairement des pages dans Google. Aucun des deux ne permet d'ajouter ou de retirer des utilisateurs."
    },
    {
      "q": "Comment récupérer une Search Console créée par un ancien prestataire ?",
      "a": "Ajoutez votre site avec votre propre compte Google, en type Domaine, et validez-le par un enregistrement DNS, une ligne à coller dans les réglages de votre nom de domaine. Vous devenez propriétaire sans son accord. Retirez ensuite l'ancien prestataire dans Utilisateurs et autorisations, puis supprimez son jeton de validation, sans quoi il pourrait revenir."
    }
  ],
  "related": [
    "connecter-site-google-search-console",
    "donner-acces-fiche-google",
    "audit-seo"
  ],
  "keywords": [
    "donner accès google search console",
    "ajouter utilisateur google search console",
    "partager accès search console",
    "propriétaire search console",
    "accès total accès limité search console",
    "récupérer accès search console"
  ]
};

export default article;
