import b1 from "@/assets/smile-before-1.jpg";
import a1 from "@/assets/smile-after-1.jpg";
import b2 from "@/assets/smile-before-2.jpg";
import a2 from "@/assets/smile-after-2.jpg";

const cases = [
  { before: b1, after: a1, label: "Brackets estéticos · 14 meses" },
  { before: b2, after: a2, label: "Invisalign · 9 meses" },
];

export function Gallery() {
  return (
    <section id="galeria" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-end justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Casos reales</span>
            <h2 className="mt-4 font-display text-4xl text-primary sm:text-5xl">Antes & después</h2>
          </div>
          <p className="max-w-md text-foreground/70">
            Cada sonrisa cuenta una historia. Resultados auténticos de pacientes tratados en nuestra clínica.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {cases.map((c, idx) => (
            <figure key={idx} className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
              <div className="grid grid-cols-2">
                <div className="relative">
                  <img src={c.before} alt="Antes del tratamiento" className="aspect-square w-full object-cover" loading="lazy" width={800} height={800} />
                  <span className="absolute left-3 top-3 rounded-full bg-foreground/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-background">Antes</span>
                </div>
                <div className="relative">
                  <img src={c.after} alt="Después del tratamiento" className="aspect-square w-full object-cover" loading="lazy" width={800} height={800} />
                  <span className="absolute left-3 top-3 rounded-full bg-gradient-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-foreground">Después</span>
                </div>
              </div>
              <figcaption className="border-t border-border bg-beige/50 px-6 py-4 text-sm font-medium text-primary">
                {c.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
