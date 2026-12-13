"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { projects, site } from "@/lib/data";
import Magnetic from "./Magnetic";
import { scrollToId } from "./SmoothScroll";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const headline = useRef<HTMLHeadingElement>(null);
  // The slide-in finishes once the headline is in the upper half of the screen,
  // so it always rests fully on screen, however tall the footer is.
  const { scrollYProgress } = useScroll({ target: headline, offset: ["start end", "start 45%"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-18%", "0%"], { clamp: true });
  const x2 = useTransform(scrollYProgress, [0, 1], ["14%", "0%"], { clamp: true });

  const socials = [
    site.github && { label: "GitHub", href: site.github },
    site.linkedin && { label: "LinkedIn", href: site.linkedin },
    ...projects.map((p) => ({ label: p.domain, href: p.url })),
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer id="contact" ref={ref} className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-40%] left-1/2 size-[90vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,183,121,0.14)_0%,transparent_60%)]"
      />
      <div className="shell relative pt-[clamp(6rem,12vw,14rem)]">
        <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.25em] text-mute uppercase">
          <span className="text-gold">(04)</span>
          <span className="h-px w-10 bg-line" />
          <span>Contact</span>
        </div>

        <h2 ref={headline} className="mt-10 font-display text-[clamp(3.5rem,12.5vw,17rem)] leading-[0.85] font-extrabold tracking-[-0.06em]">
          <motion.span style={{ x }} className="block sm:whitespace-nowrap">
            Let&apos;s build
          </motion.span>
          <motion.span style={{ x: x2 }} className="block sm:whitespace-nowrap">
            <span className="font-serif font-normal tracking-[-0.02em] text-gold italic">something</span> great.
          </motion.span>
        </h2>

        <div className="mt-[clamp(3rem,6vw,7rem)] flex flex-col gap-10 border-t border-line pt-10 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[40ch] text-lg leading-relaxed text-bone/70">
            Have a product in mind, a platform that needs building, or a role for a MERN developer? I&apos;d love to
            hear about it.
          </p>
          <div className="flex items-center gap-6">
            {site.email ? (
              <Magnetic strength={0.4}>
                <a
                  href={`mailto:${site.email}`}
                  className="grid size-[clamp(8rem,11vw,13rem)] place-items-center rounded-full bg-gold text-center font-display text-lg font-semibold text-ink transition-colors duration-300 hover:bg-bone"
                >
                  Say hello
                  <span className="sr-only"> by email</span>
                </a>
              </Magnetic>
            ) : null}
          </div>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {[
            { k: "Name", v: site.name },
            site.email && { k: "Email", v: site.email, href: `mailto:${site.email}` },
            site.phone && { k: "Mobile", v: site.phone, href: site.phoneHref },
          ]
            .filter(Boolean)
            .map((item) => {
              const c = item as { k: string; v: string; href?: string };
              const inner = (
                <>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-mute uppercase">{c.k}</span>
                  <span className="mt-3 block font-display text-[clamp(1.25rem,1.9vw,2.4rem)] font-semibold tracking-[-0.02em] break-all transition-colors duration-300 group-hover:text-gold">
                    {c.v}
                  </span>
                </>
              );
              return c.href ? (
                <a key={c.k} href={c.href} className="group block bg-ink p-6 transition-colors duration-500 hover:bg-ink-3 lg:p-8">
                  {inner}
                </a>
              ) : (
                <div key={c.k} className="group bg-ink p-6 lg:p-8">
                  {inner}
                </div>
              );
            })}
        </div>

        <ul className="mt-8 flex flex-wrap gap-3">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition-colors duration-300 hover:border-bone hover:bg-bone hover:text-ink"
              >
                {s.label}
                <span className="transition-transform duration-500 ease-expo group-hover:rotate-45">↗</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-[clamp(5rem,10vw,10rem)] flex flex-col gap-4 border-t border-line py-8 font-mono text-[11px] tracking-[0.2em] text-mute uppercase sm:flex-row sm:items-center sm:justify-between">
          <span>
            © 2026 {site.name}
          </span>
          <span>Built with Next.js & GSAP</span>
          <button onClick={() => scrollToId("top")} className="text-left transition-colors hover:text-gold sm:text-right">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
