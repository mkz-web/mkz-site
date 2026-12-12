"use client";

// Outils du site pour les agents IA du navigateur (WebMCP), posé par les deux layouts.
// Amélioration progressive : sans `document.modelContext`, rien n'est chargé ni affiché.
//
// Les outils sont réenregistrés à chaque changement de page parce que le scan d'un site a deux
// portes : le formulaire quand la page en porte un (le visiteur voit le résultat), l'outil
// mesurer_site_seo sinon. Jamais les deux ensemble, un agent ne saurait pas lequel prendre.

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { formulaireScan } from "@/lib/webmcp-formulaires";

export default function WebMcp({ locale }: { locale: Locale }) {
  const page = usePathname();

  useEffect(() => {
    const contexte = document.modelContext;
    if (!contexte || typeof contexte.registerTool !== "function") return;
    const controleur = new AbortController();
    const scanEnPage = !!document.querySelector(`form[toolname="${formulaireScan[locale].form.toolname}"]`);
    const pret = import("@/lib/webmcp")
      .then((m) => m.enregistrerOutils(contexte, locale, controleur, { scanEnPage }))
      .catch((e) => console.warn("WebMCP : module non chargé", e));
    contexte.waitForToolsUntil?.(pret);
    return () => controleur.abort();
  }, [locale, page]);

  return null;
}
