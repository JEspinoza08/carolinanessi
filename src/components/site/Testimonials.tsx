import { Quote, Star } from "lucide-react";

const reviews = [
  {
    n: "Valeria M.",
    r: "Paciente de Invisalign",
    t: "La Dra. Carolina es excepcional. Su trato humano y profesionalismo hicieron que mi tratamiento fuera mucho más llevadero. Resultados increíbles en menos tiempo del esperado.",
  },
  {
    n: "Andrés P.",
    r: "Ortodoncia estética",
    t: "Buscaba algo discreto por mi trabajo. Me explicó cada paso con claridad y el resultado superó mis expectativas. Recomendada 100%.",
  },
  {
    n: "Camila R.",
    r: "Diseño de sonrisa",
    t: "Combinamos ortodoncia con blanqueamiento. Hoy tengo la sonrisa que siempre soñé. Una clínica impecable y un equipo muy cálido.",
  },
];

export function Testimonials() {
  return (
    <section className="relative bg-gradient-hero py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Testimonios</span>
          <h2 className="mt-4 font-display text-4xl text-primary sm:text-5xl">Lo que dicen nuestros pacientes</h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <blockquote key={r.n} className="relative rounded-3xl border border-border bg-card p-8 shadow-soft">
              <Quote className="absolute right-6 top-6 size-8 text-gold/40" />
              <div className="mb-4 flex gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="text-foreground/85">"{r.t}"</p>
              <footer className="mt-6 border-t border-border pt-4">
                <p className="font-semibold text-primary">{r.n}</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{r.r}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
