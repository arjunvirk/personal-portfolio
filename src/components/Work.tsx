"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { projects, type Project } from "@/lib/data";
import SectionLabel from "./SectionLabel";
import Magnetic from "./Magnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ease = [0.16, 1, 0.3, 1] as const;

function BrowserFrame({ p }: { p: Project }) {
  return (
    <div className="shot-frame overflow-hidden rounded-[clamp(0.75rem,1.2vw,1.5rem)] border border-line bg-ink-3 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="mx-auto flex max-w-sm flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 py-1 font-mono text-[11px] text-mute">
          <svg width="9" height="11" viewBox="0 0 9 11" fill="none" aria-hidden>
            <rect x="0.5" y="4.5" width="8" height="6" rx="1" stroke="currentColor" />
            <path d="M2.5 4.5V3a2 2 0 1 1 4 0v1.5" stroke="currentColor" />
          </svg>
          {p.domain}
        </div>
        <div className="w-10" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={p.image}
          alt={`${p.name} website homepage`}
          fill
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="shot-img object-cover object-top"
          quality={85}
        />
      </div>
    </div>
  );
}

function PhoneFrame({ p }: { p: Project }) {
  return (
    <div className="phone w-[clamp(7rem,15vw,17rem)] rounded-[clamp(1.2rem,2.2vw,2.6rem)] border border-line bg-ink p-[clamp(0.3rem,0.5vw,0.6rem)] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)]">
      <div className="relative aspect-[390/844] overflow-hidden rounded-[clamp(0.95rem,1.8vw,2.1rem)]">
        <Image src={p.mobileImage} alt={`${p.name} on a phone`} fill sizes="18vw" className="object-cover object-top" />
      </div>
    </div>
  );
}

function ProjectBlock({ p }: { p: Project }) {
  return (
    <article className="project relative border-t border-line pt-[clamp(2.5rem,5vw,6rem)]">
      {/* Title row */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.25em] text-mute uppercase">
            <span style={{ color: p.accent }}>{p.index}</span>
            <span>{p.kind}</span>
          </div>
          <h3 className="mt-4 overflow-hidden font-display text-[clamp(3.25rem,10vw,13rem)] leading-[0.88] font-extrabold tracking-[-0.055em]">
            <motion.span
              className="block"
              initial={{ y: "100%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1.2, ease }}
            >
              {p.name}
            </motion.span>
          </h3>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end lg:text-right">
          <p className="font-serif text-[clamp(1.5rem,2.4vw,3.25rem)] leading-[1.05] italic">{p.headline}</p>
          <Magnetic>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full border border-line py-2 pr-2 pl-5 text-sm transition-colors duration-300 hover:border-transparent hover:bg-bone hover:text-ink"
            >
              Visit {p.domain}
              <span className="grid size-8 place-items-center rounded-full bg-bone text-ink transition-all duration-500 ease-expo group-hover:rotate-45 group-hover:bg-ink group-hover:text-bone">
                ↗
              </span>
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Showcase */}
      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="Visit"
        aria-label={`Open ${p.name} live site`}
        className="shot relative mt-[clamp(2rem,4vw,5rem)] block"
      >
        <div
          aria-hidden
          className="absolute -inset-[6%] -z-10 opacity-40 blur-3xl"
          style={{ background: `radial-gradient(50% 50% at 50% 50%, ${p.accent}55, transparent 70%)` }}
        />
        <div className="shot-clip">
          <BrowserFrame p={p} />
        </div>
        <div className="phone-wrap absolute right-[3%] -bottom-[8%] hidden sm:block">
          <PhoneFrame p={p} />
        </div>
      </a>

      {/* Details */}
      <div className="mt-[clamp(5rem,9vw,10rem)] grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-lg leading-relaxed text-bone/80">{p.summary}</p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6 text-sm">
            <div>
              <dt className="font-mono text-[11px] tracking-[0.2em] text-mute uppercase">Role</dt>
              <dd className="mt-1">{p.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.2em] text-mute uppercase">Year</dt>
              <dd className="mt-1">{p.year} · Live</dd>
            </div>
          </dl>
          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
            {p.stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-[clamp(1.5rem,2.6vw,3.25rem)] leading-none font-bold tracking-[-0.04em]" style={{ color: p.accent }}>
                  {s.value}
                </div>
                <div className="mt-2 text-xs text-mute">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {p.highlights.map((h, i) => (
              <motion.li
                key={h.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.9, delay: i * 0.08, ease }}
                className="group bg-ink p-6 transition-colors duration-500 hover:bg-ink-3 xl:p-8"
              >
                <div className="font-mono text-[11px] text-mute">0{i + 1}</div>
                <h4 className="mt-6 font-display text-xl font-semibold tracking-tight">{h.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-mute">{h.body}</p>
                <div className="mt-6 h-px w-0 transition-all duration-700 ease-expo group-hover:w-full" style={{ background: p.accent }} />
              </motion.li>
            ))}
          </ul>
          <div className="mt-8">
            <div className="font-mono text-[11px] tracking-[0.2em] text-mute uppercase">Built with</div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-xs text-bone/80 transition-colors hover:border-bone/40">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".shot").forEach((shot) => {
          // Screenshot opens up from a framed inset as it scrolls into view.
          gsap.fromTo(
            shot.querySelector(".shot-clip"),
            { clipPath: "inset(12% 10% 12% 10% round 24px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              ease: "none",
              scrollTrigger: { trigger: shot, start: "top 95%", end: "top 30%", scrub: true },
            },
          );
          gsap.fromTo(
            shot.querySelector(".shot-img"),
            { scale: 1.25 },
            { scale: 1, ease: "none", scrollTrigger: { trigger: shot, start: "top bottom", end: "bottom top", scrub: true } },
          );
          const phone = shot.querySelector(".phone-wrap");
          if (phone)
            gsap.fromTo(
              phone,
              { yPercent: 40, rotate: 6 },
              { yPercent: -10, rotate: -2, ease: "none", scrollTrigger: { trigger: shot, start: "top bottom", end: "bottom top", scrub: true } },
            );
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="work" ref={root} className="shell pb-[clamp(4rem,10vw,12rem)]">
      <div className="flex flex-col gap-8 pb-[clamp(3rem,6vw,7rem)] lg:flex-row lg:items-end lg:justify-between">
        <div>
          <SectionLabel index="02">Selected work</SectionLabel>
          <h2 className="mt-8 font-display text-[clamp(3rem,9vw,12rem)] leading-[0.88] font-extrabold tracking-[-0.055em]">
            Products,
            <br />
            <span className="font-serif font-normal tracking-[-0.02em] text-gold italic">not</span> prototypes.
          </h2>
        </div>
        <p className="max-w-[38ch] text-lg leading-relaxed text-mute">
          Two live platforms, designed and built end to end. Both handle the things that
          matter most: people&apos;s learning and people&apos;s money.
        </p>
      </div>

      <div className="space-y-[clamp(6rem,12vw,14rem)]">
        {projects.map((p) => (
          <ProjectBlock key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}
