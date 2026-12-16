// Article généré depuis _content-staging/deleguer-webflow-freelance.json par scripts/ingest-content.mjs.
// Édition manuelle possible (ex. ajouter "src" à un bloc screenshot après dépôt
// de l'image dans public/images/conseils/) ; penser à mettre à jour dateModified.
import type { Article } from "@/lib/articles/types";

const article: Article = {
  "slug": "deleguer-webflow-freelance",
  "category": "tutoriels",
  "title": "Déléguer son site Webflow à un freelance : le tutoriel",
  "metaTitle": "Confier son site Webflow à un freelance sans perdre la main",
  "metaDescription": "Déléguez votre site Webflow à un freelance sans donner votre mot de passe : le bon rôle, l'invitation écran par écran, et comment reprendre la main.",
  "datePublished": "2026-11-19",
  "dateModified": "2026-12-16",
  "readingMinutes": 7,
  "excerpt": "Vous voulez confier votre site Webflow à un freelance ? Faites-le entrer comme **invité** de votre espace : c'est gratuit pour vous, et votre mot de passe reste chez vous. Le bon rôle, le tutoriel écran par écran, et le piège à éviter avant de signer.",
  "tldr": [
    "Pour Webflow, un site appartient par défaut à l'espace de travail (Workspace) où il se trouve : avant de déléguer, vérifiez qu'il est dans le vôtre, pas dans celui du freelance.",
    "Pour inviter un freelance : Dashboard, Team, bloc Agency or Freelancer guests, Invite guest, son adresse e-mail, puis Send invite. C'est gratuit pour vous ; lui doit avoir une formule Freelancer ou Agency.",
    "Laissez le rôle Site manager décoché : c'est le seul qui permet de transférer le site hors de votre espace. Designer suffit pour modifier les pages et publier."
  ],
  "blocks": [
    {
      "type": "p",
      "text": "Pour **déléguer votre site Webflow à un freelance**, invitez-le dans votre espace de travail : sur le tableau de bord (Dashboard), ouvrez **Team**, puis cliquez sur **Invite guest** dans le bloc Agency or Freelancer guests. Il travaille avec son propre compte, sans votre mot de passe, et vous le retirez quand vous voulez. Pressé ? [Le tutoriel écran par écran est ici](#inviter-freelance)."
    },
    {
      "type": "p",
      "text": "Un restaurateur peut confier sa cuisine à un chef sans lui céder le bail. Faites pareil ici. Le freelance prend la cuisine : les pages, les textes, la mise en ligne. Vous gardez le bail et la caisse : l'espace de travail, l'abonnement, la carte bancaire."
    },
    {
      "type": "h2",
      "id": "a-qui-est-le-site",
      "text": "Avant tout : où se trouve votre site ?"
    },
    {
      "type": "callout",
      "variant": "definition",
      "text": "Un **Workspace** est l'espace de travail qui contient vos sites dans Webflow. Par défaut, un site appartient au Workspace où il se trouve : c'est la règle écrite par [Webflow sur la propriété des sites](https://help.webflow.com/hc/en-us/articles/46084277246483-Site-ownership). Vous payez deux choses séparées : la formule du Workspace, gratuite au départ, et l'abonnement de chaque site."
    },
    {
      "type": "p",
      "text": "Si le site est dans votre Workspace, vous gardez le contrôle et le freelance n'est qu'un invité. S'il l'a créé dans le sien, c'est son Workspace qui détient le site, même si vous payez l'abonnement. Connectez-vous à votre compte : si le site n'apparaît pas sous **Sites**, dans un espace dont vous êtes propriétaire, réglez ce point d'abord."
    },
    {
      "type": "callout",
      "variant": "attention",
      "title": "Webflow ne tranchera pas sur votre contrat",
      "text": "Si un freelance qui détient votre site devient injoignable, Webflow écrit qu'il ne peut pas vous transférer ce site : il vous laisse seulement mettre à jour le paiement pour le garder en ligne. Et en cas de litige, il n'accepte pas un contrat comme preuve de propriété. Dans certains cas, il peut libérer le nom de domaine si vous prouvez qu'il est à vous : réservez-le toujours à votre nom."
    },
    {
      "type": "p",
      "text": "La solution tient en une demande, à faire tant que tout va bien : que le freelance vous **transfère le site**. Pas encore de compte Webflow ? Créez-en un, la formule gratuite suffit. Vous recevez un e-mail, vous acceptez, et vous payez l'abonnement du site avec votre carte. Une nouvelle période démarre ce jour-là ; Webflow rend au freelance, en crédit, les mois non utilisés : voyez avec lui s'il vous les a déjà facturés."
    },
    {
      "type": "p",
      "text": "Pour éviter une coupure, il lui faut une formule Freelancer ou Agency, et passer par l'onglet **To a user**, avec l'adresse de votre compte : le site reste en ligne, branché sur son nom de domaine. Autrement, il est mis hors ligne et débranché. Après le transfert, vérifiez qui reçoit les messages de vos formulaires, car Webflow remet ce réglage à zéro. Le détail est dans [l'aide de Webflow sur le transfert](https://help.webflow.com/hc/en-us/articles/33961238786963-Transfer-a-site-to-another-user-or-Workspace)."
    },
    {
      "type": "h2",
      "id": "quel-role",
      "text": "Quel rôle donner à un freelance sur Webflow ?"
    },
    {
      "type": "p",
      "text": "Webflow propose cinq rôles à un invité. Le tableau résume ce qu'ils ouvrent, d'après la [page d'aide sur les rôles](https://help.webflow.com/hc/en-us/articles/41015796747667-Site-roles-and-permissions) ; la dernière colonne est mon conseil."
    },
    {
      "type": "table",
      "caption": "Les cinq rôles d'un invité sur Webflow.",
      "headers": [
        "Rôle",
        "Ce qu'il permet",
        "Pour quelle mission"
      ],
      "rows": [
        [
          "Site manager",
          "Tout, y compris la facturation du site, les sauvegardes et le transfert hors de votre espace",
          "À garder pour vous"
        ],
        [
          "Designer",
          "Concevoir et modifier toutes les pages, ajouter du code, installer des applications, publier",
          "Faire évoluer le site"
        ],
        [
          "Marketer",
          "Créer des pages avec les éléments existants, rédiger, régler le référencement des pages, publier",
          "Contenus et référencement"
        ],
        [
          "Content editor",
          "Modifier les textes, les images et les articles, publier",
          "Mises à jour courantes"
        ],
        [
          "Reviewer",
          "Regarder et commenter",
          "Donner un avis, préparer un devis"
        ]
      ]
    },
    {
      "type": "p",
      "text": "**Designer** couvre l'essentiel d'une mission : le freelance modifie tout le site, sans pouvoir le transférer ni toucher à l'abonnement. Les sauvegardes lui sont fermées aussi : pour revenir à une ancienne version, il passe par vous."
    },
    {
      "type": "callout",
      "variant": "attention",
      "title": "Il lira les messages de vos formulaires",
      "text": "Tous les rôles, sauf Reviewer, peuvent voir et télécharger les messages envoyés depuis votre site : noms, adresses, demandes de vos clients. S'il les traite pour vous, le RGPD, la loi européenne sur les données personnelles, impose un contrat écrit : la [CNIL l'explique ici](https://www.cnil.fr/fr/rgpd-comment-bien-identifier-son-role)."
    },
    {
      "type": "h2",
      "id": "inviter-freelance",
      "text": "Comment inviter un freelance sur Webflow"
    },
    {
      "type": "p",
      "text": "Deux conditions. Vous devez être propriétaire ou administrateur du Workspace. Et le freelance doit avoir, à sa charge, une formule **Freelancer** (16 $ par mois avec un paiement à l'année) ou **Agency** : sans elle, il ne pourra pas accepter. J'ai suivi ce parcours sur un compte gratuit ; les boutons sont en anglais, je les donne tels quels."
    },
    {
      "type": "h3",
      "id": "etape-1",
      "text": "Étape 1 : ouvrez « Team » dans votre espace"
    },
    {
      "type": "p",
      "text": "Connectez-vous à votre [Dashboard Webflow](https://webflow.com/dashboard). En haut à gauche, vérifiez que le nom affiché est bien celui de votre Workspace (1). Cliquez ensuite sur **Team** (2)."
    },
    {
      "type": "screenshot",
      "caption": "Votre Workspace (1), puis Team (2).",
      "alt": "Menu de gauche du Dashboard Webflow, le nom du Workspace et l'entrée Team encadrés en orange et numérotés 1 et 2.",
      "src": "/images/conseils/webflow-menu-team.webp",
      "width": 508,
      "height": 867,
      "maxWidth": 254
    },
    {
      "type": "h3",
      "id": "etape-2",
      "text": "Étape 2 : trouvez « Invite guest »"
    },
    {
      "type": "p",
      "text": "La page porte deux boutons qui se ressemblent. **Invite member**, en haut, ajoute un membre de votre équipe, sur une place payante dès qu'il doit modifier le site. Le bon est plus bas, dans le bloc **Agency or Freelancer guests** : **Invite guest**, gratuit."
    },
    {
      "type": "screenshot",
      "caption": "Le bouton Invite guest, dans le bloc réservé aux agences et aux freelances.",
      "alt": "Bloc Agency or Freelancer guests de la page Team de Webflow, le bouton Invite guest encadré en orange.",
      "src": "/images/conseils/webflow-invite-guest.webp",
      "width": 1245,
      "height": 222,
      "maxWidth": 622
    },
    {
      "type": "h3",
      "id": "etape-3",
      "text": "Étape 3 : vérifiez les rôles autorisés"
    },
    {
      "type": "p",
      "text": "Dans la fenêtre qui s'ouvre, ouvrez la liste **Allowed roles**. Ce sont les rôles que le freelance pourra prendre, pour lui et son équipe. Sur mon compte, quatre étaient cochés d'office, et **Site manager** ne l'était pas. Laissez-le ainsi. Décochez aussi **Designer** si la mission se limite aux textes."
    },
    {
      "type": "screenshot",
      "caption": "Site manager reste décoché.",
      "alt": "Fenêtre Invite guest de Webflow, liste des rôles ouverte, la ligne Site manager encadrée en orange et sans coche.",
      "src": "/images/conseils/webflow-allowed-roles.webp",
      "width": 938,
      "height": 862,
      "maxWidth": 469
    },
    {
      "type": "h3",
      "id": "etape-4",
      "text": "Étape 4 : envoyez l'invitation"
    },
    {
      "type": "ol",
      "items": [
        "**Email address** (1) : l'adresse de son compte Webflow.",
        "**Allowed roles** (2) : les rôles choisis à l'étape 3.",
        "**Send invite** (3) : l'invitation part. Lisez d'abord les points sous l'image."
      ]
    },
    {
      "type": "screenshot",
      "caption": "L'adresse (1), les rôles (2), puis Send invite (3). L'adresse est fictive.",
      "alt": "Fenêtre Invite guest de Webflow, le champ Email address, la liste Allowed roles et le bouton Send invite encadrés en orange et numérotés 1, 2 et 3.",
      "src": "/images/conseils/webflow-send-invite.webp",
      "width": 938,
      "height": 938,
      "maxWidth": 469
    },
    {
      "type": "p",
      "text": "À savoir avant d'envoyer :"
    },
    {
      "type": "ul",
      "items": [
        "**Can publish** est grisé sur On avec la formule gratuite : quel que soit son rôle, sauf Reviewer, le freelance peut mettre en ligne sans votre accord. Il faut une formule Growth ou Agency pour le régler. Sinon, convenez par écrit de qui valide.",
        "Le freelance peut faire venir jusqu'à cinq personnes de son équipe, sans frais pour vous. L'écran annonce une notification à chaque ajout, l'aide de Webflow dit le contraire : regardez la liste dans **Team** de temps en temps.",
        "Donnez l'adresse du freelance, pas une adresse à votre nom de domaine : Webflow refuse un invité dont l'adresse professionnelle porte le même domaine que la vôtre."
      ]
    },
    {
      "type": "p",
      "text": "Quand il a accepté, revenez dans **Team** et cliquez sur **View all roles** à côté de son nom : vous voyez le rôle de chacun. Si l'un d'eux est Site manager, choisissez un autre rôle, puis **Update role**. Faites ce contrôle aussi si un freelance travaille déjà sur votre site."
    },
    {
      "type": "p",
      "text": "Le chemin inverse existe : le freelance vous envoie une **demande d'accès**. Vous la recevez par e-mail. Sur le Dashboard, cliquez sur **View all** dans le bandeau des demandes, puis sur **Review request** : vous contrôlez les rôles demandés, puis vous acceptez. Même règle : pas de Site manager."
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
      "id": "fin-de-mission",
      "text": "Fin de mission : retirer l'accès du freelance"
    },
    {
      "type": "p",
      "text": "Même chemin jusqu'à **Team**. Dans le bloc Agency or Freelancer guests, cliquez sur les **trois points** à droite du nom de son espace, puis sur **Remove from Workspace** et **Remove**. Lui et toute son équipe perdent l'accès à votre espace et à vos sites. Une invitation encore en attente s'annule au même endroit, par **Cancel guest invite**."
    },
    {
      "type": "p",
      "text": "Regardez ensuite, dans **Apps & Integrations**, les applications qu'il a pu brancher. Puis faites le tour des autres accès de la mission : le [compte de l'hébergeur ou du nom de domaine](/conseils/tutoriels/ajouter-prestataire-ovh/), la [Search Console](/conseils/tutoriels/connecter-site-google-search-console/), la [fiche Google](/conseils/tutoriels/donner-acces-fiche-google/)."
    },
    {
      "type": "h2",
      "id": "checklist",
      "text": "La checklist avant de signer avec le freelance"
    },
    {
      "type": "callout",
      "variant": "retenir",
      "title": "Votre site Webflow est délégué proprement si :",
      "items": [
        "le site est dans votre Workspace, et l'abonnement sur votre carte ;",
        "le nom de domaine est réservé à votre nom ;",
        "le freelance est invité avec son propre compte, sans le rôle Site manager ;",
        "le contrat dit à qui est le site, qui paie quoi, qui valide avant la mise en ligne et ce que deviennent les données des formulaires ;",
        "la date de fin de mission est notée, avec la liste des accès à retirer."
      ]
    },
    {
      "type": "p",
      "text": "Si le site reste à construire ou à refaire, posez ces règles dès le devis de [création du site](/creation-site-internet/). Un bon freelance ne s'en vexera pas."
    },
    {
      "type": "h2",
      "id": "sources",
      "text": "Sources"
    },
    {
      "type": "ul",
      "items": [
        "Aide de Webflow (en anglais), consultée le 16 décembre 2026 : [Guide for clients of agencies and freelancers](https://help.webflow.com/hc/en-us/articles/40787895879059-Guide-for-clients-of-agencies-and-freelancers), [Guide for agency or freelancer guests](https://help.webflow.com/hc/en-us/articles/42697937385747-Guide-for-agency-or-freelancer-guests), [Agency or Freelancer guest role overview](https://help.webflow.com/hc/en-us/articles/33961349456915-Agency-or-Freelancer-guest-role-overview), [Site roles and permissions](https://help.webflow.com/hc/en-us/articles/41015796747667-Site-roles-and-permissions), [Site ownership](https://help.webflow.com/hc/en-us/articles/46084277246483-Site-ownership), [Transfer a site to another user or Workspace](https://help.webflow.com/hc/en-us/articles/33961238786963-Transfer-a-site-to-another-user-or-Workspace), [How do I export my Webflow site code](https://help.webflow.com/hc/en-us/articles/33961386739347).",
        "Prix : [page des tarifs de Webflow](https://webflow.com/pricing), consultée le 16 décembre 2026, en dollars et hors taxes.",
        "Étapes 1 à 4 : vérifiées le 16 décembre 2026 sur un compte Webflow gratuit, sans envoyer d'invitation. La suite (contrôle des rôles, demande d'accès, retrait de l'invité, transfert du site) suit l'aide de Webflow : elle n'a pas été rejouée à l'écran. L'aide donne Site manager comme rôle par défaut d'un invité, mais l'écran le laissait décoché : d'où le contrôle conseillé avant l'envoi et après l'acceptation."
      ]
    },
    {
      "type": "cta",
      "title": "Votre site est entre de bonnes mains. Et sur Google ?",
      "text": "L'audit gratuit mesure votre site en une minute, Webflow ou pas, sans inscription.",
      "button": "Tester mon site",
      "href": "/audit-seo/"
    }
  ],
  "faq": [
    {
      "q": "Comment inviter un freelance sur Webflow ?",
      "a": "Sur le Dashboard Webflow, ouvrez Team, puis cliquez sur Invite guest dans le bloc Agency or Freelancer guests. Saisissez l'adresse e-mail du freelance, vérifiez que le rôle Site manager est décoché et cliquez sur Send invite. Seul un propriétaire ou un administrateur du Workspace peut inviter."
    },
    {
      "q": "Faut-il payer pour donner accès à son site Webflow à un freelance ?",
      "a": "Non, l'invitation comme invité est gratuite pour le client, même avec la formule gratuite. C'est le freelance qui doit avoir une formule Freelancer ou Agency pour l'accepter. En revanche, l'ajouter comme membre de votre équipe, par le bouton Invite member, occupe une place payante dès qu'il doit modifier le site."
    },
    {
      "q": "Un freelance peut-il partir avec mon site Webflow ?",
      "a": "Si le site est dans votre Workspace et que le freelance n'a pas le rôle Site manager, il ne peut pas le transférer ailleurs. Avec une formule payante, un Designer peut télécharger une copie du code, pas les articles : prévoyez-le dans le contrat. Si le site est dans son Workspace à lui, demandez-lui de vous le transférer avant la fin de la mission."
    },
    {
      "q": "Combien coûte un site Webflow par mois ?",
      "a": "Hors boutique en ligne, sur votre propre nom de domaine, Webflow affiche deux abonnements : Basic à 15 $ par mois pour un site simple, Premium à 25 $ si vous publiez des articles, hors taxes, avec un paiement à l'année. Une version gratuite existe, limitée à deux pages fixes et à une adresse en webflow.io. Le travail du freelance se paie en plus."
    }
  ],
  "related": [
    "ajouter-prestataire-ovh",
    "donner-acces-fiche-google",
    "combien-coute-un-site-internet"
  ],
  "keywords": [
    "déléguer site webflow",
    "freelance webflow",
    "inviter un freelance webflow",
    "webflow guest",
    "rôles webflow",
    "transférer un site webflow"
  ]
};

export default article;
