// Article généré depuis _content-staging/deleguer-wordpress-prestataire.json par scripts/ingest-content.mjs.
// Édition manuelle possible (ex. ajouter "src" à un bloc screenshot après dépôt
// de l'image dans public/images/conseils/) ; penser à mettre à jour dateModified.
import type { Article } from "@/lib/articles/types";

const article: Article = {
  "slug": "deleguer-wordpress-prestataire",
  "category": "tutoriels",
  "title": "Déléguer son site WordPress à un prestataire : le tutoriel",
  "metaTitle": "Donner accès à WordPress à un prestataire : le tutoriel",
  "metaDescription": "Confiez votre site WordPress à un prestataire sans donner votre mot de passe : quel rôle choisir, les étapes en images, et comment retirer l'accès ensuite.",
  "datePublished": "2026-12-17",
  "dateModified": "2026-12-17",
  "readingMinutes": 7,
  "excerpt": "Votre prestataire vous demande « les accès WordPress » ? Créez-lui **son propre compte**, avec le rôle qui correspond à sa mission. Le bon rôle, les étapes en images, et la façon propre de refermer l'accès.",
  "tldr": [
    "Pour donner accès à WordPress : Comptes, Ajouter un compte, un identifiant, l'adresse e-mail du prestataire, son rôle, puis Ajouter un compte.",
    "Éditeur suffit pour les textes et les images des pages. Administrateur se réserve à la technique : extensions, thème, réglages.",
    "Un administrateur invité peut retirer ses droits au propriétaire du site. Gardez l'hébergement à votre nom et une sauvegarde hors du site.",
    "En fin de mission, supprimez le compte en attribuant son contenu au vôtre, sinon ses pages et ses images disparaissent du site."
  ],
  "blocks": [
    {
      "type": "p",
      "text": "Pour **déléguer votre site WordPress à un prestataire**, créez-lui un compte : dans le menu de gauche, ouvrez Comptes, puis Ajouter un compte. Saisissez son adresse e-mail, choisissez son rôle et validez. Il travaille avec ses propres identifiants, sans connaître les vôtres. [Les étapes en images sont ici](#creer-le-compte)."
    },
    {
      "type": "p",
      "text": "Que ce soit pour la [création du site](/creation-site-internet/) ou pour son entretien, c'est comme une voiture d'auto-école : l'élève tient le volant, le moniteur garde ses pédales. Sauf que sur WordPress, les pédales ne sont pas fournies d'office."
    },
    {
      "type": "h2",
      "id": "administrateur",
      "text": "Administrateur WordPress : ce que vous donnez vraiment"
    },
    {
      "type": "p",
      "text": "Sur un site WordPress installé chez un hébergeur, il n'y a pas de propriétaire, seulement des administrateurs, tous à égalité. Essai fait sur deux sites de test : une prestataire administratrice a pu retirer ses droits à la propriétaire sur l'un, supprimer son compte sur l'autre."
    },
    {
      "type": "screenshot",
      "caption": "Ce que voit la prestataire administratrice : elle peut supprimer la propriétaire. Noms fictifs.",
      "alt": "Liste des comptes de WordPress ouverte par claire.martin, le lien Supprimer encadré en orange sous le compte administrateur de marie.dupont.",
      "src": "/images/conseils/wordpress-administrateur-supprimer.webp",
      "width": 868,
      "height": 660,
      "maxWidth": 434
    },
    {
      "type": "p",
      "text": "Faut-il refuser ce rôle ? Non : sans lui, un prestataire ne peut ni installer une extension ni changer le thème. Mais avant de le donner, prenez trois précautions :"
    },
    {
      "type": "ol",
      "items": [
        "**L'hébergement et le nom de domaine à votre nom.** C'est votre dernier recours si l'administration vous est fermée. Le prestataire en a besoin aussi ? Donnez-lui un accès à part, jamais votre compte : [l'exemple d'OVH](/conseils/tutoriels/ajouter-prestataire-ovh/).",
        "**Une sauvegarde complète, gardée ailleurs que sur le site** : les fichiers et la base de données, là où WordPress range vos textes. Le geste est décrit dans [le tutoriel sur la vitesse de WordPress](/conseils/tutoriels/optimiser-vitesse-wordpress/).",
        "**Votre propre compte administrateur**, relié à une adresse e-mail que vous relevez. Si le prestataire utilise déjà le vôtre, créez-lui le sien, puis changez votre mot de passe."
      ]
    },
    {
      "type": "h2",
      "id": "quel-role",
      "text": "Quel rôle WordPress donner à un prestataire ?"
    },
    {
      "type": "p",
      "text": "WordPress propose [cinq rôles](https://wordpress.org/documentation/article/roles-and-capabilities/). La mission en face de chacun est mon conseil."
    },
    {
      "type": "table",
      "caption": "Les cinq rôles d'un site WordPress, et la mission qui va avec.",
      "headers": [
        "Rôle",
        "Ce qu'il permet",
        "Pour quelle mission"
      ],
      "rows": [
        [
          "Administrateur",
          "Tout : extensions, thème, réglages, comptes",
          "Création, refonte, maintenance, dépannage"
        ],
        [
          "Éditeur",
          "Modifier et publier toutes les pages et tous les articles",
          "Textes, images, référencement des contenus"
        ],
        [
          "Auteur",
          "Écrire et publier ses propres articles",
          "Tenue d'un blog, en confiance"
        ],
        [
          "Contributeur",
          "Écrire des articles, sans les publier",
          "Rédaction que vous relisez"
        ],
        [
          "Abonné",
          "Gérer son profil",
          "Aucune : c'est pourtant le rôle choisi d'office, sauf réglage contraire"
        ]
      ]
    },
    {
      "type": "p",
      "text": "Dans le doute, commencez par **Éditeur**. Ce rôle ne voit ni les extensions, ni l'apparence (menu et pied de page compris), ni les réglages, ni les comptes. S'il manque un écran au prestataire, il vous dira lequel, et vous monterez son rôle. Pour les produits d'une boutique WooCommerce, prenez plutôt **Gestionnaire de boutique**. Votre boutique est sur Shopify ? [Le geste n'est pas le même](/conseils/tutoriels/donner-acces-shopify-prestataire/)."
    },
    {
      "type": "callout",
      "variant": "attention",
      "title": "Il verra peut-être les données de vos clients",
      "text": "Commandes, adresses, messages de formulaire : selon vos extensions, tout cela est rangé dans le site. Le RGPD, la loi européenne sur les données personnelles, demande alors un contrat écrit : la [CNIL dit ce qu'il doit contenir](https://www.cnil.fr/fr/securite-gerer-la-sous-traitance)."
    },
    {
      "type": "h2",
      "id": "creer-le-compte",
      "text": "Comment ajouter un prestataire sur WordPress"
    },
    {
      "type": "p",
      "text": "Les écrans viennent de WordPress 7.2, affiché en largeur réduite pour rester lisible sur téléphone. Pas de menu Comptes chez vous ? Vous n'êtes pas administrateur : voyez [la reprise en main](#reprendre-la-main)."
    },
    {
      "type": "h3",
      "id": "etape-1",
      "text": "Étape 1 : ouvrez « Ajouter un compte »"
    },
    {
      "type": "p",
      "text": "Ajoutez `/wp-admin` à l'adresse de votre site pour ouvrir l'administration. Dans le menu de gauche, cliquez sur **Comptes** (1), puis sur **Ajouter un compte** (2)."
    },
    {
      "type": "screenshot",
      "caption": "Comptes (1), puis Ajouter un compte (2).",
      "alt": "Menu de gauche de WordPress, les entrées Comptes et Ajouter un compte encadrées en orange et numérotées 1 et 2.",
      "src": "/images/conseils/wordpress-menu-comptes.webp",
      "width": 352,
      "height": 524,
      "maxWidth": 200
    },
    {
      "type": "h3",
      "id": "etape-2",
      "text": "Étape 2 : donnez un nom au compte"
    },
    {
      "type": "ol",
      "items": [
        "**Identifiant** (1) : le nom de la personne, pas « agence ». S'ils sont deux, deux comptes. Il ne se change plus ensuite.",
        "**E-mail** (2) : l'adresse du prestataire, jamais la vôtre. WordPress répond qu'elle est déjà inscrite ? Il a déjà un compte : changez plutôt son rôle."
      ]
    },
    {
      "type": "screenshot",
      "caption": "L'identifiant (1) et l'adresse e-mail (2).",
      "alt": "Formulaire d'ajout de compte de WordPress, les champs Identifiant et E-mail encadrés en orange et numérotés 1 et 2.",
      "src": "/images/conseils/wordpress-ajouter-compte-identite.webp",
      "width": 916,
      "height": 394,
      "maxWidth": 458
    },
    {
      "type": "h3",
      "id": "etape-3",
      "text": "Étape 3 : choisissez le rôle et validez"
    },
    {
      "type": "p",
      "text": "Ne touchez pas au mot de passe que WordPress propose, et ne l'envoyez à personne : le prestataire choisira le sien."
    },
    {
      "type": "ol",
      "items": [
        "**Envoyer une notification au compte** (1) : laissez la case cochée.",
        "**Rôle** (2) : remplacez Abonné par le rôle choisi plus haut.",
        "**Ajouter un compte** (3) : WordPress répond « Le nouveau compte a été créé »."
      ]
    },
    {
      "type": "screenshot",
      "caption": "La notification (1), le rôle (2), puis le bouton (3).",
      "alt": "Bas du formulaire d'ajout de compte de WordPress, la case de notification, la liste Rôle et le bouton Ajouter un compte encadrés en orange et numérotés 1, 2 et 3.",
      "src": "/images/conseils/wordpress-ajouter-compte-role.webp",
      "width": 916,
      "height": 534,
      "maxWidth": 458
    },
    {
      "type": "h3",
      "id": "etape-4",
      "text": "Étape 4 : vérifiez qu'il est bien entré"
    },
    {
      "type": "p",
      "text": "Le prestataire reçoit un lien pour choisir son mot de passe, valable une journée. Demandez-lui de vous dire quand il est entré. Lien expiré ? Dans **Tous les comptes**, passez la souris sur son nom et cliquez sur **Réinitialisation de mot de passe**. Sur téléphone, les liens s'ouvrent par la petite flèche à droite."
    },
    {
      "type": "p",
      "text": "Rien, même dans les indésirables ? Vérifiez l'adresse. Si elle est bonne, votre site envoie peut-être mal ses e-mails : ouvrez la fiche du prestataire, cliquez sur **Définir le nouveau mot de passe** et dictez-le-lui au téléphone. Il le changera en entrant."
    },
    {
      "type": "p",
      "text": "Votre site est sur **WordPress.com** ? Les écrans changent, le prestataire reçoit une invitation à accepter, et le créateur du site en reste propriétaire : suivez [leur page d'aide](https://wordpress.com/support/invite-people/)."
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
      "text": "Fin de mission : retirer l'accès sans perdre de contenu"
    },
    {
      "type": "p",
      "text": "Vous le rappellerez dans trois mois ? Dans **Tous les comptes**, cochez son nom, ouvrez la liste **Changer de rôle pour…**, prenez **Aucun rôle sur ce site** et cliquez sur le bouton **Modifier**, juste à côté. Son compte existe toujours, mais l'administration lui est fermée."
    },
    {
      "type": "p",
      "text": "La mission est finie pour de bon ? Sous son nom, cliquez sur **Supprimer**. WordPress demande quoi faire de son contenu : choisissez **Attribuez l'ensemble du contenu à un autre compte** (1), prenez le vôtre dans la liste, puis **Confirmer cette action** (2). L'autre option retire du site tout ce qu'il a créé : ses pages et ses articles vont à la corbeille, ses images sont effacées pour de bon."
    },
    {
      "type": "screenshot",
      "caption": "Le contenu passe à votre compte (1), puis vous confirmez (2).",
      "alt": "Écran Supprimer des comptes de WordPress, l'option Attribuez l'ensemble du contenu à un autre compte et le bouton Confirmer cette action encadrés en orange et numérotés 1 et 2.",
      "src": "/images/conseils/wordpress-supprimer-compte.webp",
      "width": 900,
      "height": 716,
      "maxWidth": 450
    },
    {
      "type": "p",
      "text": "S'il était administrateur, faites trois vérifications de plus :"
    },
    {
      "type": "ul",
      "items": [
        "**La liste des comptes** : cliquez sur Administrateur au-dessus du tableau. Vous devez reconnaître chaque nom.",
        "**Votre profil**, rubrique Mots de passe d'application : ce sont des accès donnés à des outils, et un administrateur peut en ajouter à votre compte. Révoquez ceux que vous ne reconnaissez pas, et changez votre mot de passe s'il l'a connu.",
        "**Les autres portes** : l'[hébergement](/conseils/tutoriels/ajouter-prestataire-ovh/), la [Search Console](/conseils/tutoriels/donner-acces-search-console/), la [fiche Google](/conseils/tutoriels/donner-acces-fiche-google/)."
      ]
    },
    {
      "type": "h2",
      "id": "reprendre-la-main",
      "text": "Votre prestataire a gardé les accès : reprendre la main"
    },
    {
      "type": "p",
      "text": "Demandez-lui d'abord, par écrit, de vous créer un compte **Administrateur** à votre adresse, avec les étapes ci-dessus. Une fois connecté, vous décidez de son rôle."
    },
    {
      "type": "p",
      "text": "Il ne répond pas ? Tout dépend de l'hébergement. S'il est à votre nom, vous pouvez rentrer par la base de données et [changer le mot de passe d'un compte administrateur](https://wordpress.org/documentation/article/reset-your-password/). La manipulation est délicate : sauvegardez d'abord, et faites-vous aider. S'il est au nom du prestataire, c'est lui qui tient le site : réclamez par écrit le transfert de l'hébergement et du nom de domaine, ou au moins une copie complète du site."
    },
    {
      "type": "h2",
      "id": "checklist",
      "text": "La checklist avant de confier votre site WordPress"
    },
    {
      "type": "callout",
      "variant": "retenir",
      "title": "Votre site WordPress est délégué proprement si :",
      "items": [
        "l'hébergement et le nom de domaine sont à votre nom ;",
        "vous avez votre propre compte administrateur, et une sauvegarde hors du site ;",
        "le prestataire a son propre compte, avec le rôle de sa mission ;",
        "vous savez à qui sont les licences des extensions payantes ;",
        "la date de fin de mission est notée, avec la liste des accès à fermer."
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
        "Documentation de WordPress (en anglais) : [Roles and Capabilities](https://wordpress.org/documentation/article/roles-and-capabilities/), [Users screen](https://wordpress.org/documentation/article/users-screen/), [Users Profile screen](https://wordpress.org/documentation/article/users-your-profile-screen/), [Reset your password](https://wordpress.org/documentation/article/reset-your-password/), [Backups](https://developer.wordpress.org/advanced-administration/security/backup/), [durée du lien de mot de passe](https://developer.wordpress.org/reference/hooks/password_reset_expiration/), [invitation sur WordPress.com](https://wordpress.com/support/invite-people/). WooCommerce : [Roles and Capabilities](https://woocommerce.com/document/roles-capabilities/).",
        "CNIL : [Gérer la sous-traitance](https://www.cnil.fr/fr/securite-gerer-la-sous-traitance).",
        "Ajout, changement de rôle et suppression du compte : joués sur des sites d'essai en WordPress 7.2. L'envoi de l'e-mail, la base de données, WordPress.com et WooCommerce : d'après leur documentation, non essayés."
      ]
    },
    {
      "type": "cta",
      "title": "Votre site est entre de bonnes mains. Et sur Google ?",
      "text": "L'audit gratuit mesure votre site en une minute, WordPress ou pas, sans inscription.",
      "button": "Tester mon site",
      "href": "/audit-seo/"
    }
  ],
  "faq": [
    {
      "q": "Comment ajouter un administrateur à mon site WordPress ?",
      "a": "Dans l'administration, ouvrez Comptes, puis Ajouter un compte. Saisissez un identifiant et l'adresse e-mail de la personne, choisissez Administrateur dans la liste Rôle, puis cliquez sur Ajouter un compte. Il faut être soi-même administrateur pour le faire."
    },
    {
      "q": "Un prestataire peut-il me bloquer l'accès à mon site WordPress ?",
      "a": "Oui, s'il est administrateur : il peut changer votre rôle ou supprimer votre compte. Votre recours est l'hébergement : s'il est à votre nom, vous pouvez reprendre la main sans passer par l'administration."
    },
    {
      "q": "Je n'ai plus accès à l'administration de WordPress, que faire ?",
      "a": "Essayez d'abord le lien de mot de passe oublié sur la page de connexion. Sans e-mail, le mot de passe se change depuis l'hébergement, dans la base de données. Si votre compte a été supprimé ou a perdu ses droits, cela ne suffit pas : il faut entrer par le compte d'un autre administrateur, ou revenir à une sauvegarde. Faites-vous aider."
    }
  ],
  "related": [
    "deleguer-webflow-freelance",
    "ajouter-prestataire-ovh",
    "optimiser-vitesse-wordpress"
  ],
  "keywords": [
    "donner accès wordpress",
    "déléguer site wordpress",
    "ajouter un administrateur wordpress",
    "ajouter un utilisateur wordpress",
    "rôles wordpress",
    "prestataire wordpress"
  ]
};

export default article;
