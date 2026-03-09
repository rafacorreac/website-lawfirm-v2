import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AREAS, getAreaBySlug } from "@/lib/areas";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { AreaPageContent } from "./AreaPageContent";

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return {};
  return {
    title: `${area.name} — Monteiro, Alves & Dias Advogados`,
    description: area.shortDescription,
  };
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getAreaBySlug(slug)) notFound();

  return (
    <>
      <Navbar />
      <AreaPageContent slug={slug} />
      <Footer />
      <WhatsAppFab />
    </>
  );
}
