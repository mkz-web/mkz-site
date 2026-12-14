import { reponseFlux } from "@/lib/flux";

export const dynamic = "force-static";

export function GET() {
  return reponseFlux("fr");
}
