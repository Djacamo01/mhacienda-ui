import { fetchApi } from "@/lib/api";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const autorizacion = searchParams.get("autorizacion") || "";
  const result = await fetchApi("/fe/ex", { autorizacion });
  return Response.json(result, { status: result.status || 500 });
}
