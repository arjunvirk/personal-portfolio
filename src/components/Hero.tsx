"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { site } from "@/lib/data";
import { useLoaded } from "@/lib/loaded";
import { scrollToId } from "./SmoothScroll";
import Magnetic from "./Magnetic";

const ease = [0.16, 1, 0.3, 1] as const;

function Letters({ text, delay, show }: { text: string; delay: number; show: boolean }) {
  return (
    <span className="inline-flex overflow-hidden pb-[0.04em]" aria-hidden>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%", rotate: 8 }}
          animate={show ? { y: "0%", rotate: 0 } : {}}
          transition={{ duration: 1.2, delay: delay + i * 0.05, ease }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const show = useLoaded();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.6]);

  const fadeUp = (d: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: show ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1, delay: d, ease },
  });

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[4.5rem]"
    >
      {/* Ambient background */}
      <motion.div
        aria-hidden
        style={{ scale: glowScale }}
        className="pointer-events-none absolute -top-[30%] right-[-20%] size-[80vmax] rounded-full bg-[radial-gradient(circle,rgba(217,183,121,0.16)_0%,rgba(217,183,121,0.04)_35%,transparent_65%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(242,238,230,0.04)_1px,transparent_1px)] bg-[size:calc(100%/6)_100%] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <motion.div style={{ opacity: fade }} className="shell relative flex flex-1 flex-col justify-between gap-10 py-8 sm:py-12">
        {/* Meta row */}
        <div className="grid grid-cols-2 gap-4 font-mono text-[11px] tracking-[0.2em] text-mute uppercase sm:grid-cols-4">
          {[
            ["Portfolio", "Selected work 2026"],
            ["Discipline", site.role],
            ["Focus", "Fintech & edtech"],
            ["Based in", site.location],
          ].map(([k, v], i) => (
            <motion.div key={k} {...fadeUp(0.3 + i * 0.08)} className={i > 1 ? "hidden sm:block" : ""}>
              <div className="text-gold">{k}</div>
              <div className="mt-1 text-bone/80">{v}</div>
            </motion.div>
          ))}
        </div>

        {/* Name */}
        <motion.h1
          style={{ y: nameY }}
          className="font-display leading-[0.82] font-extrabold tracking-[-0.055em] uppercase"
          aria-label={`${site.name}, ${site.role}`}
        >
          <span className="block text-[min(23vw,32vh)]">
            <Letters text={site.firstName} delay={0.1} show={show} />
          </span>
          <span className="flex flex-wrap items-end gap-x-[3vw] gap-y-4">
            <span className="text-[min(23vw,32vh)]">
              <Letters text={site.lastName} delay={0.35} show={show} />
            </span>
            <motion.span
              {...fadeUp(0.9)}
              className="mb-[0.6em] max-w-[18ch] font-serif text-[clamp(1.6rem,3.2vw,4.5rem)] leading-[0.95] font-normal tracking-[-0.01em] normal-case italic"
            >
              <span className="gold-text">MERN developer</span>
              <span className="text-bone/70"> crafting products people trust.</span>
            </motion.span>
          </span>
        </motion.h1>

        {/* Intro + actions */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <motion.p {...fadeUp(1.05)} className="max-w-[46ch] text-lg leading-relaxed text-bone/70 lg:col-span-5">
            I design and build full-stack web apps with MongoDB, Express, React and Node.js. From a trading academy
            platform to a bank-grade investor portal, I ship things that real people log into every day.
          </motion.p>
          <motion.div {...fadeUp(1.15)} className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:col-start-7">
            <Magnetic>
              <button
                onClick={() => scrollToId("work")}
                className="group inline-flex items-center gap-3 rounded-full bg-gold py-4 pr-4 pl-7 font-medium text-ink transition-colors duration-300 hover:bg-gold-2"
              >
                View selected work
                <span className="grid size-8 place-items-center rounded-full bg-ink text-gold transition-transform duration-500 ease-expo group-hover:rotate-[-45deg]">
                  →
                </span>
              </button>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => scrollToId("contact")}
                className="rounded-full border border-line px-7 py-4 font-medium transition-colors duration-300 hover:border-bone"
              >
                Let&apos;s talk
              </button>
            </Magnetic>
          </motion.div>
          <motion.div
            {...fadeUp(1.25)}
            className="hidden items-center justify-end gap-3 font-mono text-[11px] tracking-[0.2em] text-mute uppercase lg:col-span-2 lg:col-start-11 lg:flex"
          >
            Scroll
            <span className="relative block h-12 w-px overflow-hidden bg-line">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-gold"
                animate={{ y: ["-100%", "200%"] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
