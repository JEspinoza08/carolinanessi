import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { toast } from "sonner";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    toast.success("Mensaje enviado. Te contactaremos pronto.");
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contacto" className="bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Contacto</span>
            <h2 className="mt-4 font-display text-4xl text-primary sm:text-5xl">Agenda tu evaluación</h2>
            <p className="mt-5 text-foreground/75">
              Completa el formulario o escríbenos por WhatsApp. Respondemos en menos de 24 horas hábiles.
            </p>

            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 size-5 text-gold" /> <span>Av. Javier Prado Este 4200, Surco · Lima</span></li>
              <li className="flex items-start gap-3"><Phone className="mt-0.5 size-5 text-gold" /> <span>+51 994 159 241</span></li>
              <li className="flex items-start gap-3"><Mail className="mt-0.5 size-5 text-gold" /> <span>contacto@carolinanessi.com</span></li>
            </ul>

            <div className="mt-10 overflow-hidden rounded-3xl border border-border shadow-soft">
              <iframe
                title="Ubicación de la clínica"
                src="https://www.google.com/maps?q=Av.+Javier+Prado+Este+4200,+Surco,+Lima&output=embed"
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form onSubmit={onSubmit} className="space-y-5 rounded-3xl border border-border bg-card p-8 shadow-soft">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Nombre" name="name" required />
              <Field label="Teléfono" name="phone" type="tel" required />
            </div>
            <Field label="Correo electrónico" name="email" type="email" required />
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Servicio de interés</label>
              <select name="service" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40">
                <option>Evaluación especializada</option>
                <option>Ortodoncia convencional</option>
                <option>Ortodoncia estética</option>
                <option>Invisalign</option>
                <option>Diseño de sonrisa</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Mensaje</label>
              <textarea name="message" rows={4} className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40" placeholder="Cuéntanos brevemente lo que buscas..." />
            </div>
            <button
              type="submit"
              disabled={sent}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-elegant disabled:opacity-60"
            >
              <Send className="size-4" /> {sent ? "Enviado" : "Enviar mensaje"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-foreground">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
      />
    </div>
  );
}
