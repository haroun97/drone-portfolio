import portrait from "@/assets/portrait.jpg";

export const About = () => {
  return (
    <section id="about" className="relative py-32 md:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-glow opacity-40 pointer-events-none" />
      <div className="container-cinematic grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Portrait */}
        <div className="lg:col-span-5 reveal">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-blue-gold opacity-20 blur-3xl rounded-full" />
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border shadow-deep">
              <img
                src={portrait}
                alt="Portrait of the drone filmmaker"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.3em] text-gold-soft">
                  [Your Name]
                </span>
                <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Pilot · Director
                </span>
              </div>
            </div>
            {/* Stat chip */}
            <div className="absolute -bottom-8 -right-4 md:-right-10 glass-panel rounded-2xl px-6 py-5 shadow-cinematic">
              <div className="text-3xl font-display">7+</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-1">
                Years in flight
              </div>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-7 reveal" style={{ transitionDelay: "120ms" }}>
          <span className="text-xs uppercase tracking-[0.35em] text-gold">About</span>
          <h2 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05]">
            A storyteller with a perspective <span className="italic text-luxe-gradient">few ever see.</span>
          </h2>
          <div className="mt-8 space-y-5 text-muted-foreground text-lg leading-relaxed max-w-2xl">
            <p>
              I'm a passionate drone filmmaker specializing in cinematic aerial visuals for real
              estate, travel, and commercial projects. My goal is to create visually stunning
              content that captures attention and tells a story from a unique perspective.
            </p>
            <p>
              From cliffside estates on the Mediterranean to neon-lit metropolises at twilight,
              every flight is composed like a film — measured, deliberate, and built around the
              emotion of the place.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
            {[
              { n: "180+", l: "Projects" },
              { n: "32", l: "Countries" },
              { n: "4K · 6K", l: "Cinema-grade" },
              { n: "EU", l: "A2 / STS Cert." },
            ].map((s) => (
              <div key={s.l} className="border-l border-border pl-4">
                <div className="font-display text-2xl">{s.n}</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-1">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
