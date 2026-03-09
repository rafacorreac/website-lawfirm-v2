"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AREAS } from "@/lib/areas";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export function AreasShowcase() {
  const { ref, isInView } = useScrollAnimation(0.1);

  return (
    <section id="areas" className="py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-primary text-sm uppercase tracking-widest mb-3 font-medium">
            O que fazemos
          </p>
          <h2
            className="text-3xl md:text-4xl text-foreground"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Áreas de Atuação
          </h2>
        </div>

        <div ref={ref} className="divide-y divide-border">
          {AREAS.map((area, index) => (
            <motion.div
              key={area.slug}
              initial={{ opacity: 0, x: -24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Link
                href={`/areas/${area.slug}`}
                className="group flex items-center gap-6 md:gap-10 py-6 md:py-8 hover:bg-card/50 transition-colors px-4 -mx-4"
              >
                {/* Number */}
                <span
                  className="text-primary text-2xl md:text-3xl shrink-0 w-12 text-right"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Vertical divider */}
                <div className="w-px h-10 bg-border shrink-0" />

                {/* Name */}
                <h3
                  className="text-foreground text-lg md:text-xl shrink-0 w-48 md:w-64 group-hover:text-primary transition-colors"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {area.name}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 hidden md:block">
                  {area.shortDescription}
                </p>

                {/* Arrow */}
                <span className="text-primary text-lg group-hover:translate-x-2 transition-transform shrink-0">
                  →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
