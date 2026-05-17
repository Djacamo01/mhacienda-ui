import { fetchApi } from "@/lib/api";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const codigo = searchParams.get("codigo") || "";
  const q = searchParams.get("q") || "";
  const top = searchParams.get("top") || "";

  const params: Record<string, string> = {};
  if (codigo) params.codigo = codigo;
  if (q) params.q = q;
  if (top) params.top = top;

  const result = await fetchApi("/fe/cabys", params);
  return Response.json(result, { status: result.status || 500 });
}
