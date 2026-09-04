import { nav } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink pb-10 text-paper">
      <div className="container-editorial">
        <div className="flex flex-col gap-8 border-t border-paper/15 pt-10 md:flex-row md:items-end md:justify-between">
          <div>
            <a href="#top" className="font-serif text-2xl font-semibold tracking-tight text-paper">
              Olanipekun<span className="text-clay">.</span>
            </a>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-paper/50">
              Full-stack developer building modern web applications and the
              systems behind them.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-paper/60 transition-colors hover:text-paper"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 text-[0.7rem] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono">© {year} Olanipekun Obaloluwa</span>
          <a
            href="#top"
            className="font-mono uppercase tracking-[0.18em] transition-colors hover:text-paper"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
