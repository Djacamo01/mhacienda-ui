"use client";

import { useState } from "react";
import { Badge, Skeleton, EmptyState } from "@/components/ui";
import Link from "next/link";

const TIPO_ID: Record<string, string> = {
  "01": "Cédula Física",
  "02": "Cédula Jurídica",
  "03": "DIMEX",
  "04": "NITE",
};

interface ContribuyenteData {
  nombre: string;
  tipoIdentificacion: string;
  regimen: { codigo: number; descripcion: string };
  situacion: {
    moroso: string;
    omiso: string;
    estado: string;
    administracionTributaria: string;
  };
  actividades: Array<{ codigo: string; descripcion: string }>;
}

export default function ContribuyentesPage() {
  const [id, setId] = useState("");
  const [data, setData] = useState<ContribuyenteData | null>(null);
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
      const res = await fetch(`/api/ae?identificacion=${encodeURIComponent(id.trim())}`);
      const json = await res.json();
      setStatus(json.status);
      if (json.error) setError(json.error);
      else setData(json.data as ContribuyenteData);
    } catch {
      setError("Error de conexión. Verifica tu internet.");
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
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Consultar Contribuyente</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          Ingresá un número de identificación para obtener nombre, régimen, situación tributaria y actividades económicas.
        </p>
      </div>

      <div className="flex gap-3">
        <div className="flex-1 relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value.replace(/\D/g, ""))}
            onKeyDown={(e) => e.key === "Enter" && search()}
            placeholder="Número de identificación (9-12 dígitos)"
            maxLength={12}
            className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 pl-12 pr-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
          />
        </div>
        <button
          onClick={search}
          disabled={loading || id.trim().length < 9}
          className="shrink-0 px-6 py-3.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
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
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-12 w-2/3" />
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
                <p className="mt-1 text-sm text-red-500 dark:text-red-500">
                  Verificá que el número de identificación sea correcto.
                </p>
              )}
              {status === 429 && (
                <p className="mt-1 text-sm text-red-500 dark:text-red-500">
                  Esperá unos minutos antes de intentar de nuevo. El límite es de 20 consultas por segundo.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {!loading && !error && searched && !data && (
        <EmptyState
          icon="🔍"
          title="Sin resultados"
          description="No se encontró información para esta identificación. Probá con otro número."
        />
      )}

      {data && (
        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
            <div className="bg-gradient-to-r from-cr-blue to-cr-red px-6 py-5">
              <p className="text-white/70 text-xs font-medium uppercase tracking-wider">Contribuyente</p>
              <h2 className="text-2xl font-bold text-white mt-1">{data.nombre}</h2>
              <p className="text-white/70 text-sm mt-1">
                {TIPO_ID[data.tipoIdentificacion] || `Tipo ${data.tipoIdentificacion}`}
              </p>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Régimen</p>
                <p className="mt-1 text-zinc-900 dark:text-zinc-100 font-medium">
                  {data.regimen.descripcion === "No tiene" ? "Sin régimen especial" : data.regimen.descripcion}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-3">Situación Tributaria</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-3">
                    <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Estado</p>
                    <Badge variant={data.situacion.estado === "Inscrito" ? "success" : "warning"}>
                      {data.situacion.estado}
                    </Badge>
                  </div>
                  <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-3">
                    <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Moroso</p>
                    <Badge variant={data.situacion.moroso === "SI" ? "danger" : "success"}>
                      {data.situacion.moroso === "SI" ? "Sí" : "No"}
                    </Badge>
                  </div>
                  <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-3">
                    <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Omiso</p>
                    <Badge variant={data.situacion.omiso === "SI" ? "danger" : "success"}>
                      {data.situacion.omiso === "SI" ? "Sí" : "No"}
                    </Badge>
                  </div>
                  <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-3">
                    <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Admin. Tributaria</p>
                    <p className="mt-0.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">{data.situacion.administracionTributaria}</p>
                  </div>
                </div>
              </div>

              {data.actividades && data.actividades.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-3">
                    Actividades Económicas ({data.actividades.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {data.actividades.map((act, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3 py-1.5 text-sm"
                      >
                        <span className="font-mono text-xs text-zinc-400">{act.codigo}</span>
                        <span className="text-zinc-700 dark:text-zinc-300">{act.descripcion}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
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
