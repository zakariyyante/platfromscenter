import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-40 pb-24 px-6 bg-[#010401]">
        <article className="container mx-auto max-w-3xl text-gray-300 text-sm leading-relaxed space-y-6">
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-10">{title}</h1>
          {children}
        </article>
      </main>
      <Footer />
    </div>
  );
}
