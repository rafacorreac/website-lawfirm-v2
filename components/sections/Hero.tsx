"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { AREAS } from "@/lib/areas";

export function Hero() {
  const areaNames = AREAS.map((a) => a.name);
  const doubled = [...areaNames, ...areaNames];

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image at low opacity */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=1600&q=80"
            alt="Escritório de advocacia"
            fill
            priority
            className="object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-background/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-primary text-sm uppercase tracking-[0.3em] mb-8 font-medium"
          >
            Monteiro, Alves &amp; Dias Advogados
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground leading-[1.05] mb-8"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Advocacia que
            <br />
            transforma
            <br />
            complexidade
            <br />
            em solução
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Mais de 25 anos de experiência jurídica em São Paulo. Atuação
            estratégica, ética e personalizada.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
          >
            <Link
              href="/contato"
              className="bg-primary text-primary-foreground font-semibold px-8 py-3.5 text-sm hover:opacity-90 transition-opacity text-center"
            >
              Agendar Consulta
            </Link>
            <Link
              href="/areas/direito-civil"
              className="border border-border text-foreground hover:border-primary hover:text-primary px-8 py-3.5 text-sm transition-colors text-center"
            >
              Nossas Áreas
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="text-muted-foreground text-xs"
          >
            Os honorários são informados previamente. Nenhum resultado é
            prometido.
          </motion.p>
        </div>
      </section>

      {/* Practice area marquee */}
      <div className="bg-card border-y border-border py-4 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {doubled.map((name, i) => (
            <span key={i} className="flex items-center shrink-0">
              <span className="text-muted-foreground text-sm uppercase tracking-widest mx-8">
                {name}
              </span>
              <span className="text-primary mx-2">/</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
