import { useState } from "react";
import { monogram } from "@/lib/institutions";

export default function InstitutionLogo({ name, logo, logoAlt = null, className = "h-10 w-10" }) {
  const [step, setStep] = useState(0);
  const sources = [logo, logoAlt].filter(Boolean);
  const src = sources[step];
  const base = `${className} shrink-0 overflow-hidden rounded-md border border-[#E2E8F0] bg-white`;

  if (!src) {
    return (
      <span className={`${base} flex items-center justify-center bg-[#F1F5F9] font-display text-[12px] font-semibold text-[#475569]`}>
        {monogram(name)}
      </span>
    );
  }

  return (
    <img
      key={src}
      src={src}
      alt={`${name} logo`}
      loading="lazy"
      decoding="async"
      onError={() => setStep((current) => current + 1)}
      className={`${base} object-contain p-1`}
    />
  );
}