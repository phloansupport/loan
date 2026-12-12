import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import InstitutionLogo from "@/components/zf/InstitutionLogo";

const RAIL_STYLE = {
  instapay: "border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]",
  pesonet: "border-[#DDD6FE] bg-[#F5F3FF] text-[#6D28D9]",
};

const RAIL_LABEL = { instapay: "InstaPay", pesonet: "PESOnet" };

export default function InstitutionCard({ item }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-[#E2E8F0] bg-white p-3 transition-colors hover:border-[#C7D2FE]">
      <InstitutionLogo name={item.name} logo={item.logo} logoAlt={item.logoAlt} />

      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-medium leading-tight" title={item.name}>
          {item.name}
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-1">
          {item.rails.map((rail) => (
            <span
              key={rail}
              className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${RAIL_STYLE[rail]}`}
            >
              {RAIL_LABEL[rail]}
            </span>
          ))}
          <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[10px] font-medium text-[#64748B]">
            {item.kind === "ewallet" ? "E-wallet" : "Bank"}
          </span>
        </div>
        <p className="mt-1.5 truncate font-display text-[10px] text-[#94A3B8]" title={item.bics.join(" · ")}>
          {item.bics.join(" · ")}
        </p>
      </div>

      <Link
        to="/payouts"
        search={{ institution: item.name, rail: item.primaryRail, bic: item.primaryBic }}
        aria-label={`Send a payout to ${item.name}`}
        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#4F46E5]"
      >
        <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}