"use client";

import { useState } from "react";
import { Badge, Skeleton, EmptyState } from "@/components/ui";
import Link from "next/link";

interface AgroData {
  identificacion?: string;
  nombre?: string;
  tipoProductor?: string;
  actividades?: Array<{ codigo: string; descripcion: string }>;
  estado?: string;
  [key: string]: unknown;
}

function renderDataNicely(data: Record<string, unknown>, depth = 0): React.ReactNode {
  if (depth > 2) return null;

  return Object.entries(data).map(([key, value]) => {
    const label = key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (s) => s.toUpperCase())
      .trim();

    if (value === null || value === undefined || value === "") return null;

    if (typeof value === "string") {
      return (
        <div key={key} className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-4">
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">{label}</p>
          <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">{value}</p>
        </div>
      );
    }

    if (typeof value === "number") {
      return (
        <div key={key} className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-4">
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">{label}</p>
          <p className="mt-1 text-sm font-mono font-medium text-zinc-900 dark:text-zinc-100">{value}</p>
        </div>
      );
    }

    if (typeof value === "boolean") {
      return (
        <div key={key} className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-4">
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">{label}</p>
          <Badge variant={value ? "success" : "danger"}>{value ? "Sí" : "No"}</Badge>
        </div>
      );
    }

    if (Array.isArray(value)) {
      if (value.length === 0) return null;
      return (
        <div key={key} className="col-span-full">
          <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
            {label} ({value.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {value.map((item, i) => {
              if (typeof item === "string") {
                return (
                  <span key={i} className="rounded-lg bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                    {item}
                  </span>
                );
              }
              if (typeof item === "object" && item !== null) {
                return (
                  <span key={i} className="rounded-lg bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 text-sm">
                    {Object.entries(item as Record<string, unknown>).map(([k, v]) => (
                      <span key={k} className="mr-2">
                        <span className="text-zinc-400">{k}:</span>{" "}
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">{String(v)}</span>
                      </span>
                    ))}
                  </span>
                );
              }
              return (
                <span key={i} className="rounded-lg bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                  {String(item)}
                </span>
              );
            })}
          </div>
        </div>
      );
    }

    if (typeof value === "object") {
      return (
        <div key={key} className="col-span-full">
          <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">{label}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {renderDataNicely(value as Record<string, unknown>, depth + 1)}
          </div>
        </div>
      );
    }

    return null;
  });
}

export default function AgropecuarioPage() {
  const [id, setId] = useState("");
  const [data, setData] = useState<AgroData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<number | null>(null);
  const [searched, setSearched] = useState(false);

  const search = async () => {
    if (!id.trim()) return;
    setLoading(true);
    setError(null);
    setData(null);
    setStatus(null);
    setSearched(true);
    try {
      const res = await fetch(`/api/agropecuario?identificacion=${encodeURIComponent(id.trim())}`);
      const json = await res.json();
      setStatus(json.status);
      if (json.error) setError(json.error);
      else setData(json.data as AgroData);
    } catch {
      setError("Error de conexión. Verificá tu internet.");
    }
    setLoading(false);
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 mb-8 transition-colors">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Inicio
      </Link>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Productores Agropecuarios</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          Consultá información del MAG sobre productores agropecuarios registrados por número de identificación.
        </p>
      </div>

      <div className="flex gap-3">
        <div className="flex-1 relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          <input
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value.replace(/\D/g, ""))}
            onKeyDown={(e) => e.key === "Enter" && search()}
            placeholder="Número de identificación"
            maxLength={12}
            className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 pl-12 pr-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-shadow"
          />
        </div>
        <button
          onClick={search}
          disabled={loading || id.trim().length < 9}
          className="shrink-0 px-6 py-3.5 rounded-xl bg-amber-600 text-white text-sm font-semibold hover:bg-amber-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Buscando...
            </span>
          ) : (
            "Buscar"
          )}
        </button>
      </div>

      {loading && (
        <div className="mt-8 space-y-4">
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-24 w-3/4" />
        </div>
      )}

      {error && (
        <div className="mt-8 rounded-2xl border border-red-200 dark:border-red-800/50 bg-red-50 dark:bg-red-950/20 p-6">
          <div className="flex items-start gap-3">
            <span className="text-xl shrink-0">⚠️</span>
            <div>
              <p className="font-semibold text-red-700 dark:text-red-400">
                {status === 404 ? "No encontrado" : status === 429 ? "Límite excedido" : "Error"}
              </p>
              <p className="mt-1 text-sm text-red-600 dark:text-red-500">{error}</p>
              {status === 404 && (
                <p className="mt-1 text-sm text-red-500">
                  Esta identificación no tiene registros como productor agropecuario en el MAG.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {!loading && !error && searched && !data && (
        <EmptyState icon="🌾" title="Sin resultados" description="No se encontraron registros agropecuarios para esta identificación." />
      )}

      {data && (
        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
            <div className="bg-gradient-to-r from-cr-blue to-cr-red px-6 py-5">
              <p className="text-white/70 text-xs font-medium uppercase tracking-wider">Productor Agropecuario</p>
              <h2 className="text-2xl font-bold text-white mt-1">
                {data.nombre || data.identificacion || "Registro encontrado"}
              </h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {renderDataNicely(data)}
              </div>
            </div>
          </div>

          <details className="group">
            <summary className="cursor-pointer text-sm text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-400 transition-colors inline-flex items-center gap-1.5">
              <svg className="w-4 h-4 transition-transform group-open:rotate-90" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
              Ver respuesta JSON completa
            </summary>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-zinc-950 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 text-sm text-zinc-300 font-mono max-h-80 overflow-y-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </details>
        </div>
      )}
    </div>
  );
}
