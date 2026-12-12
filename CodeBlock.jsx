import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CodeBlock({ code, label = "request" }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-md border border-[#1E293B] bg-[#0F172A]">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
        <span className="font-display text-[10px] uppercase tracking-[0.14em] text-[#94A3B8]">{label}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-[11px] text-[#CBD5E1] hover:bg-white/10"
        >
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 font-display text-[11.5px] leading-relaxed text-[#E2E8F0]">
        <code>{code}</code>
      </pre>
    </div>
  );
}