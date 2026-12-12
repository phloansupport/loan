import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { zfInternalTransfer } from "@/lib/server-fns";
import { peso } from "@/lib/format";

const FIELD =
  "h-9 w-full rounded-md border border-[#E2E8F0] bg-white px-2.5 text-[13px] outline-none focus:border-[#4F46E5]";

export default function TransferDialog({ open, onOpenChange, services, onDone }) {
  const [fromId, setFromId] = useState("");
  const [toId, setToId] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setFromId(services[0]?.id ?? "");
    setToId(services[1]?.id ?? "");
    setAmount("");
    setNote("");
    setError("");
  }, [open, services.length]);

  const from = services.find((service) => service.id === fromId) ?? null;
  const to = services.find((service) => service.id === toId) ?? null;

  const submit = async () => {
    const value = Number(amount);
    if (!from || !to) return setError("Choose the sending and receiving service.");
    if (from.id === to.id) return setError("Choose two different services.");
    if (!Number.isFinite(value) || value <= 0) return setError("Enter an amount greater than zero.");
    if (value > Number(from.balance || 0)) {
      return setError(`${from.name} only has ${peso(from.balance)} available.`);
    }

    setBusy(true);
    setError("");
    try {
      const txn = await zfInternalTransfer({
        data: { service_id: from.id, to_service_code: to.code, amount: value, description: note },
      });
      toast.success(`${peso(value)} moved to ${to.name} · ${txn.reference}`);
      onDone?.();
      onOpenChange(false);
    } catch (err) {
      setError(err?.message ?? "The transfer could not be completed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle className="text-[16px]">Move funds between services</DialogTitle>
          <DialogDescription className="text-[12.5px]">
            Settles inside PHLEND instantly. No PayMongo transfer and no rail fee.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#94A3B8]">
                From
              </span>
              <select value={fromId} onChange={(e) => setFromId(e.target.value)} className={FIELD}>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name} · {peso(service.balance)}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#94A3B8]">
                To
              </span>
              <select value={toId} onChange={(e) => setToId(e.target.value)} className={FIELD}>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#94A3B8]">
              Amount
            </span>
            <input
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className={`${FIELD} font-display`}
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#94A3B8]">
              Note (optional)
            </span>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Settlement for the day"
              className={FIELD}
            />
          </label>

          {error ? (
            <p className="rounded-md bg-[#FEF2F2] px-2.5 py-2 text-[12px] text-[#B91C1C]">{error}</p>
          ) : null}
        </div>

        <DialogFooter className="gap-2 sm:gap-2">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="rounded-md border border-[#E2E8F0] bg-white px-3 py-2 text-[13px] font-medium text-[#475569]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-md bg-[#0057E9] px-3 py-2 text-[13px] font-medium text-white hover:bg-[#0050D2] disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
            Move funds
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}