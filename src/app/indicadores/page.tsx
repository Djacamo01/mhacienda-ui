"use client";

import { useState, useEffect, useCallback } from "react";
import { Badge, Skeleton } from "@/components/ui";
import FinancialChart from "@/components/FinancialChart";
import Link from "next/link";

interface TasaData {
  dolar: {
    venta: { fecha: string; valor: number };
    compra: { fecha: string; valor: number };
  };
  euro: {
    fecha: string;
    dolares: number;
    colones: number;
  };
}

interface HistoricoEntry {
  fecha: string;
  venta: number;
  compra: number;
}

type Tab = "hoy" | "historico";

function dateFromApi(str: string): Date {
  const cleaned = str.trim().slice(0, 10);
  return new Date(cleaned + "T00:00:00");
}

function formatFecha(iso: string) {
  return dateFromApi(iso).toLocaleDateString("es-CR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatFechaCorta(iso: string) {
  return dateFromApi(iso).toLocaleDateString("es-CR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function yearAgo(): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 1);
  return d.toISOString().slice(0, 10);
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function IndicadoresPage() {
  const [tab, setTab] = useState<Tab>("hoy");
  const [tasaData, setTasaData] = useState<TasaData | null>(null);
  const [historico, setHistorico] = useState<HistoricoEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [histLoading, setHistLoading] = useState(false);

  const [desde, setDesde] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return d.toISOString().slice(0, 10);
  });
  const [hasta, setHasta] = useState(() => new Date().toISOString().slice(0, 10));

  const fetchTasas = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/indicadores/tc");
      const json = await res.json();
      if (json.error) setError(json.error);
      else setTasaData(json.data as TasaData);
    } catch {
      setError("Error de conexión");
    }
    setLoading(false);
  }, []);

  const fetchHistorico = useCallback(async (d?: string, h?: string) => {
    const desdeVal = d || desde;
    const hastaVal = h || hasta;
    if (!desdeVal || !hastaVal) return;
    setHistLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/indicadores/dolar/historico?d=${desdeVal}&h=${hastaVal}`);
      const json = await res.json();
      if (json.error) setError(json.error);
      else setHistorico(json.data as HistoricoEntry[]);
    } catch {
      setError("Error de conexión");
    }
    setHistLoading(false);
  }, [desde, hasta]);

  useEffect(() => {
    fetchTasas();
  }, [fetchTasas]);

  useEffect(() => {
    if (tab === "historico") {
      fetchHistorico(yearAgo(), today());
    }
  }, [tab, fetchHistorico]);

  const spread = tasaData
    ? (tasaData.dolar.venta.valor - tasaData.dolar.compra.valor).toFixed(2)
    : "—";

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 mb-8 transition-colors">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Inicio
      </Link>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Tipo de Cambio</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          Cotización oficial del dólar y euro según el Ministerio de Hacienda.
        </p>
      </div>

      <div className="mb-8 flex gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 w-fit">
        <button
          onClick={() => setTab("hoy")}
          className={`px-5 py-2.5 text-sm font-medium rounded-lg transition-all ${
            tab === "hoy"
              ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm"
              : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300"
          }`}
        >
          Hoy
        </button>
        <button
          onClick={() => setTab("historico")}
          className={`px-5 py-2.5 text-sm font-medium rounded-lg transition-all ${
            tab === "historico"
              ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm"
              : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300"
          }`}
        >
          Histórico
        </button>
      </div>

      {error && (
        <div className="mb-8 rounded-2xl border border-red-200 dark:border-red-800/50 bg-red-50 dark:bg-red-950/20 p-6">
          <div className="flex items-start gap-3">
            <span className="text-xl shrink-0">⚠️</span>
            <div>
              <p className="font-semibold text-red-700 dark:text-red-400">Error</p>
              <p className="mt-1 text-sm text-red-600 dark:text-red-500">{error}</p>
            </div>
          </div>
        </div>
      )}

      {tab === "hoy" && (
        <>
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-3">
              <Skeleton className="h-52" />
              <Skeleton className="h-52" />
              <Skeleton className="h-52" />
            </div>
          ) : tasaData ? (
            <div className="space-y-10">
              <div className="grid gap-6 sm:grid-cols-3">
                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">🇺🇸</span>
                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Dólar - Compra</p>
                  </div>
                  <p className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                    ₡{tasaData.dolar.compra.valor.toFixed(2)}
                  </p>
                  <p className="mt-2 text-xs text-zinc-400 dark:text-zinc-500">
                    {formatFecha(tasaData.dolar.compra.fecha)}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
                    Precio de referencia para el contribuyente
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">🇺🇸</span>
                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Dólar - Venta</p>
                  </div>
                  <p className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                    ₡{tasaData.dolar.venta.valor.toFixed(2)}
                  </p>
                  <p className="mt-2 text-xs text-zinc-400 dark:text-zinc-500">
                    {formatFecha(tasaData.dolar.venta.fecha)}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
                    Precio de referencia para el contribuyente
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">🇪🇺</span>
                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Euro</p>
                  </div>
                  <p className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                    ₡{tasaData.euro.colones.toFixed(2)}
                  </p>
                  <p className="mt-2 text-xs text-zinc-400 dark:text-zinc-500">
                    {formatFecha(tasaData.euro.fecha)}
                  </p>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    €1 = ${tasaData.euro.dolares.toFixed(3)}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
                <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Resumen del mercado</h2>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">₡{spread}</p>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">Spread compra/venta</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                      {tasaData.euro.dolares.toFixed(3)}
                    </p>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">EUR/USD</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                      {(tasaData.euro.colones / tasaData.dolar.venta.valor).toFixed(3)}
                    </p>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">USD/EUR implícito</p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </>
      )}

      {tab === "historico" && (
        <>
          {histLoading ? (
            <Skeleton className="h-96 w-full mb-8" />
          ) : historico && historico.length >= 2 ? (
            <div className="mb-8">
              <FinancialChart data={historico} />
            </div>
          ) : historico && historico.length === 0 ? (
            <div className="mb-8 text-center py-12 text-sm text-zinc-400 dark:text-zinc-500">
              No hay datos para el rango seleccionado.
            </div>
          ) : null}

          <div className="flex gap-4 flex-wrap mb-6">
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Desde</label>
              <input
                type="date"
                value={desde}
                onChange={(e) => setDesde(e.target.value)}
                className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Hasta</label>
              <input
                type="date"
                value={hasta}
                onChange={(e) => setHasta(e.target.value)}
                className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div className="self-end">
              <button
                onClick={() => fetchHistorico()}
                disabled={histLoading}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
              >
                {histLoading ? "Cargando..." : "Consultar"}
              </button>
            </div>
          </div>

          {historico && historico.length > 0 && (
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50">
                      <th className="text-left px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">Fecha</th>
                      <th className="text-right px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">Compra</th>
                      <th className="text-right px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">Venta</th>
                      <th className="text-right px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">Spread</th>
                    </tr>
                  </thead>
                  <tbody>
                    {historico.map((entry, i) => (
                      <tr
                        key={i}
                        className="border-b border-zinc-100 dark:border-zinc-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors"
                      >
                        <td className="px-6 py-3 font-medium text-zinc-900 dark:text-zinc-100">
                          {formatFechaCorta(entry.fecha)}
                        </td>
                        <td className="px-6 py-3 text-right font-mono text-zinc-700 dark:text-zinc-300">
                          ₡{entry.compra.toFixed(2)}
                        </td>
                        <td className="px-6 py-3 text-right font-mono text-zinc-700 dark:text-zinc-300">
                          ₡{entry.venta.toFixed(2)}
                        </td>
                        <td className="px-6 py-3 text-right font-mono text-zinc-400 dark:text-zinc-500">
                          ₡{(entry.venta - entry.compra).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
