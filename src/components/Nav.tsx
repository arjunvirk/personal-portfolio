"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { site } from "@/lib/data";
import { scrollToId } from "./SmoothScroll";
import { useLoaded } from "@/lib/loaded";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: site.timeZone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time || "--:--:--"}</span>;
}

export default function Nav() {
  const loaded = useLoaded();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 400 && !open);
    setScrolled(v > 40);
  });

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 450 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={loaded ? { y: hidden ? -120 : 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`transition-[background,backdrop-filter,border-color] duration-500 ${
            scrolled ? "border-b border-line bg-ink/70 backdrop-blur-xl" : "border-b border-transparent"
          }`}
        >
          <nav className="shell flex h-[4.5rem] items-center justify-between gap-6">
            <button onClick={() => go("top")} className="group flex items-center gap-3" aria-label="Back to top">
              <span className="grid size-10 place-items-center rounded-full border border-line font-display text-sm font-bold tracking-tight transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                AV
              </span>
              <span className="hidden flex-col text-left leading-tight sm:flex">
                <span className="font-display text-sm font-semibold">{site.name}</span>
                <span className="text-xs text-mute">{site.role}</span>
              </span>
            </button>

            <ul className="hidden items-center gap-1 md:flex">
              {links.map((l, i) => (
                <li key={l.id}>
                  <button
                    onClick={() => go(l.id)}
                    className="group relative overflow-hidden rounded-full px-4 py-2 text-sm text-bone/80 transition-colors hover:text-bone"
                  >
                    <span className="mr-1.5 font-mono text-[10px] text-gold">0{i + 1}</span>
                    <span className="relative inline-block overflow-hidden">
                      <span className="block transition-transform duration-500 ease-expo group-hover:-translate-y-full">
                        {l.label}
                      </span>
                      <span className="absolute inset-0 translate-y-full transition-transform duration-500 ease-expo group-hover:translate-y-0">
                        {l.label}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-5">
              <div className="hidden text-right font-mono text-xs leading-tight text-mute lg:block">
                <div className="text-bone">
                  <Clock />
                </div>
                <div>IST · {site.location}</div>
              </div>
              <button
                onClick={() => go("contact")}
                className="hidden items-center gap-2 rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-gold md:inline-flex"
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
                </span>
                Available for work
              </button>
              <button
                onClick={() => setOpen((o) => !o)}
                className="relative grid size-11 place-items-center rounded-full border border-line md:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
              >
                <span
                  className={`absolute h-px w-5 bg-bone transition-transform duration-500 ease-expo ${
                    open ? "rotate-45" : "-translate-y-1"
                  }`}
                />
                <span
                  className={`absolute h-px w-5 bg-bone transition-transform duration-500 ease-expo ${
                    open ? "-rotate-45" : "translate-y-1"
                  }`}
                />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink-2 pb-10 md:hidden"
          >
            <ul className="shell space-y-2">
              {links.map((l, i) => (
                <li key={l.id} className="overflow-hidden border-b border-line">
                  <motion.button
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => go(l.id)}
                    className="flex w-full items-baseline justify-between py-4 font-display text-5xl font-bold tracking-tight"
                  >
                    {l.label}
                    <span className="font-mono text-xs font-normal text-gold">0{i + 1}</span>
                  </motion.button>
                </li>
              ))}
            </ul>
            <div className="shell mt-8 flex justify-between font-mono text-xs text-mute">
              <span>
                IST <Clock />
              </span>
              <span>{site.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
