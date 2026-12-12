import { Receipt } from "lucide-react";
import { peso } from "@/lib/format";

export default function ProviderFeeCard({ total, count, rows, serviceNames }) {
  const nameFor = (code) => serviceNames?.[code] ?? code ?? "—";

  return (
    <section className="rounded-lg border border-[#E2E8F0] bg-white">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] px-4 py-3">
        <div>
          <div className="flex items-center gap-2">
            <Receipt className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
            <h2 className="text-[14px] font-semibold">PayMongo processing fees</h2>
          </div>
          <p className="mt-0.5 text-[12px] text-[#64748B]">
            Estimated fee PayMongo earned on every ZFCT transaction, using the rates in Settings.
          </p>
        </div>
        <div className="text-right">
          <p className="font-display text-[26px] font-semibold leading-none">{peso(total ?? 0)}</p>
          <p className="mt-1 text-[11.5px] text-[#94A3B8]">across {count ?? 0} transactions</p>
        </div>
      </div>

      {!rows?.length ? (
        <p className="px-4 py-6 text-center text-[13px] text-[#64748B]">No transactions routed yet.</p>
      ) : (
        <ul className="divide-y divide-[#F1F5F9]">
          {rows.map((row) => (
            <li key={row.service_code ?? "none"} className="flex items-center justify-between gap-3 px-4 py-2.5">
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium">{nameFor(row.service_code)}</p>
                <p className="text-[11px] text-[#94A3B8]">{row.count ?? 0} transactions</p>
              </div>
              <p className="font-display text-[13px] font-semibold">{peso(row.sum_provider_fee ?? 0)}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}