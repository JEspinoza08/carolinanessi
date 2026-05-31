import { Link } from "@/components/RouterLink";
import { ArrowRight } from "lucide-react";
import { posts } from "@/data/posts";

export function BlogPreview() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-end justify-between gap-6 sm:flex-row">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Blog</span>
            <h2 className="mt-4 font-display text-4xl text-primary sm:text-5xl">Educación para tu sonrisa</h2>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-gold">
            Ver todos los artículos <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <Link
              key={p.slug}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="group overflow-hidden rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-elegant"
            >
              <div className="overflow-hidden">
                <img src={p.cover} alt={p.title} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" width={800} height={600} />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-gold">{p.category} · {p.readTime}</p>
                <h3 className="mt-3 font-display text-xl leading-snug text-primary">{p.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-foreground/70">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
