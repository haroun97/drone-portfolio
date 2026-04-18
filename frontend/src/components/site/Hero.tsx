import { useEffect, useRef } from "react";

const HERO_VIDEO =
  "https://cdn.coverr.co/videos/coverr-an-aerial-shot-of-a-coastline-7235/1080p.mp4";
// Fallback poster — looks good even if video is slow
const POSTER =
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2400&q=80";

export const Hero = () => {
  const layerRef = useRef<HTMLDivElement>(null);

  // Subtle parallax on hero
  useEffect(() => {
    const onScroll = () => {
      if (!layerRef.current) return;
      const y = window.scrollY;
      layerRef.current.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(${1 + y * 0.0003})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="top" className="relative h-screen w-full overflow-hidden">
      {/* Video / image background */}
      <div ref={layerRef} className="absolute inset-0 will-change-transform">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={POSTER}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        {/* Fallback image layer (shows behind video on slow nets) */}
        <img
          src={POSTER}
          alt="Cinematic aerial coastline"
          className="absolute inset-0 w-full h-full object-cover -z-10"
          loading="eager"
        />
      </div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-gradient-hero-overlay" />
      <div className="absolute inset-0 bg-gradient-radial-glow opacity-60" />
      <div className="absolute inset-0 bg-background/30" />

      {/* Top hairline */}
      <div className="absolute top-24 left-0 right-0 hairline opacity-40" />

      {/* Content */}
      <div className="relative h-full container-cinematic flex flex-col justify-center">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8 animate-fade-in-slow">
            <span className="h-px w-12 bg-gold" />
            <span className="text-xs uppercase tracking-[0.35em] text-gold-soft">
              Aerial Cinematography · Est. 2018
            </span>
          </div>

          <h1
            className="font-display text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.95] tracking-tight animate-fade-in"
            style={{ animationDelay: "150ms", opacity: 0 }}
          >
            <span className="block">Cinematic</span>
            <span className="block text-luxe-gradient italic">Drone Filmmaker</span>
          </h1>

          <p
            className="mt-8 max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed animate-fade-in"
            style={{ animationDelay: "450ms", opacity: 0 }}
          >
            Aerial visuals that elevate brands, real estate, and storytelling — captured from
            perspectives the world rarely sees.
          </p>

          <div
            className="mt-10 flex flex-wrap items-center gap-4 animate-fade-in"
            style={{ animationDelay: "650ms", opacity: 0 }}
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-foreground text-background text-sm uppercase tracking-[0.2em] hover:bg-primary hover:text-primary-foreground transition-all duration-500 shadow-cinematic"
            >
              View Reel
              <span className="inline-block w-2 h-2 rounded-full bg-primary group-hover:bg-background transition-colors" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full border border-border text-sm uppercase tracking-[0.2em] hover:border-gold hover:text-gold transition-all duration-500"
            >
              Start a project
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            Scroll
          </span>
          <div className="h-12 w-px bg-gradient-to-b from-foreground/60 to-transparent animate-scroll-bounce" />
        </div>

        {/* Bottom-right meta */}
        <div className="absolute bottom-10 right-6 md:right-16 hidden md:flex items-center gap-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <span>4K · 60fps</span>
          <span className="h-px w-8 bg-border" />
          <span>Worldwide</span>
        </div>
      </div>
    </section>
  );
};
