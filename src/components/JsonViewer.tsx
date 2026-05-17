"use client";

import { useState } from "react";

function formatValue(value: unknown, depth = 0): string {
  if (value === null) return "null";
  if (typeof value === "string") return `"${value}"`;
  if (typeof value === "number") return `${value}`;
  if (typeof value === "boolean") return `${value}`;
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const indent = "  ".repeat(depth + 1);
    const inner = value.map((v) => `${indent}${formatValue(v, depth + 1)}`).join(",\n");
    return `[\n${inner}\n${"  ".repeat(depth)}]`;
  }
  if (typeof value === "object") {
    const keys = Object.keys(value as Record<string, unknown>);
    if (keys.length === 0) return "{}";
    const indent = "  ".repeat(depth + 1);
    const inner = keys
      .map((k) => `${indent}"${k}": ${formatValue((value as Record<string, unknown>)[k], depth + 1)}`)
      .join(",\n");
    return `{\n${inner}\n${"  ".repeat(depth)}`;
  }
  return String(value);
}

function tokenize(value: unknown): Array<{ text: string; type: "key" | "string" | "number" | "bool" | "null" | "bracket" | "comma" | "colon" | "whitespace" }> {
  const raw = JSON.stringify(value, null, 2);
  const tokens: Array<{ text: string; type: "key" | "string" | "number" | "bool" | "null" | "bracket" | "comma" | "colon" | "whitespace" }> = [];
  const re = /("(?:[^"\\]|\\.)*")\s*:|("(?:[^"\\]|\\.)*")|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|(\btrue\b|\bfalse\b)|(\bnull\b)|([\[\]{}])|(,)|(:)|(\s+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw)) !== null) {
    if (m[1]) tokens.push({ text: m[1], type: "key" });
    else if (m[2]) tokens.push({ text: m[2], type: "string" });
    else if (m[3]) tokens.push({ text: m[3], type: "number" });
    else if (m[4]) tokens.push({ text: m[4], type: "bool" });
    else if (m[5]) tokens.push({ text: m[5], type: "null" });
    else if (m[6]) tokens.push({ text: m[6], type: "bracket" });
    else if (m[7]) tokens.push({ text: m[7], type: "comma" });
    else if (m[8]) tokens.push({ text: m[8], type: "colon" });
    else if (m[9]) tokens.push({ text: m[9], type: "whitespace" });
  }
  return tokens;
}

const typeColors: Record<string, string> = {
  key: "text-sky-600 dark:text-sky-400",
  string: "text-emerald-600 dark:text-emerald-400",
  number: "text-amber-600 dark:text-amber-400",
  bool: "text-purple-600 dark:text-purple-400",
  null: "text-zinc-500 dark:text-zinc-500",
  bracket: "text-zinc-700 dark:text-zinc-300",
  comma: "text-zinc-700 dark:text-zinc-300",
  colon: "text-zinc-700 dark:text-zinc-300",
  whitespace: "",
};

export default function JsonViewer({ data }: { data: unknown }) {
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [copied, setCopied] = useState(false);

  const toggle = (path: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (data === null || data === undefined) {
    return <span className="italic text-zinc-500">Sin datos</span>;
  }

  return (
    <div className="relative">
      <button
        onClick={copyToClipboard}
        className="absolute top-3 right-3 z-10 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors"
      >
        {copied ? "Copiado!" : "Copiar"}
      </button>
      <pre className="overflow-x-auto rounded-xl bg-zinc-950 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 text-sm leading-relaxed font-mono max-h-[600px] overflow-y-auto">
        <code>
          {tokenize(data).map((token, i) => (
            <span key={i} className={typeColors[token.type] || ""}>
              {token.text}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
