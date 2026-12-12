import { useEffect, useRef, useState } from "react";
import { Image } from "@/components/ui/image";
import { Loader2, QrCode, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const INPUT =
  "h-10 w-full rounded-md border border-[#E2E8F0] px-3 text-[13px] outline-none focus:border-[#4F46E5]";

const EMPTY = {
  deposit_institution: "",
  deposit_account_name: "",
  deposit_account_number: "",
  deposit_qr_url: "",
};

export default function DepositAccountDialog({ service, open, onOpenChange, onSave, busy }) {
  const [form, setForm] = useState(EMPTY);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    if (!service) return;
    setForm({
      deposit_institution: service.deposit_institution ?? "",
      deposit_account_name: service.deposit_account_name ?? "",
      deposit_account_number: service.deposit_account_number ?? "",
      deposit_qr_url: service.deposit_qr_url ?? "",
    });
  }, [service?.id, open]);

  const upload = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      setForm((prev) => ({ ...prev, deposit_qr_url: file_url }));
    } catch (error) {
      toast.error(error?.message ?? "The QR image could not be uploaded");
    } finally {
      setUploading(false);
    }
  };

  const save = () => {
    if (!form.deposit_account_name.trim() || !form.deposit_account_number.trim()) {
      toast.error("Account name and number are required");
      return;
    }
    onSave(service, {
      deposit_institution: form.deposit_institution.trim(),
      deposit_account_name: form.deposit_account_name.trim(),
      deposit_account_number: form.deposit_account_number.trim(),
      deposit_qr_url: form.deposit_qr_url,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-[16px]">Deposit account · {service?.name}</DialogTitle>
          <DialogDescription className="text-[13px]">
            Deposits made for this service are paid into this account and credited to its PHLEND balance.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div>
            <label className="text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">Bank or wallet</label>
            <input
              className={INPUT}
              value={form.deposit_institution}
              onChange={(event) => setForm({ ...form, deposit_institution: event.target.value })}
              placeholder="InstaPay · PayMongo"
            />
          </div>
          <div>
            <label className="text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">Account name</label>
            <input
              className={INPUT}
              value={form.deposit_account_name}
              onChange={(event) => setForm({ ...form, deposit_account_name: event.target.value })}
              placeholder="ZPAY · ZFCT"
            />
          </div>
          <div>
            <label className="text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">Account number</label>
            <input
              className={`${INPUT} font-display`}
              value={form.deposit_account_number}
              onChange={(event) => setForm({ ...form, deposit_account_number: event.target.value })}
              placeholder="784194220443"
            />
          </div>

          <div>
            <label className="text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">Payment QR</label>
            <div className="mt-1 flex items-center gap-3 rounded-md border border-[#E2E8F0] p-2.5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded border border-[#E2E8F0] bg-[#F8FAFC]">
                {form.deposit_qr_url ? (
                  <Image src={form.deposit_qr_url} alt="Deposit QR" fittingType="fit" className="h-full w-full" />
                ) : (
                  <QrCode className="h-5 w-5 text-[#CBD5E1]" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => fileRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] px-2.5 py-1.5 text-[11.5px] font-medium hover:bg-[#F8FAFC] disabled:opacity-50"
                  >
                    {uploading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Upload className="h-3 w-3" />}
                    {form.deposit_qr_url ? "Replace" : "Upload"}
                  </button>
                  {form.deposit_qr_url ? (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, deposit_qr_url: "" })}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] px-2.5 py-1.5 text-[11.5px] font-medium text-[#B91C1C] hover:bg-[#FEF2F2]"
                    >
                      <X className="h-3 w-3" /> Remove
                    </button>
                  ) : null}
                </div>
                <p className="mt-1 text-[10.5px] leading-relaxed text-[#94A3B8]">
                  Optional. Without a QR, payers see the account details only.
                </p>
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => upload(event.target.files?.[0])}
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          disabled={busy || uploading}
          onClick={save}
          className="rounded-md bg-[#4F46E5] px-3 py-2 text-[13px] font-medium text-white disabled:opacity-50"
        >
          {busy ? "Saving…" : "Save deposit account"}
        </button>
      </DialogContent>
    </Dialog>
  );
}