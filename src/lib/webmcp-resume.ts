// Résumé d'un scan pour un agent IA (WebMCP) : mêmes mesures et mêmes libellés que l'écran de
// résultat, en moins de 1 500 caractères. Sert au formulaire de /audit-seo/ (les 20 mesures) et à
// l'outil mesurer_site_seo (sans les quatre lectures de la base DataForSEO, voir outils-agents.ts).

import { ui, type Locale } from "./i18n";

export interface MesureScan {
  id: string;
  bloc: "technique" | "ia" | "autorite";
  status: "ok" | "warn" | "fail" | "na";
  points: number;
  max: number;
  data: Record<string, unknown>;
}

const DEFAUTS_MAX = 5;
const DETAIL_MAX = 150;

export function resumerScan(
  locale: Locale,
  origine: string,
  mesures: MesureScan[],
  { partiel = false }: { partiel?: boolean } = {}
): string {
  const t = ui[locale].audit;
  const fr = locale === "fr";
  const lues = mesures.filter((m) => m.status !== "na");
  const points = lues.reduce((s, m) => s + m.points, 0);
  const max = lues.reduce((s, m) => s + m.max, 0);
  const defauts = lues
    .filter((m) => m.status === "fail" || m.status === "warn")
    .sort((a, b) => (a.status === b.status ? b.max - a.max : a.status === "fail" ? -1 : 1));
  const lignes = defauts.slice(0, DEFAUTS_MAX).map((m) => {
    const detail = t.checkDetail(m.id, m.data);
    const court = detail.length > DETAIL_MAX ? detail.slice(0, detail.lastIndexOf(" ", DETAIL_MAX)) + "…" : detail;
    return `- ${t.status[m.status]}, ${t.checkLabels[m.id] ?? m.id}${fr ? " : " : ": "}${court}`;
  });
  const adresse = `https://mkz-consulting.fr${fr ? "/audit-seo/" : "/en/seo-audit/"}?site=${encodeURIComponent(new URL(origine).hostname)}`;
  const sortie = [
    fr ? `${origine} : ${points} points sur ${max}, ${lues.length} mesures faites à l'instant.` : `${origine}: ${points} points out of ${max}, ${lues.length} checks made just now.`,
    lignes.length ? (fr ? "À corriger en premier :" : "To fix first:") : fr ? "Aucun défaut relevé sur ces mesures." : "No defect found on these checks.",
    ...lignes,
  ];
  if (partiel)
    sortie.push(
      fr
        ? `Liens entrants et positions Google non lus ici. Résultat complet, à ouvrir par le visiteur : ${adresse}`
        : `Inbound links and Google rankings are not read here. Full result, for the visitor to open: ${adresse}`
    );
  return sortie.join("\n");
}
