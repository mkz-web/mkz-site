/**
 * agents.js : le simulateur, propose aux agents IA du navigateur (WebMCP).
 *
 * Runtime     : navigateur, sans transpilation
 * Dependances : aucune
 *
 * Un seul outil, en lecture seule : il refait le calcul de la page pour la
 * requete que l'agent lui donne, avec le meme moteur et le meme jeu de
 * donnees, donc les memes chiffres. Il ne touche pas au document et n'envoie
 * rien : comme le reste de la page, tout se passe dans le navigateur.
 *
 * Amelioration progressive : sans document.modelContext, ce fichier ne fait
 * rien. Les navigateurs n'appliquent pas inputSchema a l'execution, chaque
 * entree est donc verifiee ici.
 * Controle : scripts/tester-webmcp.mjs, a la racine du depot.
 */

import { estimate, scaleEstimate, formatValue, formatCount, describeEquivalence, LENGTH_PRESETS } from './engine.js';
import { DATASET } from './dataset.generated.js';

const ADRESSE = 'https://mkz-consulting.fr/empreinte-ia/';
const REQUETE_MAX = 20000;
const APPELS_MAX = 1000;

const MODELES = DATASET.models.classes;
const REGIONS = DATASET.grid.regions;

/** Cle permise, defaut si absente, null si l'agent a donne autre chose. */
function cleChoisie(valeur, choix, defaut) {
  if (valeur === undefined || valeur === null || valeur === '') return defaut;
  return typeof valeur === 'string' && Object.prototype.hasOwnProperty.call(choix, valeur) ? valeur : null;
}

function refus(nom, choix) {
  return `Valeur refusée pour « ${nom} ». Valeurs permises : ${Object.keys(choix).join(', ')}.`;
}

function ligne(titre, triplet, unite) {
  return `- ${titre} : ${formatValue(triplet[1])} ${unite} (fourchette de ${formatValue(triplet[0])} à ${formatValue(triplet[2])} ${unite})`;
}

export function estimerPourAgent(entree) {
  const e = entree || {};
  const requete = typeof e.requete === 'string' ? e.requete.trim().slice(0, REQUETE_MAX) : '';
  if (!requete) return 'Requête manquante : donnez le texte envoyé à l’IA dans « requete ».';

  const modele = cleChoisie(e.modele, MODELES, 'moyen');
  if (!modele) return refus('modele', MODELES);
  const region = cleChoisie(e.region, REGIONS, 'fr');
  if (!region) return refus('region', REGIONS);
  const longueur = cleChoisie(e.longueur, LENGTH_PRESETS, 'standard');
  if (!longueur) return refus('longueur', LENGTH_PRESETS);
  const appels = e.appels === undefined || e.appels === null ? 1 : Number(e.appels);
  if (!Number.isInteger(appels) || appels < 1 || appels > APPELS_MAX) {
    return `Valeur refusée pour « appels » : un nombre entier de 1 à ${APPELS_MAX}.`;
  }

  const r = scaleEstimate(
    estimate({ text: requete, modelClass: modele, region, lengthMultiplier: LENGTH_PRESETS[longueur] }, DATASET),
    appels
  );
  const repere = describeEquivalence(r.energyWh[1], DATASET.equivalences.energy, 'value_wh');
  return [
    `Estimation pour ${appels === 1 ? 'une requête' : `${formatCount(appels)} appels`}, ${MODELES[modele].label.toLowerCase()}, centre de données : ${REGIONS[region].label}.`,
    ligne('Énergie', r.energyWh, 'Wh') + (repere ? `, soit ${repere}` : ''),
    ligne('Émissions', r.co2eG, 'g CO2e'),
    ligne('Eau', r.waterMl, 'mL'),
    `Estimation à citer avec sa fourchette, jamais comme une mesure. Jeu de données ${r.datasetVersion}, méthode et sources : ${ADRESSE}`
  ].join('\n');
}

const CHOIX = (description, choix) => ({ type: 'string', enum: Object.keys(choix), description });

const OUTIL = {
  name: 'estimer_empreinte_ia',
  description:
    'Estime l’énergie, les émissions de CO2 et l’eau d’une requête envoyée à une IA, avec la fourchette d’incertitude, selon la taille du modèle, le pays du centre de données et la longueur de la réponse.',
  inputSchema: {
    type: 'object',
    properties: {
      requete: { type: 'string', description: 'Texte de la requête envoyée à l’IA' },
      modele: CHOIX('Taille du modèle, « moyen » si inconnue', MODELES),
      region: CHOIX('Lieu du centre de données, « fr » par défaut, « monde » si inconnu', REGIONS),
      longueur: CHOIX('Longueur de la réponse attendue, « standard » par défaut', LENGTH_PRESETS),
      appels: { type: 'integer', minimum: 1, maximum: APPELS_MAX, description: 'Nombre d’appels enchaînés, pour un agent IA ; 1 par défaut' }
    },
    required: ['requete']
  },
  annotations: { readOnlyHint: true },
  execute: (entree) => Promise.resolve(estimerPourAgent(entree))
};

const contexte = typeof document === 'undefined' ? null : document.modelContext;
if (contexte && typeof contexte.registerTool === 'function') {
  const pret = Promise.resolve(contexte.registerTool(OUTIL)).catch((erreur) =>
    console.warn('WebMCP : outil non enregistré', erreur)
  );
  if (typeof contexte.waitForToolsUntil === 'function') contexte.waitForToolsUntil(pret);
}
