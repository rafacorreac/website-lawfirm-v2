"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const LEFT_LINKS = [
  { label: "Áreas de Atuação", href: "/areas/direito-civil", sectionId: "areas" },
  { label: "Advogados", href: "/advogados", sectionId: "advogados" },
];

const RIGHT_LINKS = [
  { label: "Artigos", href: "/artigos", sectionId: "artigos" },
  { label: "Contato", href: "/contato", sectionId: null },
];

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname();

  /* scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* close mobile menu on route change */
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  /* section indicator: only on home page */
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const ids = ["areas", "sobre", "advogados", "artigos"];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.25 },
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [pathname]);

  function isActive(link: { href: string; sectionId: string | null }) {
    if (pathname !== "/" && pathname === link.href) return true;
    if (pathname === "/" && link.sectionId && activeSection === link.sectionId)
      return true;
    return false;
  }

  function renderLink(link: (typeof ALL_LINKS)[0]) {
    const active = isActive(link);
    return (
      <Link
        key={link.href}
        href={link.href}
        className="relative flex flex-col items-center px-4 py-2 group"
      >
        <span
          className={`text-[0.82rem] font-medium tracking-wide transition-colors duration-200 ${
            active
              ? "text-foreground"
              : "text-muted-foreground group-hover:text-foreground"
          }`}
        >
          {link.label}
        </span>
        {active && (
          <motion.span
            layoutId="nav-underline"
            className="absolute bottom-0.5 left-3 right-3 h-[2px] bg-primary rounded-full"
            transition={{ type: "spring", stiffness: 420, damping: 36 }}
          />
        )}
      </Link>
    );
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/96 backdrop-blur-md border-b border-border shadow-lg shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-[4.5rem] flex items-center justify-between">
        {/* Left nav group */}
        <nav className="hidden md:flex items-center gap-1 flex-1">
          {LEFT_LINKS.map(renderLink)}
        </nav>

        {/* Center logo */}
        <Link
          href="/"
          className="flex flex-col items-center leading-none shrink-0 mx-6"
        >
          <span className="text-foreground font-semibold tracking-[0.22em] text-[0.7rem] uppercase">
            Monteiro, Alves &amp; Dias
          </span>
          <span className="text-muted-foreground tracking-[0.12em] text-[0.6rem] uppercase mt-0.5">
            Advogados
          </span>
        </Link>

        {/* Right nav group */}
        <nav className="hidden md:flex items-center gap-1 flex-1 justify-end">
          {RIGHT_LINKS.map(renderLink)}
          <div className="w-px h-5 bg-border mx-3" />
          <Link
            href="/contato"
            className="bg-primary text-primary-foreground text-[0.82rem] font-semibold px-5 py-2 tracking-wide hover:opacity-90 transition-opacity"
          >
            Consulta Inicial
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden text-foreground p-1.5 border border-border/60 hover:border-border transition-colors"
          aria-label="Abrir menu"
        >
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.span
                key="x"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <X size={20} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Menu size={20} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-card border-b border-border"
          >
            <div className="px-6 py-5 flex flex-col gap-1">
              {ALL_LINKS.map((link) => {
                const active = isActive(link);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-3 px-3 py-3 text-[0.92rem] font-medium transition-colors ${
                      active
                        ? "text-primary bg-primary/8"
                        : "text-muted-foreground hover:text-foreground hover:bg-white/4"
                    }`}
                  >
                    {active && (
                      <span className="w-1 h-4 bg-primary rounded-full shrink-0" />
                    )}
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-3 pt-4 border-t border-border">
                <Link
                  href="/contato"
                  className="block bg-primary text-primary-foreground text-sm font-semibold px-5 py-3 text-center hover:opacity-90 transition-opacity"
                >
                  Consulta Inicial
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
