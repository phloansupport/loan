export default function StatTile({ label, value, unit, sub, accent = "text-[#0F172A]", icon: Icon }) {
  return (
    <div className="rounded-lg border border-[#E2E8F0] bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B]">{label}</p>
        {Icon ? <Icon className="h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" /> : null}
      </div>
      <p className={`mt-2 font-display text-[26px] font-semibold leading-none tracking-tight ${accent}`}>
        {value}
        {unit ? <span className="ml-1 text-[13px] font-medium text-[#64748B]">{unit}</span> : null}
      </p>
      {sub ? <p className="mt-2 text-[12px] text-[#64748B]">{sub}</p> : null}
    </div>
  );
}