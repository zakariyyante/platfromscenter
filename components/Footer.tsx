import Link from "next/link";
import Image from "next/image";
import ManageCookiesButton from "./ManageCookiesButton";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#010401] pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        {/* Centered Logo */}
        <div className="flex justify-center mb-20">
          <Link href="/">
            <div className="relative w-48 h-24">
              <Image 
                src="/logo-portal-v1.png" 
                alt="Logo" 
                fill
                className="object-contain opacity-50" 
              />
            </div>
          </Link>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-10 mb-24 max-w-6xl mx-auto">
          <div className="md:col-span-2">
            <h4 className="text-white font-black uppercase tracking-[0.2em] mb-8 text-[11px] flex items-center gap-2">
              <span className="w-4 h-[1px] bg-emerald-400" /> DIVULGATION D&apos;AFFILIATION
            </h4>
            <p className="text-gray-500 text-[10px] leading-loose font-bold tracking-widest uppercase">
              Platforms Portal est un site d&apos;information affilié et ne propose aucun jeu d&apos;argent. Nous percevons une commission lorsque vous vous inscrivez chez un opérateur via nos liens ; cette rémunération peut influencer l&apos;ordre de présentation. Tous les liens sortants renvoient exclusivement vers des opérateurs agréés par l&apos;Autorité nationale des jeux (ANJ) en France. Interdit aux mineurs de moins de 18 ans.
            </p>
            <div className="flex items-center gap-2 mt-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-emerald-400 text-[10px] font-black uppercase tracking-widest">Contenu Publicitaire</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24 max-w-4xl mx-auto">
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.2em] mb-10 text-[11px]">Navigation</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-gray-500 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-widest">Accueil</Link></li>
              <li><Link href="#brands" className="text-gray-500 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-widest">Marques</Link></li>
              <li><Link href="/contact" className="text-gray-500 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-widest">Contact</Link></li>
              <li><Link href="#about" className="text-gray-500 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-widest">À Propos</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.2em] mb-10 text-[11px]">Légal</h4>
            <ul className="space-y-4">
              <li><Link href="/privacy" className="text-gray-500 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-widest">Confidentialité</Link></li>
              <li><Link href="/terms" className="text-gray-500 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-widest">Conditions</Link></li>
              <li><Link href="/mentions-legales" className="text-gray-500 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-widest">Mentions légales</Link></li>
              <li><Link href="/cookies" className="text-gray-500 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-widest">Cookies</Link></li>
              <li><ManageCookiesButton /></li>
            </ul>
          </div>
        </div>

        {/* Compliance Logos */}
        <div className="flex flex-wrap items-center justify-center gap-10 mb-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          <Image src="/18+.png" alt="18+" width={40} height={40} className="object-contain" />
          <a href="https://www.joueurs-info-service.fr/" target="_blank" rel="noopener"><Image src="/joueurs.webp" alt="Joueurs Info Service" width={140} height={40} className="object-contain" /></a>
          <a href="https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees" target="_blank" rel="noopener" className="text-gray-400 text-[10px] font-bold uppercase tracking-widest underline">Liste officielle des opérateurs agréés (ANJ)</a>
        </div>

        {/* Bottom Bar */}
        <div className="text-center border-t border-white/5 pt-10">
          <p className="text-gray-700 text-[9px] font-bold uppercase tracking-[0.2em]">
            © {currentYear} www.platformsportal.net • Tous Droits Réservés
          </p>
        </div>
      </div>
    </footer>
  );
}
