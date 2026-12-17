"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "pp-consent";
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 182; // ~6 months

type Choice = "granted" | "denied";

function applyConsent(choice: Choice) {
  window.gtag?.("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let needsChoice = true;
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null") as { choice: Choice; at: number } | null;
      if (saved && Date.now() - saved.at < MAX_AGE_MS) {
        applyConsent(saved.choice);
        needsChoice = false;
      }
    } catch {
      // unreadable storage: ask again
    }
    const timer = needsChoice ? setTimeout(() => setOpen(true), 0) : undefined;
    const reopen = () => setOpen(true);
    window.addEventListener("pp-open-consent", reopen);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pp-open-consent", reopen);
    };
  }, []);

  const choose = (choice: Choice) => {
    localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
    applyConsent(choice);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div role="dialog" aria-label="Gestion des cookies" className="fixed bottom-0 inset-x-0 z-[60] bg-[#0b120d] border-t border-white/10 p-5">
      <div className="container mx-auto max-w-4xl flex flex-col md:flex-row items-center gap-4">
        <p className="text-xs text-gray-300 leading-relaxed flex-1">
          Nous utilisons la balise Google Ads pour mesurer l&apos;efficacité de nos annonces, uniquement si vous l&apos;acceptez.
          Les statistiques de fréquentation (sans cookie) restent actives. <Link href="/cookies" className="underline">En savoir plus</Link>
        </p>
        <div className="flex gap-3 shrink-0">
          <button onClick={() => choose("denied")} className="px-5 py-2 rounded-lg border border-white/30 text-white text-xs font-bold uppercase">
            Refuser
          </button>
          <button onClick={() => choose("granted")} className="px-5 py-2 rounded-lg border border-white/30 text-white text-xs font-bold uppercase">
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
