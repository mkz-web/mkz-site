/**
 * Les avis Google de MKZ, tels qu'ils sont écrits sur la fiche (cid 6891196325972723134).
 * Les DONNÉES vivent dans avis-google.json (note, nombre, date du relevé, textes), mises à jour
 * chaque semaine ; ce module en tire tout ce qui s'affiche. Source unique pour l'accueil FR,
 * l'accueil EN, les quatre piliers français, llms.txt, llms-full.txt et ai.txt : aucun nombre
 * d'avis ne s'écrit ailleurs.
 *
 * Règles : texte VERBATIM (ponctuation, émoji et fautes comprises), nom d'auteur tel que
 * publié sur Google, jamais un avis inventé ni retouché. La traduction anglaise est la nôtre,
 * affichée comme telle, toujours accompagnée de l'original. Un avis affiché qui n'existe plus
 * sur Google, ou un compte périmé, est une pratique commerciale trompeuse.
 * Quatre avis sont aussi cités dans le pilier agence-web-77 (composant et contenu).
 */
import donnees from "./avis-google.json";

export type AvisGoogle = {
  auteur: string;
  texte: string;
  /** Notre traduction anglaise, affichée avec la mention « translated from French ». */
  traductionEn: string;
  /** Date de publication sur Google (UTC). */
  date: string;
  /** Mois affiché, en français. */
  mois: string;
  /** Mois affiché, en anglais. */
  month: string;
  note: number;
  url: string;
};

const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const NOMBRES = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize"];
const NUMBERS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen"];
/** Au-delà de ce nombre de caractères, un avis raconte quelque chose : il passe devant. */
const AVIS_DETAILLE = 120;

export const ficheGoogle = {
  nom: "MKZ",
  url: "https://maps.google.com/?cid=6891196325972723134",
  note: donnees.note,
  nombreAvis: donnees.nombreAvis,
  releveLe: donnees.releveLe,
};

/** Les avis détaillés d'abord, puis les courts ; dans chaque groupe, du plus récent au plus ancien. */
export const avisGoogle: AvisGoogle[] = donnees.avis
  .map((a) => {
    const [annee, mois] = a.date.split("-");
    return { ...a, mois: `${MOIS[Number(mois) - 1]} ${annee}`, month: `${MONTHS[Number(mois) - 1]} ${annee}` };
  })
  .sort((a, b) => {
    const rang = (x: AvisGoogle) => (x.texte.length >= AVIS_DETAILLE ? 0 : 1);
    return rang(a) - rang(b) || b.date.localeCompare(a.date);
  });

export const etoiles = (note: number) => "★".repeat(note) + "☆".repeat(5 - note);

const n = ficheGoogle.nombreAvis;
const tousAffiches = avisGoogle.length === n;
const noteFr = ficheGoogle.note.toFixed(1).replace(".", ",");
const noteEn = ficheGoogle.note.toFixed(1);
/** Vrai tant que chaque avis de la fiche est à cinq étoiles et affiché sur le site. */
const toutesCinqEtoiles = tousAffiches && avisGoogle.every((a) => a.note === 5);
const capitale = (mot: string) => mot.charAt(0).toUpperCase() + mot.slice(1);

/** Tout ce qui s'affiche autour du nombre d'avis, dans les deux langues. */
export const libellesAvis = {
  fr: {
    badge: `${noteFr} sur Google · ${n} avis`,
    resume: toutesCinqEtoiles
      ? `${capitale(NOMBRES[n] ?? String(n))} avis, et cinq étoiles à chaque fois.`
      : `${capitale(NOMBRES[n] ?? String(n))} avis, ${noteFr} sur 5 en moyenne.${tousAffiches ? "" : ` En voici ${avisGoogle.length}.`}`,
  },
  en: {
    badge: `${noteEn} on Google · ${n} reviews`,
    resume: toutesCinqEtoiles
      ? `${capitale(NUMBERS[n] ?? String(n))} reviews, five stars every time.`
      : `${capitale(NUMBERS[n] ?? String(n))} reviews, ${noteEn} out of 5 on average.${tousAffiches ? "" : ` Here are ${avisGoogle.length} of them.`}`,
  },
};
