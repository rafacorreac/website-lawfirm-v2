"use client";

import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ADVOGADOS } from "@/lib/advogados";

const AREA_NAME_MAP: Record<string, string> = {
  "direito-trabalhista": "Trabalhista",
  "direito-civil": "Civil",
  "direito-de-familia": "Família",
  "direito-empresarial": "Empresarial",
  "direito-tributario": "Tributário",
  "direito-imobiliario": "Imobiliário",
};

export default function AdvogadosPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Header */}
        <div className="pt-28 pb-12 px-6 text-center border-b border-border">
          <p className="text-primary text-sm uppercase tracking-widest mb-3 font-medium">
            Nossa equipe
          </p>
          <h1
            className="text-4xl md:text-5xl text-foreground mb-4"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Advogados
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Conheça os profissionais que compõem o Monteiro, Alves &amp; Dias —
            equipe com formação de excelência e dedicação a cada cliente.
          </p>
        </div>

        {/* Cards */}
        <div className="max-w-5xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {ADVOGADOS.map((adv) => (
            <article
              key={adv.slug}
              className="bg-card border border-border overflow-hidden"
            >
              <div className="flex">
                {/* Portrait */}
                <div className="relative w-40 h-52 shrink-0 overflow-hidden">
                  <Image
                    src={adv.photo}
                    alt={adv.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Info column */}
                <div className="p-5 flex flex-col justify-center flex-1 min-w-0">
                  <p className="text-primary text-xs font-medium mb-1">
                    {adv.oab}
                  </p>
                  <h2
                    className="text-foreground text-base leading-snug mb-0.5"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {adv.name}
                  </h2>
                  <p className="text-muted-foreground text-xs mb-3">
                    {adv.role}
                  </p>

                  {/* Area pills */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {adv.areas.map((a) => (
                      <Link
                        key={a}
                        href={`/areas/${a}`}
                        className="text-xs px-2 py-0.5 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                      >
                        {AREA_NAME_MAP[a] ?? a}
                      </Link>
                    ))}
                  </div>

                  {/* Education */}
                  <ul className="space-y-0.5">
                    {adv.education.map((e) => (
                      <li
                        key={e}
                        className="text-muted-foreground text-xs leading-relaxed"
                      >
                        · {e}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bio */}
              <div className="px-5 py-4 border-t border-border">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {adv.bio}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center pb-16 px-6">
          <p className="text-muted-foreground mb-4">
            Pronto para falar com nossa equipe?
          </p>
          <Link
            href="/contato"
            className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3.5 text-sm hover:opacity-90 transition-opacity"
          >
            Fale com nossa equipe
          </Link>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
