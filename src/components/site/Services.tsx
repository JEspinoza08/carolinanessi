import { Sparkles, Smile, Layers, Wand2, Stethoscope } from "lucide-react";

const services = [
  {
    I: Layers,
    t: "Ortodoncia convencional",
    d: "Brackets metálicos de alta calidad con tecnología de autoligado para tratamientos más cómodos y eficientes.",
  },
  {
    I: Sparkles,
    t: "Ortodoncia estética",
    d: "Brackets de zafiro y cerámica casi imperceptibles, ideales para adultos que buscan discreción.",
  },
  {
    I: Smile,
    t: "Invisalign",
    d: "Alineadores transparentes removibles. Planificación digital 3D y resultados predecibles.",
  },
  {
    I: Wand2,
    t: "Diseño de sonrisa",
    d: "Plan integral que combina ortodoncia, blanqueamiento y carillas para una sonrisa armónica.",
  },
  {
    I: Stethoscope,
    t: "Evaluación especializada",
    d: "Diagnóstico con escáner intraoral y radiografía 3D para un plan de tratamiento a medida.",
  },
];

export function Services() {
  return (
    <section id="servicios" className="relative bg-secondary/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Tratamientos</span>
          <h2 className="mt-4 font-display text-4xl text-primary sm:text-5xl">Servicios especializados</h2>
          <p className="mt-4 text-foreground/75">
            Cada tratamiento es diseñado a medida, con tecnología digital y un seguimiento cercano de la doctora.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ I, t, d }, i) => (
            <article
              key={t}
              className={`group relative overflow-hidden rounded-3xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-gold/60 hover:shadow-elegant ${
                i === 0 ? "lg:row-span-1" : ""
              }`}
            >
              <div className="mb-6 inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-gold text-gold-foreground shadow-soft">
                <I className="size-6" />
              </div>
              <h3 className="font-display text-2xl text-primary">{t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/75">{d}</p>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-gold/40 to-transparent" />
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Consulta personalizada
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
