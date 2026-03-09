"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { getAreaBySlug, AREAS } from "@/lib/areas";

export function AreaPageContent({ slug }: { slug: string }) {
  const area = getAreaBySlug(slug);
  if (!area) return null;

  const areaIndex = AREAS.findIndex((a) => a.slug === slug);
  const number = String(areaIndex + 1).padStart(2, "0");

  return (
    <main className="min-h-screen bg-background">
      {/* Hero image */}
      <div className="relative h-[55vh] min-h-[400px] overflow-hidden">
        <Image
          src={area.heroImage}
          alt={area.name}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />

        {/* Editorial number */}
        <div className="absolute top-28 right-8 sm:right-14 z-10">
          <span
            className="text-foreground/10 text-[8rem] md:text-[12rem] leading-none font-bold"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {number}
          </span>
        </div>

        <div className="absolute inset-0 flex flex-col justify-end px-8 sm:px-14 pb-14">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
            <Link href="/" className="hover:text-primary transition-colors">
              Início
            </Link>
            <ChevronRight size={14} />
            <Link
              href="/areas/direito-civil"
              className="hover:text-primary transition-colors"
            >
              Áreas
            </Link>
            <ChevronRight size={14} />
            <span className="text-foreground">{area.name}</span>
          </nav>
          <h1
            className="text-4xl md:text-5xl text-foreground max-w-3xl leading-tight"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {area.name}
          </h1>
        </div>
      </div>

      {/* Side-by-side content */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] gap-10">
        {/* Left: long description */}
        <section>
          <h2
            className="text-2xl text-foreground mb-6"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Visão Geral
          </h2>
          <p className="text-muted-foreground leading-relaxed text-lg">
            {area.longDescription}
          </p>
        </section>

        {/* Vertical divider */}
        <div className="hidden lg:block bg-border" />

        {/* Right: common situations */}
        <section>
          <h2
            className="text-2xl text-foreground mb-6"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Situações comuns que atendemos
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {area.commonSituations.map((situation) => (
              <div key={situation} className="flex items-start gap-3">
                <CheckCircle2
                  size={18}
                  className="text-primary shrink-0 mt-0.5"
                />
                <span className="text-muted-foreground text-sm">
                  {situation}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Approach section with accent background */}
      <section className="bg-primary/10 border-y border-primary/20 py-14 px-6">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-2xl text-foreground mb-4"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Nossa abordagem
          </h2>
          <p className="text-muted-foreground leading-relaxed text-lg">
            {area.firmApproach}
          </p>
        </div>
      </section>

      {/* OAB note */}
      <div className="max-w-4xl mx-auto px-6 py-10">
        <p className="text-muted-foreground text-sm border-l-2 border-border pl-4">
          As informações acima têm caráter meramente informativo e não
          constituem consulta jurídica. Os honorários são informados previamente
          à contratação. Nenhum resultado é prometido.
        </p>
      </div>

      {/* CTA bar */}
      <div className="bg-primary py-12 px-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <p
            className="text-primary-foreground text-xl text-center sm:text-left"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {area.cta}
          </p>
          <Link
            href="/contato"
            className="shrink-0 bg-primary-foreground text-primary font-semibold px-8 py-3.5 text-sm hover:opacity-90 transition-opacity"
          >
            Falar com um advogado
          </Link>
        </div>
      </div>
    </main>
  );
}
