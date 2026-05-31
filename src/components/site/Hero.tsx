import { ArrowRight, Sparkles, ShieldCheck, Award } from "lucide-react";
import heroDental from "@/assets/hero-dental.jpg";
import { WHATSAPP } from "./Navbar";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Background image */}
      <img
        src={heroDental}
        alt="Clínica de ortodoncia premium con tecnología dental moderna"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
        width={1920}
        height={1080}
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 -z-10 hero-overlay" />

      <div className="mx-auto grid min-h-[88vh] max-w-7xl items-center px-6 py-24 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7 text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-gold backdrop-blur">
            <Sparkles className="size-3.5" /> Ortodoncia Premium · Lima
          </span>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] text-balance sm:text-6xl lg:text-7xl">
            Sonrisas que <em className="not-italic text-gold">transforman</em> tu manera de ser vista.
          </h1>
          <p className="mt-6 max-w-xl text-balance text-base text-white/85 sm:text-lg">
            Dra. Carolina Nessi · Especialista en ortodoncia, alineadores invisibles y diseño de sonrisa.
            Tecnología avanzada, diagnóstico digital y un trato cercano para cada paciente.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground shadow-elegant transition-transform hover:-translate-y-0.5"
            >
              Reservar evaluación por WhatsApp
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-gold hover:text-gold"
            >
              Conoce los tratamientos
            </a>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-8">
            {[
              { k: "+10", l: "Años de experiencia", I: Award },
              { k: "+1.5K", l: "Sonrisas transformadas", I: Sparkles },
              { k: "100%", l: "Diagnóstico digital", I: ShieldCheck },
            ].map(({ k, l, I }) => (
              <div key={l}>
                <I className="mb-2 size-4 text-gold" />
                <dt className="font-display text-3xl text-white">{k}</dt>
                <dd className="text-xs uppercase tracking-wider text-white/70">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
