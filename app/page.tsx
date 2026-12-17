import { brands } from "@/app/data/brands";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BrandCard from "@/components/BrandCard";
import DisclaimerBar from "@/components/DisclaimerBar";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow">
        <Hero />

        <section id="brands" className="py-32 px-6 bg-[#010401]">
          <div className="container mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4">
                Opérateurs <span className="text-emerald-400">agréés ANJ</span>
              </h2>
              <p className="text-gray-500 text-sm max-w-xl mx-auto font-medium leading-relaxed">
                Nous ne présentons que des opérateurs titulaires d&apos;un agrément de l&apos;Autorité nationale des jeux et opérant sur un domaine en .fr.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 max-w-5xl mx-auto">
              {brands.map((brand) => (
                <BrandCard key={brand.id} brand={brand} />
              ))}
            </div>
          </div>
        </section>

        <DisclaimerBar />
        <AboutSection />
      </main>

      <Footer />
    </div>
  );
}
