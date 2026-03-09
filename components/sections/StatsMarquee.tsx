"use client";

const STATS = [
  { value: "25+", label: "anos de experiência" },
  { value: "1200+", label: "clientes atendidos" },
  { value: "6", label: "áreas de atuação" },
  { value: "100%", label: "dedicação ao cliente" },
];

export function StatsMarquee() {
  return (
    <section className="bg-primary py-6 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[0, 1].map((setIndex) => (
          <div key={setIndex} className="flex items-center shrink-0">
            {STATS.map((stat, i) => (
              <span key={i} className="flex items-center">
                <span
                  className="text-primary-foreground text-2xl md:text-3xl font-bold mx-8"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {stat.value}
                </span>
                <span className="text-primary-foreground/70 text-sm uppercase tracking-widest mr-12">
                  {stat.label}
                </span>
                <span className="text-primary-foreground/30 mx-2">|</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
