import { fetchApi } from "@/lib/api";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const identificacion = searchParams.get("identificacion") || "";
  const result = await fetchApi("/fe/agropecuario", { identificacion });
  return Response.json(result, { status: result.status || 500 });
}
