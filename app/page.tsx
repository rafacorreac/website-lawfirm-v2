import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Sobre } from "@/components/sections/Sobre";
import { StatsMarquee } from "@/components/sections/StatsMarquee";
import { AreasShowcase } from "@/components/sections/AreasShowcase";
import { AdvogadosPreview } from "@/components/sections/AdvogadosPreview";
import { Artigos } from "@/components/sections/Artigos";
import { ContatoCta } from "@/components/sections/ContatoCta";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Sobre />
        <StatsMarquee />
        <AreasShowcase />
        <AdvogadosPreview />
        <Artigos />
        <ContatoCta />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
