import { useEffect, useState } from "react";

type Project = {
  id: string;
  title: string;
  category: "Real Estate" | "Travel" | "Events" | "Commercial";
  poster: string;
  video: string;
  span: string; // grid column/row span classes
  location: string;
};

const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Cliffside Villa, Amalfi",
    category: "Real Estate",
    location: "Italy",
    poster:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
    video: "https://cdn.coverr.co/videos/coverr-aerial-view-of-a-luxury-house-2967/1080p.mp4",
    span: "md:col-span-7 md:row-span-2",
  },
  {
    id: "2",
    title: "Iceland Highlands",
    category: "Travel",
    location: "Iceland",
    poster:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80",
    video: "https://cdn.coverr.co/videos/coverr-iceland-mountains-from-the-air-3858/1080p.mp4",
    span: "md:col-span-5",
  },
  {
    id: "3",
    title: "Tokyo at Twilight",
    category: "Commercial",
    location: "Japan",
    poster:
      "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1400&q=80",
    video: "https://cdn.coverr.co/videos/coverr-tokyo-at-night-from-above-2935/1080p.mp4",
    span: "md:col-span-5",
  },
  {
    id: "4",
    title: "Atlas Brand Film",
    category: "Commercial",
    location: "Morocco",
    poster:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1600&q=80",
    video: "https://cdn.coverr.co/videos/coverr-driving-through-a-mountain-road-7517/1080p.mp4",
    span: "md:col-span-7",
  },
  {
    id: "5",
    title: "Coastal Estate Tour",
    category: "Real Estate",
    location: "Portugal",
    poster:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    video: "https://cdn.coverr.co/videos/coverr-pool-side-view-of-a-luxury-villa-2870/1080p.mp4",
    span: "md:col-span-6",
  },
  {
    id: "6",
    title: "Festival Aftermovie",
    category: "Events",
    location: "Germany",
    poster:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1400&q=80",
    video: "https://cdn.coverr.co/videos/coverr-aerial-of-a-music-festival-crowd-1573/1080p.mp4",
    span: "md:col-span-6",
  },
];

const CATEGORIES = ["All", "Real Estate", "Travel", "Events", "Commercial"] as const;

export const Portfolio = () => {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);

  const filtered = PROJECTS.filter((p) => active === "All" || p.category === active);

  // Lock body scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section id="work" className="relative py-32 md:py-40">
      <div className="container-cinematic">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 reveal">
          <div>
            <span className="text-xs uppercase tracking-[0.35em] text-gold">Selected Work</span>
            <h2 className="mt-4 font-display text-5xl md:text-7xl leading-[0.95]">
              Frames from <span className="italic text-luxe-gradient">above.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.2em] border transition-all duration-500 ${
                  active === c
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[260px] md:auto-rows-[280px] gap-4 md:gap-5">
          {filtered.map((p, i) => (
            <PortfolioTile key={p.id} project={p} index={i} onOpen={() => setOpen(p)} />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {open && (
        <div
          className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-10 animate-fade-in-slow"
          onClick={() => setOpen(null)}
        >
          <button
            aria-label="Close"
            onClick={() => setOpen(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all"
          >
            <span className="block w-5 h-px bg-current rotate-45 absolute" />
            <span className="block w-5 h-px bg-current -rotate-45 absolute" />
          </button>
          <div
            className="relative w-full max-w-6xl aspect-video rounded-xl overflow-hidden shadow-deep"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={open.video}
              poster={open.poster}
              autoPlay
              controls
              loop
              className="w-full h-full object-cover bg-black"
            />
            <div className="absolute bottom-0 inset-x-0 p-6 md:p-8 bg-gradient-to-t from-background/95 to-transparent">
              <span className="text-xs uppercase tracking-[0.3em] text-gold">{open.category}</span>
              <h3 className="font-display text-3xl md:text-4xl mt-2">{open.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{open.location}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

const PortfolioTile = ({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) => {
  return (
    <button
      onClick={onOpen}
      className={`group relative overflow-hidden rounded-xl bg-card border border-border text-left reveal ${project.span}`}
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <img
        src={project.poster}
        alt={project.title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
      />
      {/* Hover video preview */}
      <video
        src={project.video}
        muted
        loop
        playsInline
        preload="none"
        onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
        onMouseLeave={(e) => {
          e.currentTarget.pause();
          e.currentTarget.currentTime = 0;
        }}
        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent" />

      <div className="absolute top-5 left-5 flex items-center gap-2">
        <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.25em] bg-background/60 backdrop-blur border border-border">
          {project.category}
        </span>
      </div>

      <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl md:text-3xl leading-tight">{project.title}</h3>
          <p className="text-xs text-muted-foreground uppercase tracking-[0.25em] mt-1">
            {project.location}
          </p>
        </div>
        <span className="shrink-0 w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-all duration-500">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="6 4 20 12 6 20" fill="currentColor" />
          </svg>
        </span>
      </div>
    </button>
  );
};
