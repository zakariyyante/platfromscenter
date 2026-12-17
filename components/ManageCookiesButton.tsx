"use client";

export default function ManageCookiesButton() {
  return (
    <button
      onClick={() => window.dispatchEvent(new Event("pp-open-consent"))}
      className="text-gray-500 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-widest"
    >
      Gérer les cookies
    </button>
  );
}
