import Link from "next/link";

interface EndpointCardProps {
  title: string;
  description: string;
  href: string;
  method?: "GET";
  icon: string;
  color: string;
}

export default function EndpointCard({ title, description, href, method = "GET", icon, color }: EndpointCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 transition-all hover:shadow-lg hover:shadow-zinc-200/50 dark:hover:shadow-zinc-900/50 hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between">
        <span className="text-2xl">{icon}</span>
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400">
          {method}
        </span>
      </div>
      <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-base leading-tight">{title}</h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{description}</p>
      <span className={`mt-1 text-sm font-medium ${color} group-hover:underline underline-offset-4`}>
        Explorar →
      </span>
    </Link>
  );
}
