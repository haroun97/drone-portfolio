const SERVICES = [
  {
    title: "Aerial Photography",
    desc: "High-resolution stills for editorial, marketing, and architecture — composed and graded with cinematic discipline.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <circle cx="12" cy="12.5" r="3.5" />
        <path d="M8 6l1.5-2h5L16 6" />
      </svg>
    ),
  },
  {
    title: "Cinematic Drone Video",
    desc: "Smooth, motion-controlled aerial sequences for brand films, commercials and broadcast — 4K to 6K, log-encoded.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="6" width="14" height="12" rx="2" />
        <polygon points="22 8 16 12 22 16 22 8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "FPV Drone Shots",
    desc: "Adrenaline-level immersive cinematography — proximity flights, dive shots, one-take reveals built for impact.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 12h4l3-7 6 14 3-7h4" />
      </svg>
    ),
  },
  {
    title: "Edit & Color Grading",
    desc: "Full post-production: edit, sound design, and a signature cinematic color grade tuned to your brand.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export const Services = () => {
  return (
    <section id="services" className="relative py-32 md:py-40">
      <div className="container-cinematic">
        <div className="max-w-3xl mb-16 reveal">
          <span className="text-xs uppercase tracking-[0.35em] text-gold">Services</span>
          <h2 className="mt-4 font-display text-5xl md:text-7xl leading-[0.95]">
            From flight plan to <span className="italic text-luxe-gradient">final frame.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            End-to-end aerial production tailored for premium brands and discerning creators.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className="group relative reveal overflow-hidden rounded-2xl border border-border bg-gradient-card p-8 md:p-10 transition-all duration-700 hover:border-primary/40"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              {/* Glow on hover */}
              <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-radial-glow" />

              <div className="relative flex items-start gap-6">
                <div className="shrink-0 w-14 h-14 rounded-xl border border-border flex items-center justify-center text-gold group-hover:text-primary group-hover:border-primary/50 transition-colors duration-700">
                  {s.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-2xl md:text-3xl">{s.title}</h3>
                    <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
