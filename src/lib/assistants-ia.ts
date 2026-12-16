// Assistants de la barre « Résumer avec l'IA », liste unique lue par les deux gabarits
// d'article (ArticleCharte, servi, et AiSummaryBar) : les deux copies avaient fini par vivre
// leur vie. Chaque lien ouvre l'assistant du visiteur avec une invite déjà écrite qui porte
// l'adresse canonique de la page.
//
// Aucun de ces patterns n'est documenté par son éditeur : à recliquer dans un vrai navigateur,
// depuis une page servie, avant chaque retouche (jamais en curl, ni en collant l'adresse).
// Une puce porte le nom du service où elle emmène, et n'ouvre jamais une page vierge.
//
// État au 16/12/2026, au clic : plus aucun assistant n'envoie la question tout seul, le visiteur
// la trouve écrite et valide. Mesures et historique : skill barre-resume-ia.

export interface AssistantIa {
  nom: string;
  /** Suffixe de l'événement Google Analytics envoyé au clic : resume_ia_<cle> (GaScript). */
  cle: string;
  /** Reçoit l'invite DÉJÀ encodée (encodeURIComponent). */
  href: (invite: string) => string;
  /** Se règle par assistant : en changer change les conditions des mesures. */
  rel: string;
}

export const ASSISTANTS_IA: AssistantIa[] = [
  // Connecté : question pré-remplie. Sans session, passage par /login : normal, pas un bouton mort.
  { nom: "Claude", cle: "claude", href: (q) => `https://claude.ai/new?q=${q}`, rel: "noopener nofollow" },
  // `q` seul, jamais `hints=search` (il emporte `q`). `noreferrer` : en août, ChatGPT refusait
  // l'invite venue d'un site tiers ; non reproduit le 16/12/2026, gardé parce qu'il ne coûte rien.
  { nom: "ChatGPT", cle: "chatgpt", href: (q) => `https://chatgpt.com/?q=${q}`, rel: "noopener noreferrer nofollow" },
  { nom: "Perplexity", cle: "perplexity", href: (q) => `https://www.perplexity.ai/search?q=${q}`, rel: "noopener nofollow" },
  // Mode IA de Google, remis le 16/12/2026 à la demande de Mickaël : il lit maintenant la page,
  // même sans compte. Jamais gemini.google.com/app, qui ignore l'invite (d'où le nom de la puce).
  { nom: "Google AI", cle: "google", href: (q) => `https://www.google.com/search?udm=50&q=${q}`, rel: "noopener nofollow" },
  // Ajouté le 16/12/2026 à la demande de Mickaël : Grok montre la question et demande de confirmer.
  { nom: "Grok", cle: "grok", href: (q) => `https://grok.com/?q=${q}`, rel: "noopener nofollow" },
  // Mistral retiré le 01/11/2026 : connexion exigée dès qu'une invite arrive par l'adresse.
];
