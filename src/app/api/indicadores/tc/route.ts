import { fetchApi } from "@/lib/api";

export async function GET() {
  const result = await fetchApi("/indicadores/tc");
  return Response.json(result, { status: result.status || 500 });
}
