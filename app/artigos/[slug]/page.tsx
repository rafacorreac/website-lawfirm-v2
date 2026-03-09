import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ARTIGOS, getArtigoBySlug } from "@/lib/artigos";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ArticleContent } from "./ArticleContent";

export function generateStaticParams() {
  return ARTIGOS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArtigoBySlug(slug);
  if (!article) return {};
  return {
    title: `${article.title} — Monteiro, Alves & Dias Advogados`,
    description: article.excerpt,
  };
}

export default async function ArtigoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getArtigoBySlug(slug)) notFound();

  return (
    <>
      <Navbar />
      <ArticleContent slug={slug} />
      <Footer />
      <WhatsAppFab />
    </>
  );
}
