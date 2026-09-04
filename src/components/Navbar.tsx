import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, contact } from "@/data/site";
import { EASE } from "@/lib/motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track the section currently in view for the active nav marker.
  useEffect(() => {
    const ids = nav.map((n) => n.href.replace("#", ""));
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Lock scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled || open
            ? "bg-paper/85 backdrop-blur-md border-b border-ink/10"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="container-editorial flex h-16 items-center justify-between md:h-20">
          <a
            href="#top"
            className="group flex items-baseline gap-2"
            aria-label="Back to top — Olanipekun Obaloluwa"
          >
            <span className="font-serif text-xl font-semibold tracking-tight text-ink">
              Olanipekun
            </span>
            <span className="h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-clay transition-transform duration-300 group-hover:scale-125" />
          </a>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-9 md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group relative font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-ink"
                >
                  <span
                    className={`mr-1 transition-colors ${
                      active === item.href ? "text-clay" : "text-ink-faint"
                    }`}
                  >
                    ·
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-2 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
            >
              Let&apos;s talk
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </div>

          {/* Mobile trigger */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <motion.span
              animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block h-[1.5px] w-6 bg-ink"
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              className="block h-[1.5px] w-6 bg-ink"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block h-[1.5px] w-6 bg-ink"
            />
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col bg-paper md:hidden"
          >
            <div className="mt-20 flex flex-1 flex-col justify-between px-6 pb-10 pt-6">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + i * 0.06,
                      duration: 0.6,
                      ease: EASE,
                    }}
                    className="border-b border-ink/10"
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5"
                    >
                      <span className="font-serif text-4xl font-medium tracking-tight text-ink">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-ink-faint">
                        0{i + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="flex items-center gap-6 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-muted">
                <a href={contact.githubHref} target="_blank" rel="noreferrer" className="link-underline">
                  GitHub
                </a>
                <a href={contact.linkedinHref} target="_blank" rel="noreferrer" className="link-underline">
                  LinkedIn
                </a>
                <a href={contact.emailHref} className="link-underline">
                  Email
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
