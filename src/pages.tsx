import { ArrowLeft } from "lucide-react";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Gallery } from "@/components/site/Gallery";
import { Testimonials } from "@/components/site/Testimonials";
import { BlogPreview } from "@/components/site/BlogPreview";
import { Faq } from "@/components/site/Faq";
import { Contact } from "@/components/site/Contact";
import { Link } from "@/components/RouterLink";
import { posts } from "@/data/posts";

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <BlogPreview />
      <Faq />
      <Contact />
    </>
  );
}

export function AboutPage() {
  return <About />;
}

export function ServicesPage() {
  return (
    <>
      <Services />
      <Faq />
    </>
  );
}

export function GalleryPage() {
  return (
    <>
      <Gallery />
      <Testimonials />
    </>
  );
}

export function ContactPage() {
  return <Contact />;
}

export function BlogIndexPage() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Blog</span>
          <h1 className="mt-4 font-display text-5xl text-primary">Conocimiento para tu sonrisa</h1>
          <p className="mt-4 text-foreground/75">Guías, tips y novedades de ortodoncia escritas por nuestra especialista.</p>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-elegant">
              <img src={p.cover} alt={p.title} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" width={800} height={600} />
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-gold">{p.category} · {p.readTime}</p>
                <h2 className="mt-3 font-display text-xl text-primary">{p.title}</h2>
                <p className="mt-2 line-clamp-2 text-sm text-foreground/70">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogPostPage({ slug }: { slug: string }) {
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-4xl text-primary">Artículo no encontrado</h1>
        <Link to="/blog" className="mt-6 inline-block text-gold">Volver al blog</Link>
      </div>
    );
  }

  return (
    <article className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-primary hover:text-gold"><ArrowLeft className="size-4" /> Todos los artículos</Link>
        <p className="mt-8 text-xs uppercase tracking-[0.3em] text-gold">{post.category} · {post.readTime}</p>
        <h1 className="mt-3 font-display text-4xl text-primary sm:text-5xl">{post.title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">{new Date(post.date).toLocaleDateString("es-PE", { year: "numeric", month: "long", day: "numeric" })}</p>
        <img src={post.cover} alt={post.title} className="mt-10 aspect-[16/9] w-full rounded-3xl object-cover shadow-soft" loading="lazy" width={1200} height={675} />
        <div className="prose prose-lg mt-10 max-w-none space-y-5 text-foreground/85">
          {post.content.map((p: string, i: number) => (
            <p key={i} className="leading-relaxed">{p}</p>
          ))}
        </div>
      </div>
    </article>
  );
}

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl text-primary">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Página no encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">La página que buscas no existe o fue movida.</p>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">Ir al inicio</Link>
      </div>
    </div>
  );
}
