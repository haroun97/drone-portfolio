export const FloatingContact = () => {
  return (
    <a
      href="https://wa.me/49000000000"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group"
    >
      <span className="absolute inset-0 rounded-full bg-primary/40 animate-pulse-glow" />
      <span className="relative flex items-center gap-3 bg-foreground text-background pl-4 pr-5 py-3.5 rounded-full shadow-cinematic hover:bg-primary hover:text-primary-foreground transition-all duration-500">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
          <path d="M20.52 3.48A11.94 11.94 0 0 0 12 0C5.37 0 0 5.37 0 12a11.92 11.92 0 0 0 1.64 6.06L0 24l6.18-1.62A12 12 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.21-3.48-8.52ZM12 22a10 10 0 0 1-5.1-1.4l-.36-.22-3.67.96.98-3.58-.24-.37A10 10 0 1 1 22 12c0 5.52-4.48 10-10 10Zm5.47-7.5c-.3-.15-1.78-.88-2.05-.98-.27-.1-.47-.15-.67.15-.2.3-.78.98-.96 1.18-.18.2-.36.22-.66.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.18-.3-.02-.47.13-.62.13-.13.3-.36.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.5-.5-.67-.5h-.57c-.2 0-.5.07-.77.38-.27.3-1.02 1-1.02 2.45 0 1.45 1.04 2.85 1.18 3.05.15.2 2.05 3.13 4.97 4.4.7.3 1.25.48 1.67.62.7.22 1.34.18 1.85.12.57-.07 1.78-.72 2.03-1.4.25-.7.25-1.3.18-1.43-.07-.13-.27-.2-.57-.35Z"/>
        </svg>
        <span className="hidden sm:inline text-xs uppercase tracking-[0.2em]">WhatsApp</span>
      </span>
    </a>
  );
};
