import { motion, useReducedMotion } from "framer-motion";
import { person } from "@/data/site";
import { EASE } from "@/lib/motion";

const line = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 1, delay: 0.15 + i * 0.09, ease: EASE },
  }),
};

export default function Hero() {
  const reduce = useReducedMotion();

  const Headline = () => {
    const lines = ["Olanipekun", "Obaloluwa"];
    if (reduce) {
      return (
        <h1 className="font-serif text-ink">
          {lines.map((l) => (
            <span key={l} className="block text-[clamp(3.2rem,12vw,8.5rem)] font-semibold leading-[0.9] tracking-tightest">
              {l}
            </span>
          ))}
        </h1>
      );
    }
    return (
      <h1 className="font-serif text-ink">
        {lines.map((l, i) => (
          <span key={l} className="block overflow-hidden pb-[0.06em]">
            <motion.span
              custom={i}
              variants={line}
              initial="hidden"
              animate="show"
              className="block text-[clamp(3.2rem,12vw,8.5rem)] font-semibold leading-[0.9] tracking-tightest"
            >
              {l}
            </motion.span>
          </span>
        ))}
      </h1>
    );
  };

  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-32">
      {/* faint magazine grid rules */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="container-editorial h-full">
          <div className="relative grid h-full grid-cols-4">
            <div className="border-l border-ink/5" />
            <div className="border-l border-ink/5" />
            <div className="border-l border-ink/5" />
            <div className="border-l border-r border-ink/5" />
          </div>
        </div>
      </div>

      <div className="container-editorial relative">
        <div className="grid grid-cols-1 items-center gap-y-10 pb-16 lg:grid-cols-12 lg:gap-x-8 lg:pb-24">
          {/* Text column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.05 }}
              className="eyebrow mb-6 flex items-center gap-3"
            >
              <span className="inline-block h-px w-8 bg-clay" />
              Full-Stack Developer · CS Student
            </motion.p>

            <Headline />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
              className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft md:text-xl"
            >
              I build modern web applications, scalable backend systems and APIs —
              turning ideas, designs and requirements into products that actually{" "}
              <span className="font-serif italic text-clay">ship</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.68, ease: EASE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-transform duration-300 hover:-translate-y-0.5"
              >
                View my work
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#contact"
                className="link-underline inline-flex items-center gap-2 py-1 text-sm font-medium text-ink"
              >
                Let&apos;s talk
              </a>
            </motion.div>
          </div>

          {/* Portrait column */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <motion.figure
              initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
              className="relative mx-auto max-w-[340px] lg:max-w-none"
            >
              {/* offset frame */}
              <div aria-hidden className="absolute -bottom-3 -right-3 h-full w-full border border-ink/25" />
              <div className="relative overflow-hidden bg-paper-deep">
                <img
                  src={person.portrait}
                  alt="Portrait of Olanipekun Obaloluwa"
                  width={980}
                  height={1280}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                />
                {/* warm wash to seat the photo into the paper palette */}
                <div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-multiply" style={{ background: "linear-gradient(180deg, rgba(239,234,223,0) 55%, rgba(181,70,30,0.16) 100%)" }} />
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink-faint">
                <span>Olanipekun Obaloluwa</span>
                <span>Fig. 01</span>
              </figcaption>
            </motion.figure>
          </div>
        </div>

        {/* scroll cue */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="hairline flex items-center justify-between py-5 font-mono text-[0.65rem] uppercase tracking-[0.24em] text-ink-muted"
        >
          <span>Scroll to explore</span>
          <motion.span
            aria-hidden
            animate={reduce ? {} : { y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            ↓
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
