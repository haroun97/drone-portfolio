export const Footer = () => {
  return (
    <footer className="relative pt-20 pb-10 border-t border-border">
      <div className="container-cinematic">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6">
          <div className="md:col-span-5">
            <a href="#top" className="flex items-center gap-2">
              <span className="h-7 w-7 rounded-md bg-gradient-blue-gold" />
              <span className="font-display text-xl tracking-tight">
                AERIA<span className="text-gold">.</span>
              </span>
            </a>
            <p className="mt-5 text-sm text-muted-foreground max-w-sm leading-relaxed">
              Cinematic aerial filmmaking for brands, real estate, and travel — based in Berlin,
              available worldwide.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Navigate
            </div>
            <ul className="space-y-3 text-sm">
              {[
                ["Work", "#work"],
                ["About", "#about"],
                ["Services", "#services"],
                ["Stories", "#testimonials"],
                ["Contact", "#contact"],
              ].map(([l, h]) => (
                <li key={l}>
                  <a href={h} className="hover:text-foreground text-muted-foreground transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Contact
            </div>
            <ul className="space-y-3 text-sm">
              <li><a href="mailto:your@email.com" className="hover:text-foreground text-muted-foreground transition-colors">your@email.com</a></li>
              <li><span className="text-muted-foreground">+49 XXX XXX XXXX</span></li>
              <li className="flex gap-4 pt-2">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Instagram</a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">YouTube</a>
                <a href="https://vimeo.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Vimeo</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <span>© {new Date().getFullYear()} [Your Name] · Aerial Cinematography</span>
          <span>Crafted in 4K · 60fps</span>
        </div>
      </div>
    </footer>
  );
};
