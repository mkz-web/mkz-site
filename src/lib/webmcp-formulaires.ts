// WebMCP, API déclarative : ce que les formulaires du site disent aux agents IA du navigateur
// (ChatGPT Desktop, Opera, Brave, Chrome en essai). Source unique des attributs `toolname` et
// `tooldescription`, posés tels quels sur les <form> ; sans effet dans un navigateur qui ne
// connaît pas WebMCP.
//
// Règle (12/12/2026) : jamais de `toolautosubmit`. L'agent remplit, le visiteur relit et clique.
// Seule exception, la question à l'assistant (assistant/assistant-fenetre.js) : une lecture.
// D'où des noms en « preparer_ » : l'outil prépare, il n'envoie pas.
// Budgets conseillés par Chrome : nom 30 caractères, description 500, paramètre 150 ; vérifiés
// par scripts/tester-webmcp.mjs.

import type { Locale } from "@/lib/i18n";

interface Formulaire {
  form: { toolname: string; tooldescription: string };
  champs: Record<string, string>;
}

export const PREFIXE_PREPARER: Record<Locale, string> = { fr: "preparer_audit_seo", en: "prepare_seo_audit" };

export const formulaireScan: Record<Locale, Formulaire> = {
  fr: {
    form: {
      toolname: PREFIXE_PREPARER.fr,
      tooldescription:
        "Remplit le formulaire de l'audit SEO gratuit avec l'adresse d'un site. Le visiteur clique pour lancer : 20 mesures en une minute environ, un score sur 100 et les priorités à corriger, sans inscription.",
    },
    champs: { site: "Adresse du site à mesurer, par exemple exemple.fr" },
  },
  en: {
    form: {
      toolname: PREFIXE_PREPARER.en,
      tooldescription:
        "Fills in the free SEO audit form with a website address. The visitor clicks to start: 20 checks in about a minute, a score out of 100 and what to fix first, no signup.",
    },
    champs: { site: "Address of the website to check, for example example.com" },
  },
};

export const formulaireGeo: Formulaire = {
  form: {
    toolname: "preparer_audit_geo",
    tooldescription:
      "Remplit le formulaire de l'audit GEO gratuit. Le visiteur clique pour lancer : trois questions sont posées à ChatGPT, et la page montre si l'entreprise est citée dans ses réponses.",
  },
  champs: {
    site: "Adresse du site de l'entreprise, par exemple exemple.fr",
    nom: "Nom de l'entreprise, 2 à 60 caractères",
    metier: "Métier de l'entreprise avec les mots d'un client, par exemple plombier chauffagiste",
    zone: "Ville ou zone où l'entreprise travaille, par exemple Meaux",
  },
};

export const formulaireContact: Record<Locale, Formulaire> = {
  fr: {
    form: {
      toolname: "preparer_message_contact",
      tooldescription:
        "Remplit le formulaire de contact de MKZ avec les coordonnées et la demande du visiteur. Le visiteur relit puis clique pour envoyer. Réponse sous 24 heures, devis gratuit.",
    },
    champs: {
      nom: "Nom complet du visiteur",
      email: "Adresse email où répondre au visiteur",
      sujet: "Sujet de la demande en quelques mots",
      message: "La demande du visiteur : projet, besoin, site actuel s'il existe",
    },
  },
  en: {
    form: {
      toolname: "prepare_contact_message",
      tooldescription:
        "Fills in the MKZ contact form with the visitor's details and request. The visitor reviews it, then clicks to send.",
    },
    champs: {
      nom: "Full name of the visitor",
      email: "Email address to reply to",
      sujet: "Subject of the request in a few words",
      message: "The visitor's request: project, need, current website if there is one",
    },
  },
};

/**
 * Rend le résultat d'un envoi à l'agent qui a rempli le formulaire. À appeler pendant
 * l'événement `submit`, après `preventDefault()`. Sans agent, ne fait rien.
 */
export function repondreAgent(e: Event, resultat: Promise<string>) {
  const envoi = e as SubmitEvent;
  if (envoi.agentInvoked && typeof envoi.respondWith === "function") envoi.respondWith(resultat);
}
