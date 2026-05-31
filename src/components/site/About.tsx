import { Award, GraduationCap, Stethoscope, BadgeCheck } from "lucide-react";
import dra from "@/assets/dra-carolina-nessi.png";

const credentials = [
  { I: GraduationCap, t: "Cirujano Dentista", d: "Universidad Peruana Cayetano Heredia" },
  { I: Stethoscope, t: "Especialidad en Ortodoncia", d: "Programa internacional con enfoque clínico" },
  { I: BadgeCheck, t: "Certificación Invisalign", d: "Provider acreditada — Align Technology" },
  { I: Award, t: "Miembro activo", d: "Sociedad Peruana de Ortodoncia (SPO)" },
];

export function About() {
  return (
    <section id="sobre-mi" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:px-10">
        <div className="relative lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-gold/30 shadow-elegant">
            <img src={dra} alt="Dra. Carolina Nessi en consulta" className="aspect-[4/5] w-full object-cover" loading="lazy" width={800} height={1000} />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-card p-5 shadow-elegant ring-1 ring-gold/40 sm:block">
            <p className="font-display text-3xl text-primary">+1500</p>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Pacientes felices</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Sobre la doctora</span>
          <h2 className="mt-4 font-display text-4xl text-primary sm:text-5xl">Dra. Carolina Nessi</h2>
          <p className="mt-5 text-lg text-foreground/80">
            Especialista en ortodoncia con más de una década dedicada a diseñar sonrisas equilibradas,
            funcionales y estéticas. Su enfoque combina diagnóstico digital de última generación,
            planificación 3D y un acompañamiento cercano en cada etapa.
          </p>
          <p className="mt-4 text-foreground/75">
            Atiende pacientes desde adolescentes hasta adultos en su consultorio en Lima, ofreciendo
            tratamientos personalizados con brackets convencionales, estéticos e Invisalign.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {credentials.map(({ I, t, d }) => (
              <div key={t} className="flex gap-4 rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-soft">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <I className="size-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{t}</p>
                  <p className="text-sm text-muted-foreground">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
