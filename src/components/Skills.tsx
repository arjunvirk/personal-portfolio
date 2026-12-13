"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { claudeSkills, coreStack, mern, toolbox } from "@/lib/data";
import SectionLabel from "./SectionLabel";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ease = [0.16, 1, 0.3, 1] as const;

function ClaudeMark({ className = "" }: { className?: string }) {
  // A simple sunburst mark, drawn here rather than copied from any logo.
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x="47" y="6" width="6" height="40" rx="3" fill="currentColor" transform={`rotate(${i * 30} 50 50)`} />
      ))}
    </svg>
  );
}

export default function Skills() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".mern-letter", {
          yPercent: 100,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: ".mern-grid", start: "top 80%" },
        });
        gsap.to(".claude-mark", {
          rotate: 180,
          ease: "none",
          scrollTrigger: { trigger: ".claude-card", start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="skills" ref={root} className="relative border-t border-line bg-ink-2 py-[clamp(6rem,12vw,14rem)]">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="03">Skills</SectionLabel>
            <h2 className="mt-8 font-display text-[clamp(3rem,9vw,12rem)] leading-[0.88] font-extrabold tracking-[-0.055em]">
              Full stack,
              <br />
              <span className="font-serif font-normal tracking-[-0.02em] text-gold italic">end to end.</span>
            </h2>
          </div>
          <p className="max-w-[38ch] text-lg leading-relaxed text-mute">
            I&apos;m a MERN developer. I design the data, write the API, build the interface and put it live.
          </p>
        </div>

        {/* MERN */}
        <div className="mern-grid mt-[clamp(3rem,6vw,7rem)] grid grid-cols-2 border-t border-l border-line lg:grid-cols-4">
          {mern.map((m) => (
            <div
              key={m.letter}
              className="group relative overflow-hidden border-r border-b border-line p-[clamp(1.25rem,2.5vw,3rem)]"
            >
              <div className="absolute inset-0 origin-bottom scale-y-0 bg-gold transition-transform duration-700 ease-expo group-hover:scale-y-100" />
              <div className="relative transition-colors duration-500 group-hover:text-ink">
                <div className="overflow-hidden">
                  <div className="mern-letter font-display text-[clamp(5rem,14vw,19rem)] leading-[0.85] font-extrabold tracking-[-0.06em]">
                    {m.letter}
                  </div>
                </div>
                <div className="mt-6 font-display text-xl font-semibold tracking-tight lg:text-2xl">{m.name}</div>
                <p className="mt-2 max-w-[28ch] text-sm leading-relaxed text-mute transition-colors duration-500 group-hover:text-ink/70">
                  {m.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-[clamp(4rem,8vw,9rem)] grid gap-[clamp(3rem,6vw,8rem)] lg:grid-cols-12">
          {/* Core stack */}
          <div className="lg:col-span-6">
            <div className="font-mono text-[11px] tracking-[0.25em] text-mute uppercase">Tech stack I know</div>
            <ul className="mt-6 border-t border-line">
              {coreStack.map((s, i) => (
                <motion.li
                  key={s}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.9, delay: i * 0.07, ease }}
                  className="group flex items-baseline justify-between border-b border-line py-[clamp(0.9rem,1.6vw,1.75rem)]"
                >
                  <span className="font-display text-[clamp(2rem,4.2vw,5.5rem)] leading-none font-bold tracking-[-0.045em] transition-all duration-500 ease-expo group-hover:translate-x-4 group-hover:text-gold">
                    {s}
                  </span>
                  <span className="font-mono text-xs text-mute">0{i + 1}</span>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10">
              <div className="font-mono text-[11px] tracking-[0.25em] text-mute uppercase">Also in the toolbox</div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {toolbox.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-xs text-bone/80">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* AI */}
          <div className="lg:col-span-6">
            <div className="claude-card relative h-full overflow-hidden rounded-[clamp(1.25rem,2vw,2rem)] border border-line bg-[linear-gradient(160deg,#1d1814_0%,#121112_55%)] p-[clamp(1.5rem,3vw,3.5rem)]">
              <ClaudeMark className="claude-mark pointer-events-none absolute -top-[18%] -right-[18%] size-[70%] text-[#d97757]/15" />
              <div className="relative">
                <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-mute uppercase">
                  <ClaudeMark className="size-4 text-[#d97757]" />
                  AI · Claude
                </div>
                <h3 className="mt-8 font-display text-[clamp(2.5rem,5vw,6.5rem)] leading-[0.9] font-extrabold tracking-[-0.05em]">
                  AI, used
                  <br />
                  <span className="font-serif font-normal tracking-[-0.01em] text-[#e39a7c] italic">properly.</span>
                </h3>
                <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-bone/70">
                  Claude is part of how I work every day. It makes me faster; it never replaces knowing what good
                  code looks like.
                </p>
                <ul className="mt-10 space-y-px overflow-hidden rounded-xl border border-line bg-line">
                  {claudeSkills.map((c, i) => (
                    <li key={c.title} className="flex gap-5 bg-[#141213] p-5 lg:p-6">
                      <span className="font-mono text-xs text-[#e39a7c]">0{i + 1}</span>
                      <div>
                        <div className="font-display text-lg font-semibold tracking-tight">{c.title}</div>
                        <p className="mt-1 text-sm leading-relaxed text-mute">{c.body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
