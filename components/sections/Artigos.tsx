"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ARTIGOS } from "@/lib/artigos";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export function Artigos() {
  const { ref, isInView } = useScrollAnimation(0.1);
  const featured = ARTIGOS[0];
  const rest = ARTIGOS.slice(1);

  return (
    <section
      id="artigos"
      className="bg-background border-t border-border py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <p className="text-primary text-sm uppercase tracking-widest mb-3 font-medium">
              Publicações
            </p>
            <h2
              className="text-3xl md:text-4xl text-foreground"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Artigos Jurídicos
            </h2>
          </div>
          <Link
            href="/artigos"
            className="text-primary text-sm font-medium hover:opacity-80 transition-opacity"
          >
            Ver todos os artigos →
          </Link>
        </div>

        <div ref={ref}>
          {/* Featured article — full width */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Link
              href={`/artigos/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-2 bg-card border border-border hover:border-primary transition-colors overflow-hidden mb-6"
            >
              {/* Left: large image */}
              <div className="relative h-64 lg:h-auto lg:min-h-[320px] overflow-hidden">
                <Image
                  src={featured.coverImage}
                  alt={featured.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Right: text */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <span className="text-primary text-xs uppercase tracking-widest font-medium mb-4">
                  {featured.category}
                </span>
                <h3
                  className="text-foreground text-2xl md:text-3xl leading-snug mb-4 group-hover:text-primary transition-colors"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {featured.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground border-t border-border pt-5">
                  <time>{featured.date}</time>
                  <span>{featured.readTime}</span>
                  <span className="ml-auto text-primary font-medium">
                    Ler artigo →
                  </span>
                </div>
              </div>
            </Link>
          </motion.article>

          {/* Two smaller articles side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rest.map((article, index) => (
              <motion.article
                key={article.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              >
                <Link
                  href={`/artigos/${article.slug}`}
                  className="flex flex-col bg-card border border-border p-7 hover:border-primary group transition-colors h-full"
                >
                  <span className="text-primary text-xs uppercase tracking-widest font-medium mb-4">
                    {article.category}
                  </span>
                  <h3
                    className="text-foreground text-lg leading-snug mb-3 group-hover:text-primary transition-colors"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-5 border-t border-border">
                    <time className="text-muted-foreground text-xs">
                      {article.date}
                    </time>
                    <span className="text-primary text-xs font-medium">
                      Ler artigo →
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
