import Link from "next/link";
import Image from "next/image";

export default function DisclaimerBar() {
  return (
    <section className="bg-[#0a070f] border-t border-white/5 py-12 px-6">
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left: 18+ and Warning */}
        <div className="flex flex-col md:flex-row items-center gap-6 max-w-xl">
          <div className="relative w-14 h-14">
            <Image src="/18+.png" alt="18+" fill className="object-contain" />
          </div>
          <div className="text-center md:text-left">
            <h4 className="text-white font-black uppercase tracking-widest text-sm mb-1">
              Attention : Interdit aux mineurs
            </h4>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider leading-relaxed">
              L&apos;accès est strictement réservé aux adultes de 18 ans et plus.
            </p>
          </div>
        </div>

        {/* Center: Risk Info */}
        <div className="flex-1 max-w-xl text-center lg:text-left">
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-loose">
            Les jeux d&apos;argent et de hasard peuvent être dangereux : pertes d&apos;argent, conflits familiaux, addiction… Retrouvez nos conseils sur <Link href="https://www.joueurs-info-service.fr/" className="text-emerald-400 border-b border-emerald-400/30">joueurs-info-service.fr</Link> (<span className="text-white">09 74 75 13 13</span> - appel non surtaxé).
          </p>
        </div>

        {/* Right: Regulatory */}
        <div className="flex flex-col gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
          <a href="https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees" target="_blank" rel="noopener" className="underline">Opérateurs agréés (anj.fr)</a>
          <a href="https://www.anj.fr/interdiction-volontaire-de-jeux" target="_blank" rel="noopener" className="underline">Interdiction volontaire de jeux</a>
        </div>
      </div>
    </section>
  );
}
