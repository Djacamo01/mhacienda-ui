"use client";

import { useState, useEffect } from "react";
import { Badge, Skeleton, EmptyState } from "@/components/ui";
import Link from "next/link";

interface CabysItem {
  codigo: string;
  descripcion: string;
  categorias: string[];
  impuesto: number;
  uri: string;
  estado: string;
}

interface CabysData {
  total: number;
  cantidad: number;
  cabys: CabysItem[];
}

export default function CabysPage() {
  const [codigo, setCodigo] = useState("");
  const [q, setQ] = useState("");
  const [top, setTop] = useState("10");
  const [data, setData] = useState<CabysData | null>(null);
  const [singleItem, setSingleItem] = useState<CabysItem | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<number | null>(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("codigo");
    if (code) {
      setCodigo(code);
      searchByCode(code);
    }
  }, []);

  const searchByCode = async (code?: string) => {
    const c = code || codigo.trim();
    if (!c || c.length !== 13) return;
    setLoading(true);
    setError(null);
    setData(null);
    setSingleItem(null);
    setStatus(null);
    setSearched(true);
    try {
      const res = await fetch(`/api/cabys?codigo=${encodeURIComponent(c)}`);
      const json = await res.json();
      setStatus(json.status);
      if (json.error) setError(json.error);
      else if (json.data) setSingleItem(json.data as CabysItem);
    } catch {
      setError("Error de conexión. Verificá tu internet.");
    }
    setLoading(false);
  };

  const searchByQuery = async () => {
    if (!q.trim() || q.trim().length < 3) return;
    setLoading(true);
    setError(null);
    setData(null);
    setSingleItem(null);
    setStatus(null);
    setSearched(true);
    try {
      const res = await fetch(`/api/cabys?q=${encodeURIComponent(q.trim())}&top=${top}`);
      const json = await res.json();
      setStatus(json.status);
      if (json.error) setError(json.error);
      else setData(json.data as CabysData);
    } catch {
      setError("Error de conexión. Verificá tu internet.");
    }
    setLoading(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 mb-8 transition-colors">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Inicio
      </Link>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Catálogo CABYS</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          Catálogo de Bienes y Servicios del Ministerio de Hacienda. Buscá por código (13 dígitos) o por descripción.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 mb-8">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4 flex items-center gap-2">
            <svg className="w-4 h-4 text-pink-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            Buscar por código
          </h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value.replace(/\D/g, "").slice(0, 13))}
              onKeyDown={(e) => e.key === "Enter" && searchByCode()}
              placeholder="2132100000100"
              maxLength={13}
              className="flex-1 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm font-mono outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            />
            <button
              onClick={() => searchByCode()}
              disabled={loading || codigo.trim().length !== 13}
              className="shrink-0 px-4 py-2.5 rounded-xl bg-pink-600 text-white text-sm font-semibold hover:bg-pink-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
            >
              Buscar
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4 flex items-center gap-2">
            <svg className="w-4 h-4 text-pink-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            Buscar por descripción
          </h2>
          <div className="flex gap-2 flex-wrap">
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && searchByQuery()}
              placeholder="Ej: jugo de tomate"
              className="flex-[2] min-w-[140px] rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            />
            <select
              value={top}
              onChange={(e) => setTop(e.target.value)}
              className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            >
              {["5", "10", "20", "50"].map((n) => (
                <option key={n} value={n}>Top {n}</option>
              ))}
            </select>
            <button
              onClick={searchByQuery}
              disabled={loading || q.trim().length < 3}
              className="shrink-0 px-4 py-2.5 rounded-xl bg-pink-600 text-white text-sm font-semibold hover:bg-pink-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
            >
              Buscar
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="space-y-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-2/3" />
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-red-200 dark:border-red-800/50 bg-red-50 dark:bg-red-950/20 p-6">
          <div className="flex items-start gap-3">
            <span className="text-xl shrink-0">⚠️</span>
            <div>
              <p className="font-semibold text-red-700 dark:text-red-400">
                {status === 404 ? "No encontrado" : status === 400 ? "Parámetro inválido" : status === 429 ? "Límite excedido" : "Error"}
              </p>
              <p className="mt-1 text-sm text-red-600 dark:text-red-500">{error}</p>
              {status === 400 && <p className="mt-1 text-sm text-red-500">El código debe tener 13 dígitos o la descripción al menos 3 caracteres.</p>}
            </div>
          </div>
        </div>
      )}

      {!loading && !error && searched && !data && !singleItem && (
        <EmptyState icon="📦" title="Sin resultados" description="No se encontraron productos. Probá con otro código o descripción." />
      )}

      {singleItem && (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
            <div className="bg-gradient-to-r from-cr-blue to-cr-red px-6 py-5">
              <p className="text-white/70 text-xs font-medium uppercase tracking-wider">Producto CABYS</p>
              <h2 className="text-xl font-bold text-white mt-1">{singleItem.descripcion}</h2>
              <p className="text-white/70 text-sm font-mono mt-0.5">{singleItem.codigo}</p>
          </div>
          <div className="p-6 space-y-5">
            <div className="flex flex-wrap gap-3">
              <Badge variant={singleItem.impuesto > 0 ? "warning" : "success"}>
                Impuesto: {singleItem.impuesto}%
              </Badge>
              <Badge variant={singleItem.estado === "activo" ? "success" : "neutral"}>
                {singleItem.estado || "Sin estado"}
              </Badge>
            </div>

            {singleItem.categorias && singleItem.categorias.length > 0 && (
              <div>
                <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-3">Categorías</p>
                <div className="flex flex-wrap gap-1.5">
                  {singleItem.categorias.map((cat, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 text-xs text-zinc-600 dark:text-zinc-400"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                      {cat}
                      {i < singleItem.categorias.length - 1 && (
                        <svg className="w-3 h-3 text-zinc-300 dark:text-zinc-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {data && data.cabys && data.cabys.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Mostrando {data.cantidad} de {data.total} resultados
            </p>
          </div>
          <div className="space-y-3">
            {data.cabys.map((item) => (
              <div
                key={item.codigo}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 hover:border-pink-300 dark:hover:border-pink-800 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 truncate">{item.descripcion}</h3>
                    <p className="text-xs font-mono text-zinc-400 dark:text-zinc-500 mt-1">{item.codigo}</p>
                    {item.categorias && item.categorias.length > 0 && (
                      <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-2 truncate">
                        {item.categorias[item.categorias.length - 1]}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <Badge variant={item.impuesto > 0 ? "warning" : "success"}>{item.impuesto}% IVA</Badge>
                    <button
                      onClick={() => {
                        setCodigo(item.codigo);
                        searchByCode(item.codigo);
                      }}
                      className="text-xs text-pink-600 dark:text-pink-400 hover:underline"
                    >
                      Ver detalle
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
