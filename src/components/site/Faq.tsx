import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "¿Cuánto dura un tratamiento de brackets?", a: "Depende del caso, pero la mayoría toma entre 12 y 24 meses. En la evaluación inicial te entregamos un cronograma personalizado." },
  { q: "¿Duelen los brackets?", a: "Puedes sentir presión los primeros días tras cada activación. Es completamente manejable y desaparece en pocos días." },
  { q: "¿Cuál es la diferencia entre Invisalign y brackets?", a: "Invisalign usa alineadores transparentes y removibles, ideales para adultos. Los brackets son fijos y suelen ser más versátiles para casos complejos." },
  { q: "¿Puedo comer con Invisalign?", a: "Sí. Los alineadores se retiran para comer y cepillarte. Solo deben usarse mínimo 22 horas al día." },
  { q: "¿Atienden adultos?", a: "Por supuesto. Más del 40% de nuestros pacientes son adultos buscando estética y función." },
  { q: "¿Trabajan con seguros o financiamiento?", a: "Ofrecemos planes de financiamiento personalizados sin intereses y trabajamos con los principales seguros dentales del país." },
];

export function Faq() {
  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Preguntas frecuentes</span>
          <h2 className="mt-4 font-display text-4xl text-primary sm:text-5xl">Brackets, Invisalign y más</h2>
        </div>
        <Accordion type="single" collapsible className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="rounded-2xl border border-border bg-card px-6 data-[state=open]:border-gold/50 data-[state=open]:shadow-soft">
              <AccordionTrigger className="py-5 text-left font-display text-lg text-primary hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-foreground/75">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
