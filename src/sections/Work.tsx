import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { projects, type Project } from "@/data/site";
import { EASE } from "@/lib/motion";

/** A designed typographic plate used when no screenshot is available. */
function Plate({ project }: { project: Project }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-paper-soft p-8 md:p-10">
      {/* dotted texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: "radial-gradient(rgba(25,23,18,0.14) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="relative flex items-center justify-between">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-faint">
          {project.kind}
        </span>
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-faint">
          {project.year}
        </span>
      </div>
      <div className="relative">
        <span className="block font-serif text-[clamp(3.5rem,9vw,6rem)] font-semibold italic leading-[0.85] text-ink/85">
          {project.accentWord ?? project.title.split(" ")[0].toLowerCase()}
        </span>
        {project.liveHref ? (
          <span className="mt-4 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-clay">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-clay" />
            Live · {project.liveHref.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </span>
        ) : (
          <span className="mt-4 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-faint">
            Preview available on request
          </span>
        )}
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  const [broken, setBroken] = useState(false);
  const showImage = project.image && !broken;

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border border-ink/12 bg-paper-deep">
      {showImage ? (
        <img
          src={project.image}
          alt={`${project.title} — project preview`}
          loading="lazy"
          onError={() => setBroken(true)}
          className="h-full w-full object-cover object-top transition-transform [transition-duration:900ms] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      ) : (
        <div className="h-full w-full transition-transform [transition-duration:900ms] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
          <Plate project={project} />
        </div>
      )}
    </div>
  );
}

function ProjectRow({ project, i }: { project: Project; i: number }) {
  const reduce = useReducedMotion();
  const flipped = i % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: reduce ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
      transition={{ duration: 1, ease: EASE }}
      className="group grid grid-cols-1 items-center gap-y-7 lg:grid-cols-12 lg:gap-x-12"
    >
      {/* Visual */}
      <a
        href={project.liveHref ?? "#contact"}
        target={project.liveHref ? "_blank" : undefined}
        rel={project.liveHref ? "noreferrer" : undefined}
        aria-label={`${project.title} — ${project.kind}`}
        className={`block lg:col-span-7 ${flipped ? "lg:order-2" : "lg:order-1"}`}
      >
        <ProjectVisual project={project} />
      </a>

      {/* Text */}
      <div className={`lg:col-span-5 ${flipped ? "lg:order-1" : "lg:order-2"}`}>
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-sm text-clay">{project.index}</span>
          <span className="eyebrow">{project.kind}</span>
        </div>

        <h3 className="mt-4 font-serif text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.02] tracking-tight text-ink">
          {project.title}
        </h3>

        <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-ink-soft">
          {project.summary}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li
              key={s}
              className="rounded-full border border-ink/20 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ink-muted"
            >
              {s}
            </li>
          ))}
        </ul>

        {(project.liveHref || project.sourceHref) && (
          <div className="mt-7 flex flex-wrap items-center gap-6">
            {project.liveHref && (
              <a
                href={project.liveHref}
                target="_blank"
                rel="noreferrer"
                className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-ink"
              >
                <span className="link-underline">View project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            )}
            {project.sourceHref && (
              <a
                href={project.sourceHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                <Github className="h-4 w-4" />
                <span className="link-underline">Source</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Work() {
  return (
    <section id="work" className="scroll-mt-24 bg-paper py-24 md:py-32">
      <div className="container-editorial">
        <Reveal>
          <div className="hairline flex items-end justify-between pt-6">
            <div>
              <span className="eyebrow">Selected Work</span>
              <h2 className="mt-4 font-serif text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-tightest text-ink">
                Things I&apos;ve built
              </h2>
            </div>
            <span className="hidden font-mono text-[0.65rem] text-ink-faint sm:block">
              03 / 05
            </span>
          </div>
        </Reveal>

        <div className="mt-16 space-y-24 md:mt-24 md:space-y-32">
          {projects.map((p, i) => (
            <ProjectRow key={p.title} project={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
