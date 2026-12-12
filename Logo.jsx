import { Image } from "@/components/ui/image";

const LOGO_URL =
  "https://base44.app/api/apps/6b14d0da0fbc5678fdb8771c/files/mp/public/6b14d0da0fbc5678fdb8771c/63b1977a6a051f100be721533a1489f4_phloan-logo-clean.png";

/**
 * PHLEND brand lockup: the original app logo plus the wordmark.
 * `tone="dark"` is for navy/blue surfaces, `tone="light"` for white ones.
 */
export default function Logo({ className = "h-9 w-9", wordmark = true, tone = "light" }) {
  const onDark = tone === "dark";

  return (
    <div className="flex items-center gap-2.5">
      <Image src={LOGO_URL} alt="PHLEND logo" className={className} fittingType="fit" />
      {wordmark ? (
        <span
          className={`font-display text-[16px] font-bold tracking-tight ${
            onDark ? "text-white" : "text-[#0F172A]"
          }`}
        >
          PH<span className={onDark ? "text-[#6FC0FF]" : "text-[#007DFE]"}>LEND</span>
        </span>
      ) : null}
    </div>
  );
}