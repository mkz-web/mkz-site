// Jetons d'essai (« origin trials ») qui activent WebMCP chez les visiteurs : un par navigateur, Chrome
// et Edge ne lisent que le leur. Publics par nature, limités à https://mkz-consulting.fr.
// Celui de Chrome court jusqu'à la fin de l'essai (mars 2027), celui d'Edge six semaines environ. À
// renouveler sur developer.chrome.com/origintrials et developer.microsoft.com/microsoft-edge/origin-trials.
// Périmés, ils coupent les outils pour agents IA et rien d'autre ; échéances lues par validate-out.mjs.
//
// ⚠️ Par balise, JAMAIS par en-tête HTTP « Origin-Trial » (mesuré le 12/12/2026, Chrome 158 et Edge 159) :
// avec l'en-tête, un script qui écrit un cookie au tout début du chargement (une extension, par exemple)
// empêche ensuite les scripts de la page de s'exécuter. La balise ne pose pas ce problème.
export const JETONS_ESSAI = [
  // Chrome
  "AhZmRIZUNiYxjXPTpg1AHzefkU0OAm0XjX5aTSkyg20T5cAnz1J+fF/1aMhLmDLLccTdtFohIIakQiqD9KWpzQoAAABReyJvcmlnaW4iOiJodHRwczovL21rei1jb25zdWx0aW5nLmZyOjQ0MyIsImZlYXR1cmUiOiJXZWJNQ1AiLCJleHBpcnkiOjE4MDYzNjQ4MDB9",
  // Edge
  "Ayb3T+UiKhZUxDoOY8QmqrVVR1qDELZhFzuKEmRrFCeT/A5prHXmKzx5bDPqXsUqp7Ji3J8IDqwKhMGpBi+qA5UAAABReyJvcmlnaW4iOiJodHRwczovL21rei1jb25zdWx0aW5nLmZyOjQ0MyIsImZlYXR1cmUiOiJXZWJNQ1AiLCJleHBpcnkiOjE4MDA5OTU3NDF9",
];
