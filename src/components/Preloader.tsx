"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { markLoaded } from "@/lib/loaded";
import { site } from "@/lib/data";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      // The overlay is hidden by CSS for reduced motion; just release the intro.
      markLoaded();
      return;
    }
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";

    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.style.overflow = "";
        window.__lenis?.start();
        setGone(true);
      },
    });
    tl.to(counter, {
      v: 100,
      duration: 1.8,
      ease: "power3.inOut",
      onUpdate: () => setCount(Math.round(counter.v)),
    })
      .to(".pl-line", { scaleX: 1, duration: 1.8, ease: "power3.inOut" }, 0)
      .to(".pl-word", { yPercent: -110, duration: 0.7, ease: "power4.in", stagger: 0.04 }, "+=0.1")
      .add(() => markLoaded(), "-=0.2")
      .to(root.current, { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "-=0.3");

    return () => {
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col motion-reduce:hidden justify-between bg-ink-2 p-[clamp(1.25rem,4vw,6rem)]"
      aria-hidden
    >
      <div className="flex justify-between overflow-hidden font-mono text-xs uppercase tracking-[0.3em] text-mute">
        <span className="pl-word inline-block">{site.name}</span>
        <span className="pl-word inline-block">Selected work · 2026</span>
      </div>
      <div>
        <div className="overflow-hidden">
          <div className="pl-word font-display text-[clamp(5rem,22vw,24rem)] leading-[0.8] font-extrabold tracking-[-0.06em] tabular-nums">
            {String(count).padStart(3, "0")}
            <span className="font-serif text-gold italic font-normal tracking-normal">%</span>
          </div>
        </div>
        <div className="mt-6 h-px w-full bg-line">
          <div className="pl-line h-px w-full origin-left scale-x-0 bg-gold" />
        </div>
      </div>
    </div>
  );
}
