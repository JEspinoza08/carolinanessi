import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloater } from "@/components/site/WhatsAppFloater";
import {
  AboutPage,
  BlogIndexPage,
  BlogPostPage,
  ContactPage,
  GalleryPage,
  HomePage,
  NotFoundPage,
  ServicesPage,
} from "@/pages";

function usePathname() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return pathname.replace(/\/$/, "") || "/";
}

function CurrentPage() {
  const pathname = usePathname();

  if (pathname === "/") return <HomePage />;
  if (pathname === "/sobre-mi") return <AboutPage />;
  if (pathname === "/servicios") return <ServicesPage />;
  if (pathname === "/galeria") return <GalleryPage />;
  if (pathname === "/contacto") return <ContactPage />;
  if (pathname === "/blog") return <BlogIndexPage />;

  const blogMatch = pathname.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) return <BlogPostPage slug={decodeURIComponent(blogMatch[1])} />;

  return <NotFoundPage />;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <CurrentPage />
      </main>
      <Footer />
      <WhatsAppFloater />
      <Toaster richColors position="top-center" />
    </div>
  );
}
