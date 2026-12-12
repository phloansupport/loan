import { useState } from "react";
import { Check, Copy, ShieldAlert } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function ApiKeyDialog({ open, onOpenChange, apiKey, serviceName }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(apiKey);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-[16px]">API key for {serviceName}</DialogTitle>
          <DialogDescription className="text-[13px]">
            Paste this into the service now. PHLEND stores only a hash, so it cannot be shown again.
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
          <p className="break-all font-display text-[12px] leading-relaxed text-[#0F172A]">{apiKey}</p>
        </div>

        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#4F46E5] px-3 py-2 text-[13px] font-medium text-white hover:bg-[#4338CA]"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy key"}
        </button>

        <p className="flex items-start gap-2 text-[12px] text-[#B45309]">
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          Treat this key like a password. Rotate it immediately if it leaks.
        </p>
      </DialogContent>
    </Dialog>
  );
}