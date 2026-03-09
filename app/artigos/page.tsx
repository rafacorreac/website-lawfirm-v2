"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ARTIGOS } from "@/lib/artigos";
import { Clock, User } from "lucide-react";

export default function ArtigosPage() {
  const [featured, ...rest] = ARTIGOS;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Page header */}
        <div className="pt-28 pb-16 px-6 border-b border-border">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-primary text-sm uppercase tracking-widest mb-3 font-medium">
                Publicações
              </p>
              <h1
                className="text-4xl md:text-5xl text-foreground mb-4"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Artigos Jurídicos
              </h1>
              <p className="text-muted-foreground max-w-xl">
                Conteúdo informativo elaborado pela equipe do Monteiro, Alves
                &amp; Dias. As informações aqui publicadas têm caráter educativo
                e não constituem consulta jurídica.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Featured article */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-14"
          >
            <Link
              href={`/artigos/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-2 border border-border bg-card hover:border-primary transition-colors overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-64 lg:h-auto min-h-[280px] overflow-hidden">
                <Image
                  src={featured.coverImage}
                  alt={featured.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/30" />
                <span className="absolute top-5 left-5 text-primary bg-background/90 text-xs uppercase tracking-widest font-medium px-3 py-1">
                  {featured.category}
                </span>
              </div>

              {/* Text */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <span className="text-primary text-xs uppercase tracking-widest font-medium mb-4">
                  Artigo em destaque
                </span>
                <h2
                  className="text-2xl md:text-3xl text-foreground leading-snug mb-4 group-hover:text-primary transition-colors"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {featured.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {featured.excerpt}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground border-t border-border pt-5">
                  <span className="flex items-center gap-1.5">
                    <User size={13} className="text-primary" />
                    {featured.author}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} className="text-primary" />
                    {featured.readTime}
                  </span>
                  <time>{featured.date}</time>
                  <span className="ml-auto text-primary font-medium group-hover:translate-x-1 transition-transform inline-block">
                    Ler artigo →
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Remaining articles grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rest.map((article, index) => (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              >
                <Link
                  href={`/artigos/${article.slug}`}
                  className="group flex border border-border bg-card hover:border-primary transition-colors overflow-hidden h-full"
                >
                  {/* Thumbnail */}
                  <div className="relative w-36 shrink-0 overflow-hidden">
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>

                  {/* Text */}
                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      <span className="text-primary text-xs uppercase tracking-widest font-medium">
                        {article.category}
                      </span>
                      <h2
                        className="text-foreground text-lg leading-snug mt-2 mb-2 group-hover:text-primary transition-colors"
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        {article.title}
                      </h2>
                      <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-4 pt-4 border-t border-border">
                      <time>{article.date}</time>
                      <span>·</span>
                      <span>{article.readTime}</span>
                      <span className="ml-auto text-primary font-medium group-hover:translate-x-0.5 transition-transform">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* OAB disclaimer */}
          <p className="text-muted-foreground text-xs mt-14 border-l-2 border-border pl-4">
            Os artigos publicados neste site têm caráter meramente informativo e
            não constituem consulta jurídica ou orientação legal
            individualizada. Para análise do seu caso específico, entre em{" "}
            <Link href="/contato" className="text-primary hover:underline">
              contato com nossa equipe
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
