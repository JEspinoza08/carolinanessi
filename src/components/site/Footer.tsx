import { Link } from "@/components/RouterLink";
import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";
import logo from "@/assets/logo-cn.png";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-4 lg:px-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="h-14 w-14 rounded-full bg-white/95 p-1" width={56} height={56} />
            <div>
              <p className="font-display text-2xl">Carolina Nessi</p>
              <p className="text-xs uppercase tracking-[0.25em] text-gold">Clínica Dental</p>
            </div>
          </div>
          <p className="text-sm text-primary-foreground/80">
            Ortodoncia de alta especialidad en Lima. Sonrisas armónicas con tecnología y cuidado humano.
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-gold">Navegación</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li><Link to="/" className="hover:text-gold">Inicio</Link></li>
            <li><Link to="/sobre-mi" className="hover:text-gold">Sobre la doctora</Link></li>
            <li><Link to="/servicios" className="hover:text-gold">Servicios</Link></li>
            <li><Link to="/galeria" className="hover:text-gold">Galería</Link></li>
            <li><Link to="/blog" className="hover:text-gold">Blog</Link></li>
            <li><Link to="/contacto" className="hover:text-gold">Contacto</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-gold">Contacto</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-2"><MapPin className="size-4 shrink-0 text-gold" /> Av. Javier Prado Este 4200, Surco · Lima</li>
            <li className="flex gap-2"><Phone className="size-4 shrink-0 text-gold" /> +51 994 159 241</li>
            <li className="flex gap-2"><Mail className="size-4 shrink-0 text-gold" /> contacto@carolinanessi.com</li>
            <li className="flex gap-2"><Clock className="size-4 shrink-0 text-gold" /> Lun–Sáb · 9:00 a.m. – 7:00 p.m.</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-gold">Síguenos</h4>
          <div className="flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full border border-white/20 p-2.5 hover:border-gold hover:text-gold">
              <Instagram className="size-5" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded-full border border-white/20 p-2.5 hover:border-gold hover:text-gold">
              <Facebook className="size-5" />
            </a>
          </div>
          <p className="mt-6 text-xs text-primary-foreground/60">
            COP — Colegio Odontológico del Perú · Certificada por la Sociedad Peruana de Ortodoncia.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-primary-foreground/60 sm:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} Dra. Carolina Nessi. Todos los derechos reservados.</p>
          <p>Diseñado con cuidado en Lima · Perú</p>
        </div>
      </div>
    </footer>
  );
}
