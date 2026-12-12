import { organizationSchema } from "@/lib/JsonLd";
import { ADRESSE_CARTE, CARTE, OUTILS, QUESTIONS_TYPES, SERVEUR } from "@/lib/mcp-catalogue";
import { SITE } from "@/lib/outils-agents";

// /.well-known/ard.json, généré au build : annonce du serveur MCP du site aux annuaires d'agents IA.
// Format : ARD v0.91 (agenticresourcediscovery.org/spec, lu le 12/12/2026), le même que celui que
// vérifie Lighthouse (audit « ard-schema »). Contrôles : point 12 de scripts/validate-out.mjs.
// Une seule ressource, parce que le site n'en a qu'une d'appelable : un manifeste n'annonce pas
// des pages. Rien n'est recopié : outils et textes viennent du catalogue du serveur, l'identité du
// JSON-LD de l'organisation.

export const dynamic = "force-static";

export function GET() {
  const a = organizationSchema.address;
  const manifeste = {
    specVersion: "1.0",
    host: { displayName: organizationSchema.name, documentationUrl: SITE },
    entries: [
      {
        identifier: `urn:air:${new URL(SITE).hostname}:mcp:mkz`,
        displayName: SERVEUR.title,
        type: "application/mcp-server-card+json",
        url: ADRESSE_CARTE,
        description: CARTE.description,
        version: SERVEUR.version,
        tags: ["seo", "geo", "website-audit", "pricing", "france"],
        capabilities: OUTILS.map((o) => o.name),
        representativeQueries: QUESTIONS_TYPES,
        metadata: {
          schemaOrgType: "ProfessionalService",
          address: `${a.streetAddress}, ${a.postalCode} ${a.addressLocality}, ${a.addressCountry}`,
          telephone: organizationSchema.telephone,
          areaServed: organizationSchema.areaServed.name,
          languages: "fr, en",
        },
      },
    ],
  };
  return new Response(JSON.stringify(manifeste, null, 2) + "\n", { headers: { "Content-Type": "application/json; charset=utf-8" } });
}
