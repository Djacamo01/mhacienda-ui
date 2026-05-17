import Link from "next/link";

const servicios = [
  {
    title: "Consultar Contribuyente",
    description: "Nombre, régimen, situación tributaria y actividades económicas de un contribuyente por número de identificación.",
    href: "/contribuyentes",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75-3h.008v.008h-.008V4.5Zm.375-1.5h.008v.008h-.008V3Z" />
      </svg>
    ),
    color: "blue",
  },
  {
    title: "Verificar Exoneración",
    description: "Validez, porcentaje y fechas de una exoneración por número de autorización.",
    href: "/exoneraciones",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    color: "purple",
  },
  {
    title: "Catálogo CABYS",
    description: "Busca bienes y servicios por código o descripción. Incluye categorías e impuestos.",
    href: "/cabys",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
    color: "pink",
  },
  {
    title: "Tipo de Cambio",
    description: "Cotización oficial del dólar y euro. Compra, venta e histórico diario.",
    href: "/indicadores",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "emerald",
  },
  {
    title: "Productores Agropecuarios",
    description: "Información del MAG sobre productores agropecuarios registrados.",
    href: "/agropecuario",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
    color: "amber",
  },
  {
    title: "Registro de Pesca",
    description: "Datos de INCOPESCA sobre productores pesqueros y acuicultores.",
    href: "/pesca",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59" />
      </svg>
    ),
    color: "cyan",
  },
];

const colorClasses: Record<string, { bg: string; text: string; ring: string; hover: string }> = {
  blue: {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    text: "text-blue-700 dark:text-blue-300",
    ring: "ring-blue-500/20",
    hover: "group-hover:shadow-blue-500/10",
  },
  purple: {
    bg: "bg-purple-50 dark:bg-purple-950/30",
    text: "text-purple-700 dark:text-purple-300",
    ring: "ring-purple-500/20",
    hover: "group-hover:shadow-purple-500/10",
  },
  pink: {
    bg: "bg-pink-50 dark:bg-pink-950/30",
    text: "text-pink-700 dark:text-pink-300",
    ring: "ring-pink-500/20",
    hover: "group-hover:shadow-pink-500/10",
  },
  emerald: {
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    text: "text-emerald-700 dark:text-emerald-300",
    ring: "ring-emerald-500/20",
    hover: "group-hover:shadow-emerald-500/10",
  },
  amber: {
    bg: "bg-amber-50 dark:bg-amber-950/30",
    text: "text-amber-700 dark:text-amber-300",
    ring: "ring-amber-500/20",
    hover: "group-hover:shadow-amber-500/10",
  },
  cyan: {
    bg: "bg-cyan-50 dark:bg-cyan-950/30",
    text: "text-cyan-700 dark:text-cyan-300",
    ring: "ring-cyan-500/20",
    hover: "group-hover:shadow-cyan-500/10",
  },
};

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-cr-blue/10 dark:border-cr-blue/20 bg-gradient-to-b from-blue-50/50 to-white dark:from-cr-blue/5 dark:to-zinc-950">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cr-blue/20 dark:border-cr-blue/30 bg-cr-blue/[0.03] dark:bg-cr-blue/10 px-4 py-1.5 text-sm text-cr-blue dark:text-blue-300 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cr-blue opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cr-blue" />
              </span>
              API pública del Ministerio de Hacienda
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-6xl">
              Datos fiscales
              <br />
              <span style={{ color: "#002B7F" }}>
                de{" "}
              </span>
              <span style={{ color: "#CE1126" }}>
                Costa{" "}
              </span>
              <span style={{ color: "#002B7F" }}>
                Rica
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-zinc-500 dark:text-zinc-400 max-w-xl">
              Explora información oficial de contribuyentes, tipos de cambio, exoneraciones,
              catálogo de bienes y servicios, y más. Todo desde la API pública de Hacienda.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contribuyentes"
                className="inline-flex items-center gap-2 rounded-xl bg-cr-blue px-5 py-3 text-sm font-semibold text-white hover:bg-cr-blue-light transition-colors"
              >
                Consultar contribuyente
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="/indicadores"
                className="inline-flex items-center gap-2 rounded-xl border border-cr-blue/30 dark:border-cr-blue/40 px-5 py-3 text-sm font-semibold text-cr-blue dark:text-blue-300 hover:bg-cr-blue/[0.05] dark:hover:bg-cr-blue/10 transition-colors"
              >
                Ver tipo de cambio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Servicios disponibles</h2>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">
            Todos los endpoints de la API pública en un solo lugar.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className={`group relative flex flex-col gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 ${colorClasses[s.color].hover}`}
            >
              <div className={`inline-flex rounded-xl ${colorClasses[s.color].bg} p-3 w-fit`}>
                <div className={colorClasses[s.color].text}>{s.icon}</div>
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{s.title}</h3>
                <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{s.description}</p>
              </div>
              <span className={`text-sm font-medium ${colorClasses[s.color].text} inline-flex items-center gap-1`}>
                Acceder
                <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-amber-200 dark:border-amber-800/50 bg-amber-50 dark:bg-amber-950/20 p-8">
          <div className="flex items-start gap-4">
            <span className="text-2xl shrink-0">⚡</span>
            <div>
              <h2 className="text-lg font-semibold text-amber-800 dark:text-amber-300">Límites de consumo</h2>
              <p className="mt-1 text-sm text-amber-700 dark:text-amber-400">
                La API aplica límites para garantizar acceso equitativo.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
                <div className="rounded-xl bg-white/60 dark:bg-amber-950/40 p-4">
                  <p className="font-medium text-amber-800 dark:text-amber-300">Ráfagas cortas</p>
                  <p className="mt-1 text-amber-700 dark:text-amber-400">20 solicitudes/segundo en 5 segundos</p>
                  <p className="text-xs text-amber-600 dark:text-amber-500 mt-1">→ Bloqueo de IP por 10 minutos</p>
                </div>
                <div className="rounded-xl bg-white/60 dark:bg-amber-950/40 p-4">
                  <p className="font-medium text-amber-800 dark:text-amber-300">Promedio sostenido</p>
                  <p className="mt-1 text-amber-700 dark:text-amber-400">10 solicitudes/segundo en 120 segundos</p>
                  <p className="text-xs text-amber-600 dark:text-amber-500 mt-1">→ Bloqueo de IP por 10 minutos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
