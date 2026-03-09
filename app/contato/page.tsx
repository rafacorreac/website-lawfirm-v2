"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { AREAS } from "@/lib/areas";
import {
  CheckCircle2,
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
} from "lucide-react";

export default function ContatoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-4rem)]">
          {/* Left: form */}
          <div className="pt-28 pb-16 px-8 sm:px-14 flex flex-col justify-center">
            <p className="text-primary text-sm uppercase tracking-widest mb-3 font-medium">
              Fale Conosco
            </p>
            <h1
              className="text-3xl md:text-4xl text-foreground mb-4"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Agende sua consulta
            </h1>
            <p className="text-muted-foreground text-sm mb-8 max-w-md">
              Os honorários são informados previamente à contratação. Nenhum
              resultado é prometido. Seu contato será respondido em até 24 horas
              úteis.
            </p>

            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-10">
                <CheckCircle2 size={48} className="text-primary" />
                <h2
                  className="text-2xl text-foreground"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  Mensagem recebida!
                </h2>
                <p className="text-muted-foreground max-w-md">
                  Obrigado pelo contato. Um membro da nossa equipe retornará em
                  até 24 horas úteis. Para urgências, utilize nosso WhatsApp.
                </p>
                <a
                  href="https://wa.me/5511992105678?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20com%20o%20Monteiro%2C%20Alves%20%26%20Dias."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 text-sm transition-colors"
                >
                  Abrir WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-foreground text-sm mb-1.5">
                      Nome completo *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-card border border-border text-foreground placeholder:text-muted-foreground px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label className="block text-foreground text-sm mb-1.5">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full bg-card border border-border text-foreground placeholder:text-muted-foreground px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-foreground text-sm mb-1.5">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    className="w-full bg-card border border-border text-foreground placeholder:text-muted-foreground px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
                    placeholder="(11) 99999-9999"
                  />
                </div>

                <div>
                  <label className="block text-foreground text-sm mb-1.5">
                    Área de interesse
                  </label>
                  <select className="w-full bg-card border border-border text-foreground px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors">
                    <option value="">Selecione uma área</option>
                    {AREAS.map((area) => (
                      <option key={area.slug} value={area.slug}>
                        {area.name}
                      </option>
                    ))}
                    <option value="outro">Outro / Não sei</option>
                  </select>
                </div>

                <div>
                  <label className="block text-foreground text-sm mb-1.5">
                    Descreva sua situação *
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="w-full bg-card border border-border text-foreground placeholder:text-muted-foreground px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Descreva brevemente sua situação jurídica..."
                  />
                </div>

                <p className="text-muted-foreground text-xs">
                  As informações fornecidas são tratadas com sigilo absoluto, nos
                  termos do Código de Ética da OAB.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-primary text-primary-foreground font-semibold px-8 py-3.5 text-sm hover:opacity-90 transition-opacity disabled:opacity-60 w-full sm:w-auto"
                >
                  {loading ? "Enviando..." : "Enviar mensagem"}
                </button>
              </form>
            )}
          </div>

          {/* Right: contact info */}
          <div className="bg-card border-l border-border pt-28 pb-16 px-8 sm:px-14 flex flex-col justify-center">
            <h2
              className="text-2xl text-foreground mb-8"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Informações de contato
            </h2>

            <div className="space-y-7">
              <div className="flex gap-4">
                <MapPin size={20} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-foreground text-sm font-medium mb-0.5">
                    Endereço
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Av. Paulista, 1636 – 12º andar
                    <br />
                    São Paulo – SP, CEP 01310-200
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone size={20} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-foreground text-sm font-medium mb-0.5">
                    Telefone
                  </p>
                  <a
                    href="tel:+551132105678"
                    className="text-muted-foreground text-sm hover:text-primary transition-colors"
                  >
                    (11) 3210-5678
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <MessageCircle
                  size={20}
                  className="text-primary shrink-0 mt-0.5"
                />
                <div>
                  <p className="text-foreground text-sm font-medium mb-0.5">
                    WhatsApp
                  </p>
                  <a
                    href="https://wa.me/5511992105678"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground text-sm hover:text-primary transition-colors"
                  >
                    (11) 99210-5678
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail size={20} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-foreground text-sm font-medium mb-0.5">
                    E-mail
                  </p>
                  <a
                    href="mailto:contato@madalvogados.com.br"
                    className="text-muted-foreground text-sm hover:text-primary transition-colors"
                  >
                    contato@madalvogados.com.br
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock size={20} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-foreground text-sm font-medium mb-0.5">
                    Horário de atendimento
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Segunda a Sexta: 9h às 18h
                    <br />
                    Sábados e feriados: fechado
                  </p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="mt-10 border border-border bg-background h-48 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={28} className="text-primary mx-auto mb-2" />
                <p className="text-muted-foreground text-sm">
                  Av. Paulista, 1636 — SP
                </p>
              </div>
            </div>

            <p className="text-muted-foreground text-xs mt-6">
              Este site tem caráter meramente informativo e não constitui
              consulta jurídica.
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
