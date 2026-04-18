import { useEffect, useState } from "react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#testimonials", label: "Stories" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${
        scrolled ? "py-3 bg-background/70 backdrop-blur-xl border-b border-border" : "py-6 bg-transparent"
      }`}
    >
      <div className="container-cinematic flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="h-7 w-7 rounded-md bg-gradient-blue-gold shadow-cinematic" aria-hidden />
          <span className="font-display text-xl tracking-tight">
            AERIA<span className="text-gold">.</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors duration-500"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] px-5 py-2.5 rounded-full border border-border hover:border-primary hover:text-primary-glow transition-all duration-500"
        >
          Hire me
        </a>

        <button
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden p-2 -mr-2 text-foreground"
        >
          <span className="block w-6 h-px bg-foreground mb-1.5" />
          <span className="block w-6 h-px bg-foreground mb-1.5" />
          <span className="block w-4 h-px bg-foreground ml-auto" />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${open ? "max-h-96" : "max-h-0"}`}
      >
        <div className="container-cinematic py-6 flex flex-col gap-5 border-t border-border bg-background/90 backdrop-blur-xl">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center text-sm uppercase tracking-[0.2em] px-5 py-3 rounded-full border border-border"
          >
            Hire me
          </a>
        </div>
      </div>
    </header>
  );
};
