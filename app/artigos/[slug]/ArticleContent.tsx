"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Clock, User, BookOpen } from "lucide-react";
import { getArtigoBySlug } from "@/lib/artigos";

export function ArticleContent({ slug }: { slug: string }) {
  const article = getArtigoBySlug(slug);
  if (!article) return null;

  return (
    <main className="min-h-screen bg-background">
      {/* Hero image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-[50vh] min-h-[380px] overflow-hidden"
      >
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/60 to-black/20" />

        {/* Breadcrumb */}
        <div className="absolute top-24 left-0 right-0 px-8 sm:px-14">
          <nav className="flex items-center gap-2 text-sm text-foreground/60 max-w-4xl mx-auto">
            <Link href="/" className="hover:text-primary transition-colors">
              Início
            </Link>
            <ChevronRight size={14} />
            <Link
              href="/artigos"
              className="hover:text-primary transition-colors"
            >
              Artigos
            </Link>
            <ChevronRight size={14} />
            <Link
              href={`/areas/${article.categorySlug}`}
              className="text-primary hover:opacity-80 transition-opacity"
            >
              {article.category}
            </Link>
          </nav>
        </div>

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 px-8 sm:px-14 pb-10">
          <div className="max-w-4xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {article.title}
            </motion.h1>
          </div>
        </div>
      </motion.div>

      {/* Article meta */}
      <div className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-6 py-5 flex flex-wrap gap-5 items-center text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <User size={15} className="text-primary" />
            <span className="text-foreground font-medium">
              {article.author}
            </span>
            <span className="text-muted-foreground/60">·</span>
            <span>{article.authorRole}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} className="text-primary" />
            {article.readTime}
          </span>
          <span className="flex items-center gap-1.5">
            <BookOpen size={14} className="text-primary" />
            <time>{article.date}</time>
          </span>
        </div>
      </div>

      {/* Article body */}
      <div className="max-w-4xl mx-auto px-6 py-14">
        {/* Excerpt */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-foreground text-lg md:text-xl leading-relaxed mb-10 font-light border-l-4 border-primary pl-6"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {article.excerpt}
        </motion.p>

        {/* Body sections */}
        <div className="space-y-8">
          {article.body.map((section, i) => {
            const delay = 0.15 + i * 0.06;

            if (section.type === "paragraph") {
              return (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay }}
                  className="text-muted-foreground leading-[1.9] text-[1.05rem]"
                >
                  {section.text}
                </motion.p>
              );
            }

            if (section.type === "heading") {
              return (
                <motion.h2
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay }}
                  className="text-foreground text-2xl md:text-3xl mt-12 mb-2"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {section.text}
                </motion.h2>
              );
            }

            if (section.type === "list") {
              return (
                <motion.ul
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay }}
                  className="space-y-3"
                >
                  {section.items.map((item, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-3 text-muted-foreground text-[1.05rem] leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </motion.ul>
              );
            }

            if (section.type === "callout") {
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay }}
                  className="bg-card border border-primary/40 border-l-4 border-l-primary p-6 my-4"
                >
                  <p
                    className="text-foreground leading-relaxed"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {section.text}
                  </p>
                </motion.div>
              );
            }

            return null;
          })}
        </div>

        {/* Disclaimer */}
        <div className="mt-14 pt-8 border-t border-border">
          <p className="text-muted-foreground text-xs leading-relaxed">
            <strong className="text-foreground">Aviso legal:</strong> Este
            artigo tem caráter meramente informativo e não constitui consulta
            jurídica ou orientação legal individualizada. Os honorários são
            informados previamente à contratação dos serviços. Nenhum resultado
            é prometido.
          </p>
        </div>
      </div>

      {/* CTA / related area */}
      <div className="bg-card border-t border-border">
        <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-muted-foreground text-sm mb-1">
              Área relacionada
            </p>
            <Link
              href={`/areas/${article.categorySlug}`}
              className="text-primary font-medium hover:opacity-80 transition-opacity"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {article.category} →
            </Link>
          </div>
          <div className="text-right">
            <p className="text-muted-foreground text-sm mb-3">
              Tem dúvidas sobre sua situação jurídica?
            </p>
            <Link
              href="/contato"
              className="inline-block bg-primary text-primary-foreground font-semibold px-7 py-3 text-sm hover:opacity-90 transition-opacity"
            >
              Falar com um advogado
            </Link>
          </div>
        </div>
      </div>

      {/* All articles link */}
      <div className="text-center py-10 border-t border-border">
        <Link
          href="/artigos"
          className="text-muted-foreground text-sm hover:text-primary transition-colors"
        >
          ← Ver todos os artigos
        </Link>
      </div>
    </main>
  );
}
