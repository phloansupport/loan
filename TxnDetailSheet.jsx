import { peso, shortDate } from "@/lib/format";
import StatusBadge from "@/components/zf/StatusBadge";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

function Row({ label, value, mono = true }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[#F1F5F9] py-2 last:border-0">
      <span className="text-[12px] text-[#64748B]">{label}</span>
      <span className={`text-right text-[12px] ${mono ? "font-display" : ""} text-[#0F172A]`}>{value || "—"}</span>
    </div>
  );
}

export default function TxnDetailSheet({ txn, onClose, actions }) {
  const open = Boolean(txn);
  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent side="right" className="flex w-full flex-col overflow-hidden p-0 sm:max-w-md">
        <SheetHeader className="shrink-0 border-b border-[#E2E8F0] px-5 py-4">
          <SheetTitle className="font-display text-[14px]">{txn?.reference ?? "Transaction"}</SheetTitle>
          <div className="mt-1 flex items-center gap-2">
            <StatusBadge status={txn?.status} />
            <span className="text-[12px] text-[#64748B]">{txn?.service_name}</span>
          </div>
        </SheetHeader>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
          <p className="font-display text-[28px] font-semibold leading-none">{peso(txn?.amount)}</p>
          <p className="mt-1 text-[12px] text-[#64748B]">
            fee {peso(txn?.fee)} · total {peso(txn?.net_amount)} · {txn?.currency}
          </p>

          <div className="mt-4">
            <Row label="Destination" value={txn?.destination_label} />
            <Row label="Account name" value={txn?.destination_name} />
            <Row label="Account number" value={txn?.destination_account} />
            <Row label="Rail" value={txn?.provider} />
            <Row label="PayMongo fee" value={peso(txn?.provider_fee)} />
            <Row label="External ref" value={txn?.external_reference} />
            <Row label="PayMongo transfer" value={txn?.provider_transfer_id} />
            <Row label="Latency" value={txn?.latency_ms ? `${txn.latency_ms} ms` : "—"} />
            <Row label="Mode" value={txn?.mode} />
            <Row label="Created" value={shortDate(txn?.created_date)} />
            <Row label="Callback" value={txn?.callback_status} />
          </div>

          {txn?.provider_message ? (
            <p className="mt-3 rounded-md border border-[#FECACA] bg-[#FEF2F2] p-2.5 text-[12px] text-[#B91C1C]">
              {txn.provider_message}
            </p>
          ) : null}

          {txn?.callback_response ? (
            <div className="mt-3 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">Callback response</p>
              <p className="mt-1 break-words font-display text-[11px] text-[#475569]">{txn.callback_response}</p>
            </div>
          ) : null}

          {Array.isArray(txn?.events) && txn.events.length ? (
            <div className="mt-4">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">Event trail</p>
              <ul className="mt-2 space-y-2">
                {txn.events.map((event, index) => (
                  <li key={index} className="border-l-2 border-[#C7D2FE] pl-2.5 font-display text-[11px] leading-relaxed text-[#475569]">
                    {event}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {actions ? <div className="shrink-0 border-t border-[#E2E8F0] bg-white p-3">{actions}</div> : null}
      </SheetContent>
    </Sheet>
  );
}