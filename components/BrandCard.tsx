"use client";

import Image from "next/image";
import { Brand } from "@/app/data/brands";
import { track } from "@vercel/analytics";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function BrandCard({ brand }: { brand: Brand }) {
  const handleClick = () => {
    track("Brand Click", { brand: brand.name });
    window.gtag?.("event", "conversion", {
      send_to: "AW-18359108026/gecmCKbt--AcELqDp7JE",
      transport_type: "beacon",
    });
  };

  return (
    <div className="bg-[#060c08] border border-white/5 rounded-[2rem] p-8 relative overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-6">
        <div className="flex flex-col items-center md:items-start">
          <div className="relative w-32 h-16 mb-4">
            <Image src={brand.logo} alt={`${brand.name} logo`} fill className="object-contain" />
          </div>
          <p className="text-[11px] text-gray-400 text-center md:text-left">
            {brand.domain} est exploité par {brand.operatorLegalName}, opérateur agréé par l&apos;ANJ ({brand.anjCategories}).
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end text-center md:text-right">
          <span className="mb-3 text-[9px] font-black uppercase tracking-widest text-gray-400">Publicité</span>
          <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight max-w-xs">
            {brand.offerTitle}
          </h3>
          <p className="mt-2 text-[11px] text-gray-500 max-w-xs">{brand.offerConditions} 18+.</p>
        </div>
      </div>

      <a
        href={brand.affiliateUrl}
        target="_blank"
        rel="sponsored noopener"
        onClick={handleClick}
        className="block w-full py-5 rounded-2xl bg-linear-to-r from-[#ffd700] via-[#facc15] to-[#b8860b] text-black text-center font-black text-xs uppercase tracking-[0.2em]"
      >
        Voir l&apos;offre sur {brand.domain}
      </a>

      <p className="mt-4 text-[10px] text-gray-500 text-center leading-relaxed">
        Les jeux d&apos;argent et de hasard peuvent être dangereux : pertes d&apos;argent, conflits familiaux, addiction… Retrouvez nos conseils sur{" "}
        <a href="https://www.joueurs-info-service.fr/" target="_blank" rel="noopener" className="underline">joueurs-info-service.fr</a>{" "}
        (09 74 75 13 13 - appel non surtaxé).
      </p>
    </div>
  );
}
