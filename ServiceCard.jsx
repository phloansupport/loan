import { useState } from "react";
import { KeyRound, Landmark, Loader2, Power, Wallet } from "lucide-react";
import StatusBadge from "@/components/zf/StatusBadge";
import { peso } from "@/lib/format";

const maskAccount = (value) => {
  const v = String(value || "");
  return v.length > 4 ? `${v.slice(0, 4)}•••${v.slice(-4)}` : v;
};

export default function ServiceCard({ service, onRotate, onToggle, onSaveCallback, onFund, onEditDeposit, busy }) {
  const [callback, setCallback] = useState(service.callback_url ?? "");
  const dirty = callback !== (service.callback_url ?? "");

  return (
    <div className="rounded-lg border border-[#E2E8F0] bg-white">
      <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] px-4 py-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-[15px] font-semibold">{service.name}</h3>
            <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-display text-[10px] uppercase tracking-[0.1em] text-[#64748B]">
              {service.code}
            </span>
          </div>
          <p className="mt-0.5 text-[12px] text-[#64748B]">{service.description || "ZFCT service"}</p>
        </div>
        <StatusBadge status={service.status} />
      </div>

      <div className="grid grid-cols-2 divide-x divide-[#E2E8F0] border-b border-[#E2E8F0]">
        <div className="px-4 py-3">
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">Balance</p>
          <p className="mt-1 font-display text-[16px] font-semibold">{peso(service.balance)}</p>
        </div>
        <div className="px-4 py-3">
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">Held in flight</p>
          <p className="mt-1 font-display text-[16px] font-semibold text-[#B45309]">{peso(service.held_balance)}</p>
        </div>
      </div>

      <div className="space-y-3 px-4 py-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">API key</p>
          <div className="mt-1 flex items-center justify-between gap-2">
            <span className="font-display text-[12px] text-[#0F172A]">
              {service.api_key_last4 ? `${service.api_key_prefix ?? "zf_live_"}••••${service.api_key_last4}` : "No key generated"}
            </span>
            <button
              type="button"
              disabled={busy}
              onClick={() => onRotate(service)}
              className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] px-2 py-1 text-[11px] font-medium hover:bg-[#F8FAFC] disabled:opacity-50"
            >
              <KeyRound className="h-3 w-3" /> {service.api_key_last4 ? "Rotate" : "Generate"}
            </button>
          </div>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">Result callback URL</p>
          <div className="mt-1 flex gap-2">
            <input
              value={callback}
              onChange={(e) => setCallback(e.target.value)}
              placeholder="https://zpay.zfct.ph/webhooks/zfunds"
              className="h-9 min-w-0 flex-1 rounded-md border border-[#E2E8F0] px-2 font-display text-[11.5px] outline-none focus:border-[#4F46E5]"
            />
            <button
              type="button"
              disabled={!dirty || busy}
              onClick={() => onSaveCallback(service, callback)}
              className="rounded-md bg-[#0F172A] px-2.5 py-1 text-[11px] font-medium text-white disabled:opacity-40"
            >
              Save
            </button>
          </div>
          <p className="mt-1 text-[11px] text-[#94A3B8]">PHLEND posts the final result here for this service.</p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">Deposit account</p>
          <div className="mt-1 flex items-center justify-between gap-2">
            <span className={`truncate text-[12px] ${service.deposit_account_number ? "text-[#0F172A]" : "text-[#B45309]"}`}>
              {service.deposit_account_number
                ? `${service.deposit_institution || "Receiving account"} · ${maskAccount(service.deposit_account_number)}`
                : "No account set"}
            </span>
            <button
              type="button"
              disabled={busy}
              onClick={() => onEditDeposit(service)}
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#E2E8F0] px-2 py-1 text-[11px] font-medium hover:bg-[#F8FAFC] disabled:opacity-50"
            >
              <Landmark className="h-3 w-3" /> {service.deposit_account_number ? "Edit" : "Set up"}
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-2 border-t border-[#E2E8F0] p-3">
        <button
          type="button"
          disabled={busy}
          onClick={() => onFund(service)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-[#E2E8F0] px-2 py-2 text-[12px] font-medium hover:bg-[#F8FAFC] disabled:opacity-50"
        >
          <Wallet className="h-3.5 w-3.5" /> Fund balance
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => onToggle(service)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-[#E2E8F0] px-2 py-2 text-[12px] font-medium hover:bg-[#F8FAFC] disabled:opacity-50"
        >
          {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Power className="h-3.5 w-3.5" />}
          {service.status === "active" ? "Pause" : "Activate"}
        </button>
      </div>
    </div>
  );
}