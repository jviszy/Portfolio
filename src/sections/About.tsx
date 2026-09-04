import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { principles } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 md:py-36">
      <div className="container-editorial">
        {/* section marker */}
        <Reveal>
          <div className="hairline flex items-center justify-between pt-6">
            <span className="eyebrow">About</span>
            <span className="font-mono text-[0.65rem] text-ink-faint">02 / 05</span>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-10">
          {/* Lead statement */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="max-w-2xl font-serif text-[clamp(1.7rem,3.4vw,2.9rem)] font-medium leading-[1.15] tracking-tight text-ink text-balance">
                I&apos;m a full-stack developer and Computer Science student. Most of
                my work sits between two things I like equally — designing an
                interface that feels good to use, and building the{" "}
                <span className="italic text-clay">backend</span> that makes it real.
              </p>
            </Reveal>

            <div className="mt-10 max-w-xl space-y-5 text-[1.02rem] leading-relaxed text-ink-soft">
              <Reveal delay={0.05}>
                <p>
                  I got here by building — small projects that turned into bigger
                  ones, and the habit of actually shipping things rather than
                  leaving them in a folder. Studying Computer Science gave me the
                  fundamentals; the products taught me the rest: how to model
                  data, secure an API, and keep a codebase readable once it grows
                  past its first version.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  I&apos;m drawn to the problems that sit underneath a product —
                  authentication and access control, the shape of an API, the way
                  data moves through a system — and I like turning a rough brief or
                  a design into something people can genuinely use.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Principles */}
          <div className="lg:col-span-5">
            <RevealGroup className="border-t border-ink/15">
              {principles.map((p, i) => (
                <RevealItem key={p.k}>
                  <div className="group grid grid-cols-[auto_1fr] gap-x-5 border-b border-ink/15 py-6">
                    <span className="font-mono text-xs text-ink-faint">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-ink">
                        {p.k}
                      </h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
                        {p.v}
                      </p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
