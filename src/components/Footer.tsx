export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/20 dark:border-white/10 glass-effect bg-gradient-to-r from-white/80 to-blue-50/80 dark:from-slate-900/80 dark:to-blue-950/40 smooth-transition">
      <div className="px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
        <p className="text-foreground/70 font-medium">
          © {currentYear} DSA with JavaScript<span className="text-primary mx-2">•</span>All rights reserved.
        </p>
        <p className="text-foreground/70">
          Made with <span className="text-red-500 animate-pulse">♥</span> by{' '}
          <span className="font-bold text-gradient">Prathap Karaka</span>
        </p>
      </div>
    </footer>
  );
}
