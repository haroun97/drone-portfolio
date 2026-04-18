export const Contact = () => {
  return (
    <section id="contact" className="relative py-32 md:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-glow opacity-50 pointer-events-none" />
      <div className="container-cinematic">
        <div className="max-w-4xl reveal">
          <span className="text-xs uppercase tracking-[0.35em] text-gold">Contact</span>
          <h2 className="mt-4 font-display text-5xl md:text-8xl leading-[0.95]">
            Let's <span className="italic text-luxe-gradient">work together.</span>
          </h2>
          <p className="mt-8 text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Booking commercial, real estate, and travel projects worldwide. Tell me about your
            vision — I'll respond within 24 hours.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 reveal" style={{ transitionDelay: "120ms" }}>
          {/* Primary CTA */}
          <a
            href="mailto:your@email.com"
            className="lg:col-span-7 group relative overflow-hidden rounded-2xl border border-border bg-gradient-card p-10 md:p-14 hover:border-primary/40 transition-all duration-700"
          >
            <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-radial-glow transition-opacity duration-700" />
            <div className="relative">
              <span className="text-xs uppercase tracking-[0.3em] text-gold">Email</span>
              <div className="mt-4 font-display text-3xl md:text-5xl break-all">
                your@email.com
              </div>
              <div className="mt-10 flex items-center gap-4 text-sm uppercase tracking-[0.25em] text-muted-foreground group-hover:text-foreground transition-colors">
                Send a brief
                <span className="inline-block w-10 h-px bg-current group-hover:w-16 transition-all duration-500" />
              </div>
            </div>
          </a>

          {/* Secondary contact info */}
          <div className="lg:col-span-5 grid gap-5">
            <div className="rounded-2xl border border-border bg-card/40 p-8">
              <span className="text-xs uppercase tracking-[0.3em] text-gold">Direct line</span>
              <div className="mt-3 font-display text-2xl">+49 XXX XXX XXXX</div>
            </div>
            <div className="rounded-2xl border border-border bg-card/40 p-8">
              <span className="text-xs uppercase tracking-[0.3em] text-gold">Studio</span>
              <div className="mt-3 font-display text-2xl">Berlin · Worldwide</div>
            </div>
            <div className="rounded-2xl border border-border bg-card/40 p-8">
              <span className="text-xs uppercase tracking-[0.3em] text-gold">Follow</span>
              <div className="mt-4 flex flex-wrap gap-3">
                {[
                  { l: "Instagram", h: "https://instagram.com" },
                  { l: "YouTube", h: "https://youtube.com" },
                  { l: "Vimeo", h: "https://vimeo.com" },
                ].map((s) => (
                  <a
                    key={s.l}
                    href={s.h}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-full border border-border text-xs uppercase tracking-[0.25em] hover:border-foreground hover:text-foreground transition-all duration-500 text-muted-foreground"
                  >
                    {s.l}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
