"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle, Phone, Mail } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export function ContatoCta() {
  const { ref, isInView } = useScrollAnimation(0.2);

  return (
    <section className="bg-card border-t border-border py-24 px-6">
      <div
        ref={ref}
        className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
      >
        {/* Left: large serif text */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary text-sm uppercase tracking-widest mb-4 font-medium">
            Fale Conosco
          </p>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight mb-6"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Seu problema jurídico merece atenção especializada
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-3">
            Entre em contato para agendar uma consulta. Nossa equipe analisará
            sua situação e apresentará as melhores alternativas.
          </p>
          <p className="text-muted-foreground text-sm">
            Os honorários são informados previamente. Nenhum resultado é
            prometido.
          </p>
        </motion.div>

        {/* Right: 3 contact cards stacked */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col gap-4"
        >
          {/* WhatsApp */}
          <a
            href="https://wa.me/5511992105678?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20com%20o%20Monteiro%2C%20Alves%20%26%20Dias."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-background border border-border p-5 hover:border-primary transition-colors group"
          >
            <div className="w-12 h-12 bg-green-500 flex items-center justify-center shrink-0">
              <MessageCircle size={22} className="text-white" />
            </div>
            <div>
              <p className="text-foreground font-medium text-sm">WhatsApp</p>
              <p className="text-muted-foreground text-xs">(11) 99210-5678</p>
            </div>
            <span className="ml-auto text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              →
            </span>
          </a>

          {/* Phone */}
          <a
            href="tel:+551132105678"
            className="flex items-center gap-4 bg-background border border-border p-5 hover:border-primary transition-colors group"
          >
            <div className="w-12 h-12 bg-primary flex items-center justify-center shrink-0">
              <Phone size={22} className="text-primary-foreground" />
            </div>
            <div>
              <p className="text-foreground font-medium text-sm">Telefone</p>
              <p className="text-muted-foreground text-xs">(11) 3210-5678</p>
            </div>
            <span className="ml-auto text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              →
            </span>
          </a>

          {/* Email */}
          <Link
            href="/contato"
            className="flex items-center gap-4 bg-background border border-border p-5 hover:border-primary transition-colors group"
          >
            <div className="w-12 h-12 border border-border flex items-center justify-center shrink-0">
              <Mail size={22} className="text-primary" />
            </div>
            <div>
              <p className="text-foreground font-medium text-sm">E-mail</p>
              <p className="text-muted-foreground text-xs">
                contato@madalvogados.com.br
              </p>
            </div>
            <span className="ml-auto text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              →
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
