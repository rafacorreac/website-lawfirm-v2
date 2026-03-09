import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Monteiro, Alves & Dias Advogados — São Paulo",
  description:
    "Escritório de advocacia em São Paulo. Atuação em direito civil, trabalhista, empresarial, família, tributário e imobiliário.",
  keywords: [
    "advocacia",
    "advogado",
    "São Paulo",
    "OAB",
    "direito civil",
    "direito trabalhista",
    "direito empresarial",
    "direito de família",
    "direito tributário",
    "direito imobiliário",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
