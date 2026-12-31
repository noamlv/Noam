import { municipalities, titleCase } from "@/lib/dataperu";
import { peruTerritories } from "@/lib/peru-territories";

export const dynamic = "force-static";

export function GET() {
  return Response.json(
    municipalities.map(({ ubigeo, district, province, department }) => [
      ubigeo,
      titleCase(district),
      titleCase(province),
      peruTerritories.find((t) => t.code === ubigeo.slice(0, 2))?.name ?? titleCase(department)
    ]),
    { headers: { "X-Robots-Tag": "noindex" } }
  );
}
