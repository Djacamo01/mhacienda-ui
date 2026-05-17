import { fetchApi } from "@/lib/api";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const d = searchParams.get("d") || "";
  const h = searchParams.get("h") || "";
  const result = await fetchApi("/indicadores/tc/dolar/historico", { d, h });
  return Response.json(result, { status: result.status || 500 });
}
