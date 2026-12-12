import { base44 } from "@/api/base44Client";
import { useZfQuery } from "@/hooks/useZf";
import { useLiveEntities } from "@/hooks/useLiveEntities";
import { peso } from "@/lib/format";

export default function WalletChip() {
  const { data, refresh } = useZfQuery(async () => {
    const page = await base44.entities.PayMongoWallet.list({ limit: 1, sort: "-last_synced_at" });
    return page?.items?.[0] ?? null;
  });

  // A webhook sync rewrites the wallet record, so the chip updates instantly.
  useLiveEntities(["PayMongoWallet"], refresh);

  return (
    <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 font-display text-[11px] text-[#475569]">
      {data ? peso(data.available_balance) : "₱ —"}
    </span>
  );
}