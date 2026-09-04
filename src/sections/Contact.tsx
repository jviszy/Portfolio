import type { ComponentType } from "react";
import { Mail, Phone, Linkedin, Github } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { contact } from "@/data/site";

function WhatsApp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.002-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 016.988 2.9 9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

type Channel = {
  label: string;
  hint: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  external?: boolean;
  aria: string;
};

const channels: Channel[] = [
  {
    label: "WhatsApp",
    hint: "Message me",
    href: contact.whatsappHref,
    icon: WhatsApp,
    external: true,
    aria: "Message Olanipekun on WhatsApp",
  },
  {
    label: "Email",
    hint: "Send a note",
    href: contact.emailHref,
    icon: Mail,
    aria: "Email Olanipekun Obaloluwa",
  },
  {
    label: "Call",
    hint: "Ring me",
    href: contact.phoneHref,
    icon: Phone,
    aria: "Call Olanipekun Obaloluwa",
  },
  {
    label: "LinkedIn",
    hint: "Connect",
    href: contact.linkedinHref,
    icon: Linkedin,
    external: true,
    aria: "Open Olanipekun's LinkedIn profile in a new tab",
  },
  {
    label: "GitHub",
    hint: "See the code",
    href: contact.githubHref,
    icon: Github,
    external: true,
    aria: "Open Olanipekun's GitHub profile in a new tab",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-ink py-24 text-paper md:py-36">
      <div className="container-editorial">
        <Reveal>
          <div className="flex items-center justify-between border-t border-paper/15 pt-6">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-paper/50">
              Contact
            </span>
            <span className="font-mono text-[0.65rem] text-paper/40">05 / 05</span>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-serif text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-tightest text-paper text-balance">
                Have something
                <br />
                worth building?
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-paper/70">
                I&apos;m open to freelance work, collaborations and roles where I
                can build real products. The quickest way to reach me is a
                message — pick whichever you prefer.
              </p>
            </Reveal>
          </div>

          {/* Channels */}
          <div className="lg:col-span-5">
            <RevealGroup className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
              {channels.map((c) => {
                const Icon = c.icon;
                return (
                  <RevealItem key={c.label}>
                    <a
                      href={c.href}
                      title={c.aria}
                      aria-label={c.aria}
                      {...(c.external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className="group flex h-full flex-col justify-between gap-8 border border-paper/15 p-5 transition-colors duration-300 hover:border-paper/0 hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                    >
                      <Icon className="h-6 w-6 text-paper/90 transition-transform duration-300 group-hover:-translate-y-0.5" />
                      <span className="flex flex-col">
                        <span className="font-serif text-lg font-medium text-paper">
                          {c.label}
                        </span>
                        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-paper/50 transition-colors group-hover:text-paper/80">
                          {c.hint}
                        </span>
                      </span>
                    </a>
                  </RevealItem>
                );
              })}
              {/* trailing tile to balance the grid */}
              <RevealItem className="hidden lg:block">
                <div className="flex h-full items-end border border-dashed border-paper/15 p-5">
                  <span className="font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.16em] text-paper/40">
                    Based in Nigeria · Available worldwide, remote
                  </span>
                </div>
              </RevealItem>
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
