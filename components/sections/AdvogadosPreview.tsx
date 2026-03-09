"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ADVOGADOS } from "@/lib/advogados";
import { AREAS } from "@/lib/areas";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const AREA_NAME_MAP: Record<string, string> = {};
AREAS.forEach((a) => {
  AREA_NAME_MAP[a.slug] = a.name;
});

export function AdvogadosPreview() {
  const { ref, isInView } = useScrollAnimation(0.1);

  return (
    <section id="advogados" className="bg-card border-t border-border py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary text-sm uppercase tracking-widest mb-3 font-medium">
            Nossa equipe
          </p>
          <h2
            className="text-3xl md:text-4xl text-foreground"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Advogados
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 mb-10">
          {ADVOGADOS.map((adv, index) => (
            <motion.div
              key={adv.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-background border border-border overflow-hidden group
                hover:border-primary transition-all duration-300
                hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10
                ${index % 2 === 1 ? "md:mt-12" : ""}
                ${index >= 2 ? "-mt-4 md:-mt-6" : ""}`}
            >
              {/* Portrait */}
              <div className="h-72 relative overflow-hidden">
                <Image
                  src={adv.photo}
                  alt={adv.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Info */}
              <div className="p-6">
                <p className="text-primary text-xs font-medium mb-1">
                  {adv.oab}
                </p>
                <h3
                  className="text-foreground text-lg mb-0.5"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {adv.name}
                </h3>
                <p className="text-muted-foreground text-xs mb-3">{adv.role}</p>
                <div className="flex flex-wrap gap-1.5">
                  {adv.areas.map((a) => (
                    <span
                      key={a}
                      className="text-xs px-2 py-0.5 border border-border text-muted-foreground"
                    >
                      {AREA_NAME_MAP[a] ?? a}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/advogados"
            className="inline-block border border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-sm font-medium transition-colors"
          >
            Ver todos os advogados →
          </Link>
        </div>
      </div>
    </section>
  );
}
