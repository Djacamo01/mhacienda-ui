"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import {
  createChart,
  ColorType,
  LineSeries,
  type IChartApi,
  type ISeriesApi,
  type LineData,
  type Time,
} from "lightweight-charts";

interface DataPoint {
  fecha: string;
  compra: number;
  venta: number;
}

type Period = "1d" | "1w" | "1m" | "1y";

const PERIOD_LABELS: Record<Period, string> = {
  "1d": "1 Día",
  "1w": "1 Semana",
  "1m": "1 Mes",
  "1y": "1 Año",
};

function dateFromApi(str: string): Date {
  const cleaned = str.trim().slice(0, 10);
  return new Date(cleaned + "T00:00:00");
}

function filterByPeriod(data: DataPoint[], period: Period): DataPoint[] {
  if (data.length === 0) return data;
  const sorted = [...data].sort((a, b) => a.fecha.localeCompare(b.fecha));
  const last = dateFromApi(sorted[sorted.length - 1].fecha);

  const ranges: Record<Period, number> = {
    "1d": 1,
    "1w": 7,
    "1m": 30,
    "1y": 365,
  };

  const cutoff = new Date(last);
  cutoff.setDate(cutoff.getDate() - ranges[period]);

  return sorted.filter((d) => dateFromApi(d.fecha) >= cutoff);
}

function formatDateShort(iso: string): string {
  const d = dateFromApi(iso);
  return d.toLocaleDateString("es-CR", { day: "numeric", month: "short" });
}

function formatValue(val: number): string {
  return `₡${val.toFixed(2)}`;
}

export default function FinancialChart({ data }: { data: DataPoint[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const compraSeriesRef = useRef<ISeriesApi<"Line"> | null>(null);
  const ventaSeriesRef = useRef<ISeriesApi<"Line"> | null>(null);
  const [period, setPeriod] = useState<Period>("1y");

  const filtered = useMemo(() => filterByPeriod(data, period), [data, period]);

  const compraData: LineData[] = useMemo(
    () => filtered.map((d) => ({ time: d.fecha.trim().slice(0, 10) as Time, value: d.compra })),
    [filtered]
  );

  const ventaData: LineData[] = useMemo(
    () => filtered.map((d) => ({ time: d.fecha.trim().slice(0, 10) as Time, value: d.venta })),
    [filtered]
  );

  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: "#999",
        fontSize: 11,
      },
      grid: {
        vertLines: { color: "rgba(180, 190, 200, 0.15)" },
        horzLines: { color: "rgba(180, 190, 200, 0.15)" },
      },
      crosshair: { mode: 0 },
      rightPriceScale: {
        borderColor: "rgba(200, 205, 210, 0.4)",
        scaleMargins: { top: 0.05, bottom: 0.05 },
      },
      timeScale: {
        borderColor: "rgba(200, 205, 210, 0.4)",
        timeVisible: false,
        secondsVisible: false,
      },
      width: containerRef.current.clientWidth,
      height: 320,
    });

    chartRef.current = chart;

    const compraSeries = chart.addSeries(LineSeries, {
      color: "#002B7F",
      lineWidth: 2,
      crosshairMarkerVisible: true,
      crosshairMarkerRadius: 4,
      crosshairMarkerBorderColor: "#002B7F",
      lastValueVisible: true,
      priceLineVisible: false,
    });
    compraSeriesRef.current = compraSeries;

    const ventaSeries = chart.addSeries(LineSeries, {
      color: "#CE1126",
      lineWidth: 2,
      crosshairMarkerVisible: true,
      crosshairMarkerRadius: 4,
      crosshairMarkerBorderColor: "#CE1126",
      lastValueVisible: true,
      priceLineVisible: false,
    });
    ventaSeriesRef.current = ventaSeries;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width } = entry.contentRect;
        if (width > 0) {
          chart.applyOptions({ width, height: 320 });
        }
      }
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!compraSeriesRef.current || !ventaSeriesRef.current || !chartRef.current) return;

    compraSeriesRef.current.setData(compraData);
    ventaSeriesRef.current.setData(ventaData);

    chartRef.current.timeScale().fitContent();
  }, [compraData, ventaData]);

  if (data.length < 2) {
    return (
      <div className="text-center py-16 text-sm text-zinc-400 dark:text-zinc-500">
        Se necesitan al menos 2 datos para mostrar el gráfico.
      </div>
    );
  }

  const firstDate = filtered.length > 0 ? formatDateShort(filtered[0].fecha) : "";
  const lastDate = filtered.length > 0 ? formatDateShort(filtered[filtered.length - 1].fecha) : "";
  const minVal = Math.min(...filtered.map((d) => d.compra));
  const maxVal = Math.max(...filtered.map((d) => d.venta));
  const change = filtered.length >= 2
    ? filtered[filtered.length - 1].venta - filtered[0].venta
    : 0;
  const changePct = filtered.length >= 2
    ? ((change / filtered[0].venta) * 100)
    : 0;

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
      <div className="p-5 border-b border-zinc-100 dark:border-zinc-800/50">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Dólar — Histórico</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
              {firstDate} → {lastDate}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#002B7F]" />
                <span className="text-zinc-500 dark:text-zinc-400">Compra</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CE1126]" />
                <span className="text-zinc-500 dark:text-zinc-400">Venta</span>
              </span>
            </div>
            <div className="flex gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-800">
              {(Object.entries(PERIOD_LABELS) as [Period, string][]).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setPeriod(key)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                    period === key
                      ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 mt-4">
          <div>
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Mínimo</p>
            <p className="text-sm font-mono font-medium text-zinc-900 dark:text-zinc-100">{formatValue(minVal)}</p>
          </div>
          <div>
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Máximo</p>
            <p className="text-sm font-mono font-medium text-zinc-900 dark:text-zinc-100">{formatValue(maxVal)}</p>
          </div>
          <div>
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Variación</p>
            <p className={`text-sm font-mono font-medium inline-flex items-center gap-1 ${change >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
              {change >= 0 ? "\u2191" : "\u2193"} {changePct.toFixed(2)}%
            </p>
          </div>
        </div>
      </div>

      <div className="p-1">
        <div ref={containerRef} className="w-full" />
      </div>
    </div>
  );
}
