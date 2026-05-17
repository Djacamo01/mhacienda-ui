const BASE_URL = "https://api.hacienda.go.cr";

type ApiResponse<T = unknown> = {
  data: T | null;
  error: string | null;
  status: number;
};

export async function fetchApi<T = unknown>(
  path: string,
  params?: Record<string, string>
): Promise<ApiResponse<T>> {
  const url = new URL(`${BASE_URL}${path}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value) url.searchParams.set(key, value);
    });
  }

  try {
    const res = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
      next: { revalidate: 300 },
    });
    const text = await res.text();

    let data: T | null = null;
    try {
      data = JSON.parse(text);
    } catch {
      data = text as unknown as T;
    }

    return { data, error: null, status: res.status };
  } catch {
    return { data: null, error: "Error de conexión con la API de Hacienda", status: 0 };
  }
}
