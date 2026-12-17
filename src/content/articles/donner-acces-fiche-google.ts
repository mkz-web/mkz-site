// Article généré depuis _content-staging/donner-acces-fiche-google.json par scripts/ingest-content.mjs.
// Édition manuelle possible (ex. ajouter "src" à un bloc screenshot après dépôt
// de l'image dans public/images/conseils/) ; penser à mettre à jour dateModified.
import type { Article } from "@/lib/articles/types";

const article: Article = {
  "slug": "donner-acces-fiche-google",
  "category": "tutoriels",
  "title": "Donner accès à sa fiche Google à un prestataire : le tutoriel",
  "metaTitle": "Ajouter un administrateur à sa fiche Google : le tutoriel",
  "metaDescription": "Donnez accès à votre fiche Google à un prestataire sans votre mot de passe : quel rôle choisir, le tutoriel écran par écran, et comment reprendre la main.",
  "datePublished": "2026-12-10",
  "dateModified": "2026-12-16",
  "readingMinutes": 7,
  "excerpt": "Votre prestataire vous demande l'accès à votre fiche Google ? Gardez votre mot de passe : Google sait l'**inviter comme administrateur**, avec son propre compte. Le bon rôle, le tutoriel écran par écran, et comment reprendre la main.",
  "tldr": [
    "Pour donner accès à une fiche Google : menu à trois points du panneau Votre établissement sur Google, Paramètres de la fiche d'établissement, Utilisateurs et accès, Ajouter, puis l'adresse e-mail du prestataire et le rôle.",
    "Un administrateur peut modifier la fiche, publier, répondre aux avis et télécharger les statistiques, mais ni ajouter ou retirer des utilisateurs, ni supprimer la fiche.",
    "Une fiche n'a qu'un propriétaire principal, et lui seul peut transférer ce rôle : gardez-le à votre nom."
  ],
  "blocks": [
    {
      "type": "p",
      "text": "Pour **donner accès à votre fiche Google** à un prestataire, invitez-le comme **administrateur** : depuis votre fiche, ouvrez le menu à trois points, puis Paramètres de la fiche d'établissement, Utilisateurs et accès, Ajouter. Il travaille avec son propre compte Google, sans votre mot de passe, et vous le retirez quand vous voulez. Pressé ? [Le tutoriel écran par écran est ici](#ajouter-administrateur)."
    },
    {
      "type": "p",
      "text": "Votre [fiche Google](/conseils/tutoriels/creer-fiche-google-business-profile/), c'est la vitrine de votre entreprise dans la recherche et sur Maps, avec vos horaires, vos photos et vos avis. Envoyer votre mot de passe Google à un prestataire pour qu'il s'en occupe, c'est comme lui confier les clés de toute la maison pour qu'il nettoie la vitrine : votre boîte mail et tout ce qui dépend de ce compte passent avec. L'invitation, elle, ne lui ouvre que la vitrine."
    },
    {
      "type": "h2",
      "id": "quel-role",
      "text": "Propriétaire ou administrateur : quel rôle donner ?"
    },
    {
      "type": "p",
      "text": "Google propose deux rôles. Le **propriétaire** contrôle presque tout, y compris qui a accès. L'**administrateur** (on disait autrefois « responsable d'établissement ») fait presque tout le reste. Le détail vient de la page d'aide de Google sur les [propriétaires et administrateurs](https://support.google.com/business/answer/3403100?hl=fr) :"
    },
    {
      "type": "table",
      "caption": "Ce que chaque rôle permet sur une fiche Google, d'après l'aide de Google.",
      "headers": [
        "Action sur la fiche",
        "Propriétaire",
        "Administrateur"
      ],
      "rows": [
        [
          "Modifier le nom, la catégorie, les horaires, l'adresse, le téléphone, le site",
          "Oui",
          "Oui"
        ],
        [
          "Ajouter des photos, des posts, des produits, des services",
          "Oui",
          "Oui"
        ],
        [
          "Répondre aux avis et aux messages",
          "Oui",
          "Oui"
        ],
        [
          "Télécharger les statistiques",
          "Oui",
          "Oui"
        ],
        [
          "Ajouter ou retirer des utilisateurs",
          "Oui",
          "Non"
        ],
        [
          "Supprimer la fiche",
          "Oui",
          "Non"
        ]
      ]
    },
    {
      "type": "p",
      "text": "Pour un prestataire, **Administrateur** suffit : il fait tout le travail courant, sans pouvoir ouvrir votre fiche à d'autres ni la supprimer. Il peut en revanche tout modifier, jusqu'au nom de l'entreprise, et même la marquer comme fermée : c'est pourquoi on retire son accès en fin de mission. C'est d'ailleurs le rôle que Google coche d'office dans la fenêtre d'invitation."
    },
    {
      "type": "callout",
      "variant": "definition",
      "text": "Le **propriétaire principal** est le compte qui détient la fiche. Il n'y en a qu'un, il ne peut pas quitter la fiche sans avoir d'abord cédé ce rôle, et lui seul peut le transférer."
    },
    {
      "type": "callout",
      "variant": "attention",
      "title": "Ne cédez jamais à un prestataire le rôle de propriétaire principal",
      "text": "Un autre propriétaire ne peut pas se promouvoir lui-même propriétaire principal. Si votre prestataire détient ce rôle, c'est d'abord lui qui décide le jour où vous voudrez reprendre la main. Et un propriétaire, même secondaire, peut retirer d'autres propriétaires et administrateurs, et même supprimer la fiche : réservez ce rôle à votre entreprise."
    },
    {
      "type": "h2",
      "id": "ajouter-administrateur",
      "text": "Comment ajouter un administrateur à votre fiche Google"
    },
    {
      "type": "p",
      "text": "Deux conditions avant de commencer. Vous devez être **propriétaire** de la fiche : un administrateur ne peut pas inviter. Et le prestataire doit avoir son **propre compte Google**."
    },
    {
      "type": "h3",
      "id": "etape-1",
      "text": "Étape 1 : ouvrez le menu de votre fiche"
    },
    {
      "type": "p",
      "text": "Connecté au compte Google propriétaire de la fiche, cherchez le nom de votre entreprise sur Google. Le panneau **Votre établissement sur Google** s'affiche dans les résultats (vous pouvez aussi partir de business.google.com). Cliquez sur les **trois points** en haut à droite de ce panneau."
    },
    {
      "type": "screenshot",
      "caption": "Les trois points, en haut à droite du panneau de votre fiche.",
      "alt": "Panneau Votre établissement sur Google de la fiche MKZ, le menu à trois points encadré en orange.",
      "src": "/images/conseils/gbp-menu-plus.webp",
      "width": 1263,
      "height": 442,
      "maxWidth": 632
    },
    {
      "type": "h3",
      "id": "etape-2",
      "text": "Étape 2 : ouvrez « Paramètres de la fiche d'établissement »"
    },
    {
      "type": "screenshot",
      "caption": "Première ligne du menu : Paramètres de la fiche d'établissement.",
      "alt": "Menu de la fiche Google, la ligne Paramètres de la fiche d'établissement encadrée en orange.",
      "src": "/images/conseils/gbp-parametres-fiche.webp",
      "width": 846,
      "height": 656,
      "maxWidth": 423
    },
    {
      "type": "h3",
      "id": "etape-3",
      "text": "Étape 3 : cliquez sur « Utilisateurs et accès »"
    },
    {
      "type": "screenshot",
      "caption": "Utilisateurs et accès, première entrée des paramètres.",
      "alt": "Fenêtre Paramètres de la fiche d'établissement, l'entrée Utilisateurs et accès encadrée en orange.",
      "src": "/images/conseils/gbp-utilisateurs-et-acces.webp",
      "width": 1271,
      "height": 697,
      "maxWidth": 636
    },
    {
      "type": "h3",
      "id": "etape-4",
      "text": "Étape 4 : cliquez sur « Ajouter »"
    },
    {
      "type": "p",
      "text": "Sous votre nom doit figurer **Propriétaire principal**. Sinon, lisez d'abord [la partie sur la reprise en main](#reprendre-la-main)."
    },
    {
      "type": "screenshot",
      "caption": "Le bouton Ajouter. L'adresse e-mail est remplacée par une adresse fictive.",
      "alt": "Page Utilisateurs et accès d'une fiche Google, le bouton Ajouter encadré en orange au-dessus du propriétaire principal.",
      "src": "/images/conseils/gbp-ajouter.webp",
      "width": 1272,
      "height": 504,
      "maxWidth": 636
    },
    {
      "type": "h3",
      "id": "etape-5",
      "text": "Étape 5 : saisissez l'adresse, choisissez le rôle, invitez"
    },
    {
      "type": "ol",
      "items": [
        "**Adresse e-mail** (1) : celle du compte Google du prestataire.",
        "**Administrateur** (2) : déjà coché, ne changez rien.",
        "**Inviter** (3) : l'invitation part."
      ]
    },
    {
      "type": "screenshot",
      "caption": "L'adresse (1), le rôle Administrateur coché d'office (2), et Inviter (3).",
      "alt": "Fenêtre Ajouter un utilisateur, le champ Adresse e-mail, le rôle Administrateur et le bouton Inviter encadrés en orange et numérotés 1, 2 et 3.",
      "src": "/images/conseils/gbp-inviter.webp",
      "width": 1271,
      "height": 813,
      "maxWidth": 636
    },
    {
      "type": "p",
      "text": "Si l'option d'ajout n'apparaît pas dans votre navigateur, Google suggère de regarder dans l'application Google Maps du téléphone."
    },
    {
      "type": "h3",
      "id": "etape-6",
      "text": "Étape 6 : attendez qu'il accepte"
    },
    {
      "type": "p",
      "text": "Le prestataire accepte l'invitation, et Google vous prévient par e-mail. D'ici là, elle reste visible dans la section **En attente** de la page Utilisateurs et accès, où **Annuler l'invitation** la retire. Deux choses à savoir :"
    },
    {
      "type": "ul",
      "items": [
        "pendant les **sept jours** qui suivent son acceptation, le nouveau venu ne peut ni supprimer la fiche, ni retirer d'autres utilisateurs, ni devenir propriétaire principal ;",
        "chaque utilisateur voit le nom et l'adresse e-mail des propriétaires et des administrateurs de la fiche."
      ]
    },
    {
      "type": "cta",
      "title": "Bloqué à une étape ?",
      "text": "Décrivez-moi ce que vous voyez à l'écran, on regarde ça ensemble.",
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
      "text": "Même chemin jusqu'à **Utilisateurs et accès**. Cliquez sur le nom du prestataire, puis sur **Supprimer l'utilisateur**. Le prestataire peut aussi le faire lui-même : un administrateur peut retirer son propre accès. Google le prévient par e-mail. Ce qu'il a publié reste sur la fiche, réponses aux avis et posts compris."
    },
    {
      "type": "p",
      "text": "Faites le même tour sur les autres accès de la mission de [référencement local](/conseils/seo/referencement-local/) : la [Search Console](/conseils/tutoriels/donner-acces-search-console/), l'[administration de votre site WordPress](/conseils/tutoriels/deleguer-wordpress-prestataire/) ou de votre [boutique Shopify](/conseils/tutoriels/donner-acces-shopify-prestataire/), l'[hébergement](/conseils/tutoriels/ajouter-prestataire-ovh/)."
    },
    {
      "type": "h2",
      "id": "reprendre-la-main",
      "text": "Votre prestataire est propriétaire principal : reprendre la main"
    },
    {
      "type": "p",
      "text": "Si un autre nom que le vôtre porte la mention Propriétaire principal, demandez-lui deux gestes, dans l'ordre :"
    },
    {
      "type": "ol",
      "items": [
        "vous **inviter comme propriétaire**, avec les étapes ci-dessus ;",
        "une fois vos sept premiers jours passés, vous **transférer la propriété principale** : dans Utilisateurs et accès, il clique sur votre nom, puis sur Modifier à côté d'Accès, choisit Propriétaire principal et enregistre. La fiche garde ses avis."
      ]
    },
    {
      "type": "p",
      "text": "S'il ne répond pas, ou si vous n'avez aucun accès, Google prévoit une [demande de propriété](https://support.google.com/business/answer/4566671?hl=fr) : depuis business.google.com/add, retrouvez votre établissement, cliquez sur **Demander l'accès** et remplissez le formulaire. Ce chemin vaut pour un établissement qui reçoit ses clients dans un local ; si vous intervenez seulement chez vos clients, Google demande de passer par son formulaire de contact, en choisissant « Transférer la propriété de la fiche ». Le propriétaire actuel a trois jours pour répondre. Sans réponse, vous pourrez peut-être revendiquer la fiche depuis l'e-mail de confirmation de votre demande, puis la valider comme décrit dans le [tutoriel de création de la fiche](/conseils/tutoriels/creer-fiche-google-business-profile/). En cas de refus, Google permet de faire appel."
    },
    {
      "type": "h2",
      "id": "checklist",
      "text": "La checklist avant de fermer l'onglet"
    },
    {
      "type": "callout",
      "variant": "retenir",
      "title": "Votre fiche est déléguée proprement si :",
      "items": [
        "le prestataire est invité avec son propre compte Google, jamais avec votre mot de passe ;",
        "il a le rôle Administrateur ;",
        "la mention Propriétaire principal est sous votre nom ;",
        "la fin de mission est notée quelque part : accès à retirer sur la fiche, et ailleurs."
      ]
    },
    {
      "type": "p",
      "text": "Vos avis se sont gagnés un client après l'autre. La fiche qui les porte reste à votre nom."
    },
    {
      "type": "h2",
      "id": "sources",
      "text": "Sources"
    },
    {
      "type": "ul",
      "items": [
        "Aide Fiche d'établissement Google, consultée le 10 décembre 2026 : [Gérer les propriétaires et les administrateurs de votre fiche d'établissement](https://support.google.com/business/answer/3403100?hl=fr), [Transférer la propriété principale d'une fiche d'établissement](https://support.google.com/business/answer/3415281?hl=fr), [Demander la propriété d'une fiche d'établissement](https://support.google.com/business/answer/4566671?hl=fr).",
        "Parcours et boutons de l'ajout (étapes 1 à 5) : vérifiés le 10 décembre 2026 sur la fiche de MKZ, depuis le panneau de la recherche Google, sans envoyer d'invitation. La suite (invitation en attente, retrait d'un utilisateur, transfert de la propriété principale, demande de propriété) suit l'aide de Google : elle n'a pas été rejouée à l'écran. Un libellé peut bouger depuis."
      ]
    },
    {
      "type": "cta",
      "title": "Votre fiche, vos avis, vos accès",
      "text": "Trente minutes au téléphone pour faire le point sur votre visibilité locale, sans engagement.",
      "button": "Réserver un appel",
      "href": "https://calendly.com/mkz-consulting/30min"
    }
  ],
  "faq": [
    {
      "q": "Comment mettre quelqu'un comme administrateur de sa fiche Google ?",
      "a": "Depuis votre fiche, ouvrez le menu à trois points, puis Paramètres de la fiche d'établissement, Utilisateurs et accès, Ajouter. Saisissez l'adresse de son compte Google, laissez Administrateur coché et cliquez sur Inviter. Seul un propriétaire peut inviter."
    },
    {
      "q": "C'est quoi un administrateur sur une fiche Google ?",
      "a": "C'est un utilisateur qui gère la fiche avec son propre compte Google : il modifie les informations, publie, répond aux avis et télécharge les statistiques. Contrairement au propriétaire, il ne peut ni ajouter ou retirer des utilisateurs, ni supprimer la fiche."
    },
    {
      "q": "Comment changer le propriétaire d'une fiche Google ?",
      "a": "Le propriétaire principal invite d'abord le futur propriétaire, qui accepte l'invitation. Sept jours après cette acceptation, dans Utilisateurs et accès, il clique sur son nom, puis sur Modifier à côté d'Accès, choisit Propriétaire principal et enregistre. Lui seul peut faire ce transfert, qui garde les avis."
    },
    {
      "q": "Comment récupérer une fiche Google tenue par un ancien prestataire ?",
      "a": "Demandez-lui de vous inviter comme propriétaire puis, sept jours après votre acceptation, de vous transférer la propriété principale. Sans réponse, et si votre établissement a un local, passez par business.google.com/add et cliquez sur Demander l'accès : le propriétaire actuel a trois jours pour répondre, après quoi vous pourrez peut-être revendiquer la fiche. Sans local, Google demande de passer par son formulaire de contact."
    }
  ],
  "related": [
    "creer-fiche-google-business-profile",
    "avis-google",
    "referencement-local"
  ],
  "keywords": [
    "donner accès fiche google",
    "ajouter administrateur fiche google",
    "ajouter un utilisateur google my business",
    "gestionnaire fiche google",
    "propriétaire principal fiche google",
    "récupérer fiche google my business"
  ]
};

export default article;
