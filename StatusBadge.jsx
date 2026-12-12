const STYLES = {
  succeeded: { label: "SUCCEEDED", cls: "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]" },
  processing: { label: "PROCESSING", cls: "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]" },
  queued: { label: "QUEUED", cls: "bg-[#EEF2FF] text-[#4338CA] border-[#C7D2FE]" },
  failed: { label: "FAILED", cls: "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]" },
  cancelled: { label: "CANCELLED", cls: "bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]" },
  active: { label: "ACTIVE", cls: "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]" },
  paused: { label: "PAUSED", cls: "bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]" },
  live: { label: "LIVE", cls: "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]" },
  connected: { label: "CONNECTED", cls: "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]" },
  sandbox: { label: "SANDBOX", cls: "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]" },
};

const FALLBACK = { label: "UNKNOWN", cls: "bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]" };

export default function StatusBadge({ status, dot = true, className = "" }) {
  const s = STYLES[status] ?? FALLBACK;
  const pulse = status === "processing" || status === "queued";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-display text-[10px] font-semibold tracking-[0.08em] ${s.cls} ${className}`}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 rounded-full bg-current ${pulse ? "animate-pulse" : ""}`}
          aria-hidden="true"
        />
      )}
      {s.label}
    </span>
  );
}