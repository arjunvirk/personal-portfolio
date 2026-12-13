"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionLabel from "./SectionLabel";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const statement =
  "I build web apps that carry real money and real classrooms. Clean code, careful security and interfaces that feel effortless, from the first database schema to the last hover state.";
const accent = new Set(["real", "money", "classrooms.", "effortless,"]);

const facts = [
  { value: 2, suffix: "", label: "Production products live" },
  { value: 4, suffix: "", label: "Letters I live by: M·E·R·N" },
  { value: 6, suffix: "", label: "Security layers shipped in Vault" },
  { value: 100, suffix: "%", label: "Responsive, phone to ultrawide" },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".about-word",
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: ".about-text", start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
        gsap.utils.toArray<HTMLElement>(".about-count").forEach((el) => {
          const target = Number(el.dataset.value);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 2,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
            onUpdate: () => (el.textContent = String(Math.round(obj.v))),
          });
        });
        gsap.from(".about-fact", {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: ".about-facts", start: "top 85%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="about" ref={root} className="shell py-[clamp(6rem,14vw,16rem)]">
      <SectionLabel index="01">About</SectionLabel>

      <p className="about-text mt-10 max-w-[28ch] font-display text-[clamp(2rem,5.2vw,7.5rem)] leading-[1.02] font-semibold tracking-[-0.035em] 3xl:max-w-[32ch]">
        {statement.split(" ").map((w, i) => (
          <span
            key={i}
            className={`about-word inline-block pr-[0.25em] ${accent.has(w) ? "font-serif font-normal tracking-normal text-gold italic" : ""}`}
          >
            {w}
          </span>
        ))}
      </p>

      <div className="about-facts mt-[clamp(4rem,8vw,9rem)] grid grid-cols-2 border-t border-line lg:grid-cols-4">
        {facts.map((f, i) => (
          <div
            key={f.label}
            className={`about-fact border-line py-8 pr-6 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} lg:border-r lg:pl-8 lg:first:pl-0 lg:last:border-r-0 ${i % 2 === 1 ? "pl-6" : ""}`}
          >
            <div className="font-display text-[clamp(3rem,6vw,8rem)] leading-none font-extrabold tracking-[-0.05em]">
              <span className="about-count" data-value={f.value}>
                {f.value}
              </span>
              <span className="text-gold">{f.suffix}</span>
            </div>
            <div className="mt-3 max-w-[20ch] text-sm text-mute">{f.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
