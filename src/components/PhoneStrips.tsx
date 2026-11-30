"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Project } from "@/data/projects";

/**
 * Mobile work shown as frameless screens in columns that drift slowly
 * upwards, each at its own pace (option C, chosen by Consuelo on
 * 2026-11-30 over the tilted phone fan). The loop is a plain CSS animation
 * on a doubled list, so it never jumps. It pauses while off screen and
 * stays still with "reduce motion". Nothing here reacts to scrolling.
 */

/** The project's screens: its cover screens first, then those from its phone sections. */
export function phoneScreens(p: Project, max = 6) {
  const extra = p.blocks.flatMap((b) => (b.type === "phones" ? b.images.map((i) => i.src) : []));
  return [...new Set([...(p.screens ?? []), ...extra])].slice(0, max);
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PhoneStrips({
  screens,
  columns = 3,
  maxColumn = 190,
  sizes = "(max-width: 640px) 30vw, 140px",
  animateIn = false,
  hideLastOnPhone = false,
}: {
  screens: string[];
  columns?: number;
  /** widest a column may get, in px: the screenshots are 900 px wide, so this keeps them sharp */
  maxColumn?: number;
  sizes?: string;
  animateIn?: boolean;
  /** on narrow screens show one column fewer, so each stays large enough to read */
  hideLastOnPhone?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const still = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cols = Array.from({ length: columns }, (_, c) => {
    const list = screens.map((_, k) => screens[(k + c * 2) % screens.length]);
    return [...list, ...list]; // duplicated so the loop is seamless
  });

  return (
    <div
      ref={ref}
      className="absolute inset-0 flex justify-center gap-[3%] overflow-hidden px-[6%] [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]"
      aria-hidden="true"
    >
      {cols.map((list, c) => (
        <motion.div
          key={c}
          className={`relative w-[26%] shrink-0 ${hideLastOnPhone && c === columns - 1 ? "max-sm:hidden" : ""}`}
          style={{ maxWidth: maxColumn, marginTop: c % 2 ? "-18%" : "0" }}
          initial={animateIn ? { y: 60, opacity: 0 } : false}
          animate={animateIn ? { y: 0, opacity: 1 } : undefined}
          transition={{ duration: 1.1, ease: EASE, delay: 0.3 + c * 0.12 }}
        >
          <div
            className="flex flex-col gap-3"
            style={{
              // lento a propósito: cada columna tarda entre 55 s y ~1,5 min en dar la vuelta
              animation: still ? "none" : `phone-strips-up ${55 + c * 14}s linear infinite`,
              animationPlayState: visible ? "running" : "paused",
            }}
          >
            {list.map((src, k) => (
              <div
                key={k}
                className="relative aspect-[390/844] overflow-hidden rounded-[14px] shadow-[0_18px_40px_-24px_rgb(43_34_48/0.5)] ring-1 ring-black/5"
              >
                <Image src={src} alt="" fill sizes={sizes} quality={90} className="object-cover object-top" />
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
