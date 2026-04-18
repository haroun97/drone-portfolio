import { useEffect, useState } from "react";

const TESTIMONIALS = [
  {
    quote:
      "The aerial sequences elevated our luxury listings into something cinematic — properties moved 40% faster after launch.",
    name: "Élise Marchand",
    role: "Head of Marketing, Côte Atelier Estates",
  },
  {
    quote:
      "Calm under pressure, technically flawless, and an eye for storytelling that you simply can't fake. A true creative partner.",
    name: "Jonas Becker",
    role: "Creative Director, NORD/Brand Studio",
  },
  {
    quote:
      "Our festival aftermovie has become the benchmark sponsors compare every other brand event to. Truly world-class work.",
    name: "Maria Fontana",
    role: "Producer, Helios Live Events",
  },
  {
    quote:
      "From the first frame to the final grade, the entire piece felt like a feature film. Our brand has never looked better.",
    name: "Daniel Reyes",
    role: "Founder, Atlas Outdoor Co.",
  },
];

export const Testimonials = () => {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % TESTIMONIALS.length), 6500);
    return () => clearInterval(id);
  }, []);

  const t = TESTIMONIALS[i];

  return (
    <section id="testimonials" className="relative py-32 md:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-glow opacity-30 pointer-events-none" />

      <div className="container-cinematic">
        <div className="text-center max-w-3xl mx-auto reveal">
          <span className="text-xs uppercase tracking-[0.35em] text-gold">Stories</span>
          <h2 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05]">
            Trusted by brands that <span className="italic text-luxe-gradient">demand more.</span>
          </h2>
        </div>

        <div className="mt-20 max-w-4xl mx-auto reveal">
          <div className="relative min-h-[280px] md:min-h-[240px]">
            {TESTIMONIALS.map((tt, idx) => (
              <blockquote
                key={tt.name}
                className={`absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  idx === i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"
                }`}
                aria-hidden={idx !== i}
              >
                <p className="font-display text-2xl md:text-4xl leading-[1.25] text-center">
                  <span className="text-gold mr-2">“</span>
                  {tt.quote}
                  <span className="text-gold ml-1">”</span>
                </p>
                <footer className="mt-10 text-center">
                  <div className="text-sm uppercase tracking-[0.25em]">{tt.name}</div>
                  <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mt-2">
                    {tt.role}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Dots */}
          <div className="mt-14 flex items-center justify-center gap-3">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Show testimonial ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-px transition-all duration-700 ${
                  idx === i ? "w-12 bg-gold" : "w-6 bg-border hover:bg-foreground/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Logos strip */}
        <div className="mt-24 reveal">
          <div className="hairline mb-10" />
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-muted-foreground/70">
            {["NORD/STUDIO", "ATLAS OUTDOOR", "HELIOS LIVE", "CÔTE ATELIER", "MARCH&CO", "SOLARIS"].map(
              (logo) => (
                <span
                  key={logo}
                  className="text-sm tracking-[0.35em] uppercase hover:text-foreground transition-colors duration-500"
                >
                  {logo}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
