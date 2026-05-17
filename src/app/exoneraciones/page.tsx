"use client";

import { useState } from "react";
import { Badge, Skeleton, EmptyState } from "@/components/ui";
import Link from "next/link";

interface ExoneracionData {
  numeroDocumento: string;
  identificacion: string;
  codigoProyectoCFIA: number;
  porcentajeExoneracion: number;
  autorizacion: number;
  fechaEmision: string;
  fechaVencimiento: string;
  ano: number;
  cabys: string[];
  tipoAutorizacion: string;
  tipoDocumento: { codigo: string; descripcion: string };
  CodigoInstitucion: string;
  nombreInstitucion: string;
  poseeCabys: boolean;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-CR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function ExoneracionesPage() {
  const [auth, setAuth] = useState("");
  const [data, setData] = useState<ExoneracionData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<number | null>(null);
  const [searched, setSearched] = useState(false);

  const search = async () => {
    if (!auth.trim()) return;
    setLoading(true);
    setError(null);
    setData(null);
    setStatus(null);
    setSearched(true);
    try {
      const res = await fetch(`/api/ex?autorizacion=${encodeURIComponent(auth.trim().toLowerCase())}`);
      const json = await res.json();
      setStatus(json.status);
      if (json.error) setError(json.error);
      else setData(json.data as ExoneracionData);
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
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Verificar Exoneración</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          Ingresá el número de autorización para consultar vigencia, porcentaje y datos de la exoneración.
        </p>
      </div>

      <div className="flex gap-3">
        <div className="flex-1 relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
          <input
            type="text"
            value={auth}
            onChange={(e) => setAuth(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === "Enter" && search()}
            placeholder="AL-XXXXXXXX-XX"
            className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 pl-12 pr-4 py-3.5 text-sm font-mono outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-shadow"
          />
        </div>
        <button
          onClick={search}
          disabled={loading || auth.trim().length < 5}
          className="shrink-0 px-6 py-3.5 rounded-xl bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Verificando...
            </span>
          ) : (
            "Verificar"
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
                {status === 404 ? "No encontrada" : status === 400 ? "Formato inválido" : status === 429 ? "Límite excedido" : "Error"}
              </p>
              <p className="mt-1 text-sm text-red-600 dark:text-red-500">{error}</p>
              {status === 400 && (
                <p className="mt-1 text-sm text-red-500 dark:text-red-500">
                  El formato debe ser <code className="bg-red-100 dark:bg-red-900/40 px-1 rounded">AL-XXXXXXXX-XX</code>. Ejemplo: AL-00460853-20
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {!loading && !error && searched && !data && (
        <EmptyState icon="📋" title="Sin resultados" description="No se encontró la exoneración. Verificá el número de autorización." />
      )}

      {data && (
        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
            <div className="bg-gradient-to-r from-cr-blue to-cr-red px-6 py-5">
              <p className="text-white/70 text-xs font-medium uppercase tracking-wider">Exoneración</p>
              <h2 className="text-xl font-bold text-white mt-1">{data.numeroDocumento}</h2>
              <p className="text-white/70 text-sm mt-0.5">{data.tipoDocumento.descripcion}</p>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <div className="flex items-end justify-between mb-2">
                  <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Porcentaje de exoneración</p>
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{data.porcentajeExoneracion}%</p>
                </div>
                <div className="w-full h-3 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-purple-500 to-purple-600 transition-all duration-1000"
                    style={{ width: `${data.porcentajeExoneracion}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-4">
                  <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Fecha de emisión</p>
                  <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">{formatDate(data.fechaEmision)}</p>
                </div>
                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-4">
                  <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Fecha de vencimiento</p>
                  <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">{formatDate(data.fechaVencimiento)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-4">
                  <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Identificación</p>
                  <p className="mt-1 text-sm font-mono font-medium text-zinc-900 dark:text-zinc-100">{data.identificacion}</p>
                </div>
                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-4">
                  <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Institución</p>
                  <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">{data.nombreInstitucion}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Badge variant="info">Año {data.ano}</Badge>
                <Badge variant="neutral">Institución #{data.CodigoInstitucion}</Badge>
                <Badge variant={data.poseeCabys ? "success" : "warning"}>
                  {data.poseeCabys ? "Con CABYS" : "Sin CABYS"}
                </Badge>
              </div>

              {data.cabys && data.cabys.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
                    Códigos CABYS asociados ({data.cabys.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {data.cabys.map((code) => (
                      <Link
                        key={code}
                        href={`/cabys?codigo=${code}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-950/20 px-3 py-1.5 text-sm font-mono text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-950/40 transition-colors"
                      >
                        {code}
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                        </svg>
                      </Link>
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
