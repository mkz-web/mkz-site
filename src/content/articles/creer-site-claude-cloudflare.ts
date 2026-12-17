// Article généré depuis _content-staging/creer-site-claude-cloudflare.json par scripts/ingest-content.mjs.
// Édition manuelle possible (ex. ajouter "src" à un bloc screenshot après dépôt
// de l'image dans public/images/conseils/) ; penser à mettre à jour dateModified.
import type { Article } from "@/lib/articles/types";

const article: Article = {
  "slug": "creer-site-claude-cloudflare",
  "category": "tutoriels",
  "title": "Créer un site avec Claude et Cloudflare : le tutoriel",
  "metaTitle": "Créer un site avec Claude et Cloudflare : le tutoriel",
  "metaDescription": "Créez un site simple avec Claude et mettez-le en ligne sur votre compte Cloudflare gratuit : les étapes en images, la demande à copier et les pièges.",
  "datePublished": "2026-12-17",
  "dateModified": "2026-12-17",
  "readingMinutes": 6,
  "excerpt": "Vous voulez un site simple, sans savoir coder ? Ouvrez un compte Cloudflare, reliez-le à Claude, décrivez votre activité. **Les étapes en images**, la demande à copier, et les deux pièges du nom de domaine.",
  "tldr": [
    "Cloudflare met le site en ligne, Claude l'écrit. Les deux ont une offre gratuite.",
    "Relié par un connecteur (une passerelle), Claude peut agir sur votre compte Cloudflare, dans la limite de ce que vous autorisez.",
    "Votre nom de domaine se branche en dernier. Cloudflare ne vend pas de .fr : achetez-le ailleurs, à votre nom, puis ajoutez-le."
  ],
  "blocks": [
    {
      "type": "p",
      "text": "Pour **créer un site avec Claude et Cloudflare**, ouvrez un compte gratuit chez Cloudflare, puis décrivez votre activité à Claude. Il écrit la page, vous la relisez, et vous la mettez en ligne : par le connecteur Cloudflare, ou en déposant le fichier vous-même."
    },
    {
      "type": "p",
      "text": "La [création d'un site](/creation-site-internet/), c'est comme un chantier. Cloudflare est le terrain, Claude le maçon, et vous le propriétaire : le terrain est à votre nom, et c'est vous qui dites quoi construire."
    },
    {
      "type": "h2",
      "id": "avant-de-commencer",
      "text": "Créer un site avec Claude : pour qui, et à quel prix"
    },
    {
      "type": "p",
      "text": "Cette méthode convient à un **site de présentation** : vos services, vos coordonnées, quelques pages. Pour une boutique, prenez un outil fait pour ça."
    },
    {
      "type": "table",
      "caption": "Ce qu'il vous faut, et son prix.",
      "headers": [
        "L'outil",
        "Son rôle",
        "Le prix"
      ],
      "rows": [
        [
          "Cloudflare",
          "Héberge le site et l'affiche à vos visiteurs",
          "Offre gratuite, très large pour un petit site"
        ],
        [
          "Claude",
          "Écrit les textes et les pages",
          "Offre gratuite, avec un usage limité"
        ],
        [
          "Un nom de domaine",
          "Votre adresse, comme mon-entreprise.fr",
          "Payant chaque année : le seul achat indispensable"
        ]
      ]
    },
    {
      "type": "h2",
      "id": "compte-cloudflare",
      "text": "Étape 1 : créer votre compte Cloudflare"
    },
    {
      "type": "p",
      "text": "Ouvrez [la page d'inscription](https://dash.cloudflare.com/sign-up). La langue se change en haut à droite."
    },
    {
      "type": "ol",
      "items": [
        "Saisissez votre **e-mail** (1) : une adresse de l'entreprise que vous garderez, jamais celle d'un prestataire.",
        "Choisissez un **mot de passe** (2) en suivant les règles affichées.",
        "Passez le contrôle anti-robot, cliquez sur **S'inscrire**, puis sur le lien reçu par e-mail."
      ]
    },
    {
      "type": "screenshot",
      "caption": "L'adresse e-mail (1) et le mot de passe (2).",
      "alt": "Page d'inscription de Cloudflare en français, les champs E-mail et Mot de passe encadrés en orange et numérotés 1 et 2.",
      "src": "/images/conseils/cloudflare-inscription.webp",
      "width": 728,
      "height": 916,
      "maxWidth": 360
    },
    {
      "type": "p",
      "text": "Activez ensuite la **double authentification** dans votre profil : un code sur votre téléphone, en plus du mot de passe. Gardez les codes de secours."
    },
    {
      "type": "h2",
      "id": "connecter-claude",
      "text": "Étape 2 : connecter Claude à Cloudflare"
    },
    {
      "type": "p",
      "text": "Un connecteur est une passerelle : il permet à Claude d'agir dans un autre service, avec votre accord. Étape facultative : le dépôt à la main est décrit plus bas."
    },
    {
      "type": "ol",
      "items": [
        "Ouvrez [la fiche du connecteur Cloudflare](https://claude.com/fr/marketplace/connectors/cloudflare) et cliquez sur **Ajouter à Claude**.",
        "Lancez la connexion : Cloudflare vous demande ce que Claude aura le droit de faire. Restez dans le navigateur où vous êtes déjà connecté à Cloudflare : ma première tentative a tourné en boucle.",
        "Accordez les droits sur Workers et Pages, la partie de Cloudflare qui publie les sites. Laissez de côté les domaines et la facturation.",
        "Dans votre conversation, cliquez sur **+**, **Plug-ins**, puis **Connecteurs**, et vérifiez que Cloudflare est activé."
      ]
    },
    {
      "type": "screenshot",
      "caption": "La fiche du connecteur, dans l'annuaire de Claude.",
      "alt": "Fiche du connecteur Cloudflare sur le site de Claude, le bouton Ajouter à Claude encadré en orange.",
      "src": "/images/conseils/claude-connecteur-cloudflare.webp",
      "width": 1010,
      "height": 690,
      "maxWidth": 480
    },
    {
      "type": "callout",
      "variant": "attention",
      "title": "Ce que vous autorisez",
      "text": "Ce connecteur peut créer, modifier et supprimer ce qui se trouve sur votre compte, dans la limite des droits accordés. Demandez à Claude d'annoncer ce qu'il va faire, et lisez avant d'accepter. Une fois le site en ligne, déconnectez-le. D'autres sites vivent sur ce compte ? Préférez le dépôt à la main."
    },
    {
      "type": "p",
      "text": "Vous utilisez **ChatGPT** ? Faites-lui écrire la page avec la demande de l'étape 3, puis déposez-la à la main."
    },
    {
      "type": "h2",
      "id": "ecrire-le-site",
      "text": "Étape 3 : demander le site à Claude"
    },
    {
      "type": "p",
      "text": "Une demande vague donne un site passe-partout. Copiez celle-ci en remplaçant ce qui est entre crochets :"
    },
    {
      "type": "callout",
      "variant": "astuce",
      "title": "La demande à copier",
      "text": "Crée le site d'une page de mon entreprise.",
      "items": [
        "Entreprise : [nom, activité, ville]",
        "Clients : [à qui vous vendez]",
        "Services : [trois au plus, une phrase chacun]",
        "Ce que le visiteur doit faire : [appeler, écrire]",
        "Contact : [téléphone, e-mail]",
        "Mentions légales : [forme, SIREN, adresse, responsable, hébergeur]",
        "Style : [couleurs, deux sites que vous aimez]",
        "Règles : un seul fichier à télécharger, nommé index.html, lisible d'abord sur téléphone, avec le bouton de contact visible dès l'ouverture.",
        "Aucun avis, chiffre ou label que je n'ai pas donné.",
        "Me poser les questions utiles avant d'écrire."
      ]
    },
    {
      "type": "p",
      "text": "Gardez la dernière ligne : une IA à qui il manque une information risque de l'inventer."
    },
    {
      "type": "screenshot",
      "caption": "La page écrite par Claude pendant mon essai, pour une entreprise fictive. À gauche, le texte touche le bord : à corriger.",
      "alt": "Page d'accueil sur téléphone, titre et bouton collés au bord gauche de l'écran.",
      "src": "/images/conseils/site-ecrit-par-claude.webp",
      "width": 750,
      "height": 1080,
      "maxWidth": 300
    },
    {
      "type": "p",
      "text": "Relisez ensuite comme un client, sur votre téléphone : chaque prix, chaque promesse, chaque marge. Puis demandez vos corrections. Pour le contact, restez sur un numéro et un e-mail cliquables : sur une page simple, un formulaire n'envoie rien tant qu'aucun service ne le traite."
    },
    {
      "type": "cta",
      "title": "Vous hésitez à le faire vous-même ?",
      "text": "Décrivez-moi votre projet, je vous dis si cette méthode suffit.",
      "button": "Me poser la question",
      "href": "/contact/"
    },
    {
      "type": "h2",
      "id": "mettre-en-ligne",
      "text": "Étape 4 : mettre le site en ligne sur Cloudflare"
    },
    {
      "type": "h3",
      "id": "publier-par-claude",
      "text": "Avec le connecteur : demandez-le à Claude"
    },
    {
      "type": "p",
      "text": "Dans la même conversation, écrivez : « Publie cette page sur mon compte Cloudflare, dans un nouveau projet, sans option payante et sans toucher au reste. Annonce d'abord ce qui sera créé, puis donne l'adresse. » Essayé : le site s'est ouvert, et aucun autre projet n'a bougé. Claude bloque ? Passez au dépôt à la main."
    },
    {
      "type": "h3",
      "id": "deposer-a-la-main",
      "text": "Sans le connecteur : déposez le fichier vous-même"
    },
    {
      "type": "p",
      "text": "Téléchargez le fichier écrit par Claude, vérifiez qu'il s'appelle **index.html**, puis ouvrez Cloudflare :"
    },
    {
      "type": "ol",
      "items": [
        "Dans le menu de gauche, ouvrez **Calcul**, puis **Workers et Pages**.",
        "Cliquez sur **Créer une application** (1), puis sur **Téléversez vos fichiers statiques** (2), c'est-à-dire des pages toutes prêtes.",
        "Glissez le fichier dans le cadre (3).",
        "Descendez jusqu'à **Nom du Worker** (4) : remplacez le nom tiré au hasard par le vôtre, en minuscules avec des tirets. Puis cliquez sur **Déployer** (5)."
      ]
    },
    {
      "type": "screenshot",
      "caption": "Le menu Créer une application.",
      "alt": "Menu Créer une application de Cloudflare ouvert, le bouton et l'entrée Téléversez vos fichiers statiques encadrés en orange et numérotés 1 et 2.",
      "src": "/images/conseils/cloudflare-creer-application.webp",
      "width": 462,
      "height": 468,
      "maxWidth": 230
    },
    {
      "type": "screenshot",
      "caption": "Le cadre où glisser le fichier (3).",
      "alt": "Écran Charger et déployer de Cloudflare, la zone de dépôt encadrée en orange et numérotée 3.",
      "src": "/images/conseils/cloudflare-deposer-dossier.webp",
      "width": 1019,
      "height": 392,
      "maxWidth": 500
    },
    {
      "type": "screenshot",
      "caption": "Le nom du projet (4), puis le bouton Déployer (5).",
      "alt": "Le champ Nom du Worker et le bouton Déployer, encadrés en orange et numérotés 4 et 5.",
      "src": "/images/conseils/cloudflare-nommer-projet.webp",
      "width": 1019,
      "height": 374,
      "maxWidth": 500
    },
    {
      "type": "p",
      "text": "Quelques secondes plus tard, le site est en ligne, visible par tous ceux qui ont son adresse en **workers.dev**. Cliquez sur **Visiter**, puis essayez chaque bouton depuis votre téléphone."
    },
    {
      "type": "h2",
      "id": "nom-de-domaine",
      "text": "Étape 5 : brancher votre nom de domaine"
    },
    {
      "type": "p",
      "text": "Pour une entreprise, il faut votre propre adresse."
    },
    {
      "type": "callout",
      "variant": "attention",
      "title": "Avant de changer les serveurs de noms",
      "text": "Ils disent où trouver votre site et vos e-mails : les changer confie les deux à Cloudflare. Il recopie vos réglages, mais prévient qu'il peut en oublier. Deux vérifications :",
      "items": [
        "**Vos e-mails** : comparez sa liste avec celle de votre vendeur, surtout les lignes MX, qui font arriver vos messages, et TXT, qui prouvent qu'ils viennent de vous.",
        "**DNSSEC**, une protection du domaine : si elle est active chez votre vendeur, désactivez-la d'abord. Sinon, le domaine peut devenir injoignable."
      ]
    },
    {
      "type": "ol",
      "items": [
        "**Achetez votre nom de domaine, à votre nom**, si vous n'en avez pas. Cloudflare en vend à prix coûtant, mais pas en .fr : pour un .fr, passez par un autre vendeur.",
        "Dans Cloudflare, ouvrez **Domaines**, ajoutez-le et prenez l'offre gratuite. Puis remplacez, chez votre vendeur, les serveurs de noms par les deux que Cloudflare vous donne. Comptez jusqu'à une journée.",
        "Le domaine est actif ? Ouvrez votre projet dans **Workers et Pages**, onglet **Domaines**, et cliquez sur **Ajouter un domaine** : une fois avec www, une fois sans."
      ]
    },
    {
      "type": "p",
      "text": "Un site existe déjà à cette adresse ? Le nouveau prendra sa place : gardez une copie de l'ancien. Un doute ? Arrêtez-vous là et [faites-vous aider](/contact/)."
    },
    {
      "type": "h2",
      "id": "checklist",
      "text": "La checklist avant de donner l'adresse à vos clients"
    },
    {
      "type": "callout",
      "variant": "retenir",
      "title": "Votre site est prêt si :",
      "items": [
        "le compte Cloudflare et le nom de domaine sont à votre nom ;",
        "vous avez relu chaque information de la page ;",
        "les [mentions légales](/conseils/creation-site-internet/mentions-legales-site-internet/) sont complètes, avec Cloudflare comme hébergeur ;",
        "le numéro et l'e-mail s'ouvrent depuis un téléphone ;",
        "vous gardez une copie du fichier sur votre ordinateur ;",
        "Google connaît le site : [reliez-le à la Search Console](/conseils/tutoriels/connecter-site-google-search-console/)."
      ]
    },
    {
      "type": "p",
      "text": "Un site en ligne n'est pas encore un site trouvé : Claude ne sait pas, sans vous, ce que vos clients cherchent."
    },
    {
      "type": "h2",
      "id": "sources",
      "text": "Sources"
    },
    {
      "type": "ul",
      "items": [
        "Documentation de Cloudflare (en anglais) : [créer un compte](https://developers.cloudflare.com/fundamentals/account/create-account/), [double authentification](https://developers.cloudflare.com/fundamentals/user-profiles/2fa/), [connecteurs pour les IA](https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/), [prix des pages](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/), [adresses workers.dev](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/), [ajouter un domaine](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/), [extensions vendues](https://www.cloudflare.com/tld-policies/).",
        "Claude : [fiche du connecteur](https://claude.com/fr/marketplace/connectors/cloudflare), [utiliser les connecteurs](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities), [créer une page](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them).",
        "Essayé en décembre 2026 avec un faux site : la publication par Claude, le dépôt à la main et sa mise à jour. Non essayé : le branchement du domaine."
      ]
    },
    {
      "type": "cta",
      "title": "Votre site est en ligne. Que vaut-il pour Google ?",
      "text": "L'audit gratuit mesure votre site en une minute, sans inscription.",
      "button": "Tester mon site",
      "href": "/audit-seo/"
    }
  ],
  "faq": [
    {
      "q": "Est-ce que Claude peut créer un site internet ?",
      "a": "Oui. Claude écrit les textes et le code d'un site simple à partir d'une description. Il peut partager une page par un lien, mais pour un site à l'adresse de votre entreprise, il faut un hébergeur comme Cloudflare."
    },
    {
      "q": "Peut-on créer un site gratuitement avec Claude et Cloudflare ?",
      "a": "Oui pour un site simple : les deux ont une offre gratuite, et celle de Cloudflare suffit largement à un petit site. Seul le nom de domaine reste payant."
    },
    {
      "q": "Comment modifier le site après sa mise en ligne ?",
      "a": "Claude l'a publié ? Demandez-lui de mettre à jour le même projet. Vous l'avez déposé ? Ouvrez votre projet dans Workers et Pages, cliquez sur Nouveau déploiement et déposez le nouveau fichier. L'adresse ne change pas. Ne créez pas un second projet : votre nom de domaine resterait sur l'ancien."
    }
  ],
  "related": [
    "deleguer-wordpress-prestataire",
    "ajouter-prestataire-ovh",
    "mentions-legales-site-internet"
  ],
  "keywords": [
    "créer un site avec claude",
    "créer un site internet avec claude",
    "créer un compte cloudflare",
    "connecter claude à cloudflare",
    "héberger un site gratuitement",
    "cloudflare pages"
  ],
  "noindex": true
};

export default article;
