"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export function Sobre() {
  const { ref, isInView } = useScrollAnimation(0.2);

  return (
    <section
      id="sobre"
      ref={ref}
      className="grid grid-cols-1 lg:grid-cols-[40%_60%] min-h-[600px]"
    >
      {/* Left: tall portrait image */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="relative min-h-[400px] lg:min-h-[600px] overflow-hidden"
      >
        <Image
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80"
          alt="Reunião no escritório"
          fill
          className="object-cover"
        />
        {/* Right-edge gradient fade */}
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent hidden lg:block" />
      </motion.div>

      {/* Right: text */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="bg-background px-10 lg:px-16 py-16 flex flex-col justify-center"
      >
        <p className="text-primary text-sm uppercase tracking-widest mb-4 font-medium">
          Sobre o escritório
        </p>
        <h2
          className="text-3xl md:text-4xl text-foreground mb-5 leading-tight"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Tradição e inovação no exercício da advocacia
        </h2>

        {/* Accent line */}
        <div className="h-px w-16 bg-primary mb-7" />

        <p className="text-muted-foreground leading-relaxed mb-5">
          Fundado em 1999 em São Paulo, o Monteiro, Alves &amp; Dias nasceu da
          convicção de que a advocacia pode ser ao mesmo tempo tecnicamente
          rigorosa e humanamente próxima. Ao longo de mais de duas décadas,
          construímos uma trajetória sólida de atuação em diversas áreas do
          Direito.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Contamos com equipe multidisciplinar de advogados especializados,
          comprometidos com a ética profissional e a busca pelo melhor resultado
          em cada caso. Nosso diferencial está na atenção individualizada e na
          construção de estratégias jurídicas sob medida.
        </p>

        {/* Pull-quote */}
        <blockquote className="border-l-2 border-primary pl-6">
          <p
            className="text-foreground italic text-xl leading-relaxed"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            &ldquo;O Direito não é apenas norma escrita — é a arte de encontrar
            o justo dentro do possível.&rdquo;
          </p>
          <cite className="text-muted-foreground text-sm mt-3 block not-italic">
            — Dr. Henrique Monteiro, Sócio-Fundador
          </cite>
        </blockquote>
      </motion.div>
    </section>
  );
}
