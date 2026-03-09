"use client";

import Link from "next/link";
import { AREAS } from "@/lib/areas";
import { Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand */}
          <div>
            <div className="flex flex-col leading-none mb-4">
              <span className="text-foreground font-semibold tracking-[0.22em] text-sm uppercase">
                Monteiro, Alves &amp; Dias
              </span>
              <span className="text-muted-foreground tracking-[0.12em] text-xs uppercase mt-1">
                Advogados
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Advocacia de excelência com atendimento personalizado em São
              Paulo. Compromisso com a ética, a dedicação e os resultados.
            </p>
          </div>

          {/* Col 2: Areas */}
          <div>
            <h3 className="text-foreground font-semibold text-sm uppercase tracking-wider mb-5">
              Áreas de Atuação
            </h3>
            <ul className="space-y-3">
              {AREAS.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/areas/${area.slug}`}
                    className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h3 className="text-foreground font-semibold text-sm uppercase tracking-wider mb-5">
              Contato
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>Av. Paulista, 1636 - 12º andar</li>
              <li>São Paulo - SP, 01310-200</li>
              <li>
                <a
                  href="tel:+551132105678"
                  className="hover:text-primary transition-colors"
                >
                  (11) 3210-5678
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@madalvogados.com.br"
                  className="hover:text-primary transition-colors"
                >
                  contato@madalvogados.com.br
                </a>
              </li>
              <li className="text-xs pt-1">Seg - Sex: 9h às 18h</li>
            </ul>
          </div>

          {/* Col 4: Social + Legal */}
          <div>
            <h3 className="text-foreground font-semibold text-sm uppercase tracking-wider mb-5">
              Redes Sociais
            </h3>
            <div className="flex items-center gap-3 mb-6">
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Instagram size={16} />
              </a>
            </div>
            <Link
              href="#"
              className="text-muted-foreground text-xs hover:text-primary transition-colors"
            >
              Política de Privacidade
            </Link>
          </div>
        </div>

        {/* OAB disclaimer */}
        <div className="border-t border-border pt-8 mb-6">
          <p className="text-muted-foreground text-xs leading-relaxed max-w-3xl">
            Este site tem caráter meramente informativo e não constitui consulta
            jurídica. Os honorários são informados previamente à contratação.
            Nenhum resultado é prometido. A atuação do escritório observa
            rigorosamente o Código de Ética e Disciplina da OAB.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>
            © {new Date().getFullYear()} Monteiro, Alves &amp; Dias Advogados.
            Todos os direitos reservados.
          </span>
          <span>OAB/SP — Sociedade de Advogados</span>
        </div>
      </div>
    </footer>
  );
}
