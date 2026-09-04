import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { stack } from "@/data/site";

export default function Stack() {
  return (
    <section id="stack" className="scroll-mt-24 bg-paper-soft py-24 md:py-32">
      <div className="container-editorial">
        <Reveal>
          <div className="hairline flex items-end justify-between pt-6">
            <div>
              <span className="eyebrow">Stack &amp; Tooling</span>
              <h2 className="mt-4 max-w-2xl font-serif text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-tightest text-ink">
                The tools behind the work
              </h2>
            </div>
            <span className="hidden font-mono text-[0.65rem] text-ink-faint sm:block">
              04 / 05
            </span>
          </div>
        </Reveal>

        <RevealGroup className="mt-14 border-t border-ink/15">
          {stack.map((row) => (
            <RevealItem key={row.group}>
              <div className="grid grid-cols-1 gap-y-3 border-b border-ink/15 py-7 md:grid-cols-12 md:gap-x-8">
                <div className="md:col-span-3">
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink-muted">
                    {row.group}
                  </span>
                </div>
                <div className="md:col-span-9">
                  <ul className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
                    {row.items.map((item, idx) => (
                      <li key={item} className="flex items-center gap-1.5">
                        <span className="font-serif text-lg text-ink transition-colors duration-200 hover:text-clay md:text-xl">
                          {item}
                        </span>
                        {idx < row.items.length - 1 && (
                          <span aria-hidden className="text-ink-faint">
                            /
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-ink-muted">
            I lean on AI-assisted tools to move quickly — but the architecture,
            the decisions, and the review stay mine.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
