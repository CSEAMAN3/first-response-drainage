"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  LuBuilding2,
  LuClock,
  LuBadgeCheck,
  LuDrill,
  LuPause,
  LuPlay,
} from "react-icons/lu";
import type { IconType } from "react-icons";

type IconKey = "badge" | "drill" | "clock" | "building";

const ICONS: Record<IconKey, IconType> = {
  badge: LuBadgeCheck,
  drill: LuDrill,
  clock: LuClock,
  building: LuBuilding2,
};

interface ScrollItem {
  label: string;
  iconKey?: IconKey;
}

interface ScrollbarProps {
  items: readonly ScrollItem[];
  intervalMs?: number;
  className?: string;
}

export default function Scrollbar({
  items,
  intervalMs = 2600,
  className = "",
}: ScrollbarProps) {
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const canAnimate =
    isMobile && items.length > 1 && !shouldReduceMotion && !isPaused;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(width < 48rem)");

    const handleChange = () => {
      setIsMobile(mediaQuery.matches);
    };

    handleChange();

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  useEffect(() => {
    if (!canAnimate) return;

    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [canAnimate, intervalMs, items.length]);

  const current = items[index];
  const CurrentIcon = current?.iconKey ? ICONS[current.iconKey] : null;

  return (
    <div className={className}>
      <div className="md:hidden motion-reduce:hidden overflow-hidden px-8">
        <div className="relative h-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              aria-hidden="true"
              key={current?.label}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute inset-0 flex items-center justify-center gap-2 px-10"
            >
              {CurrentIcon && (
                <CurrentIcon
                  aria-hidden="true"
                  className="w-4 h-4 shrink-0 text-fr-white"
                />
              )}
              <span className="text-sm tracking-tight font-bold text-fr-white/90">
                {current?.label}
              </span>
            </motion.div>
          </AnimatePresence>

          {items.length > 1 && (
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused
                  ? "Resume benefits rotation"
                  : "Pause benefits rotation"
              }
              className="absolute right-2 top-1/2 z-10 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-fr-white transition-colors hover:text-fr-accent-two focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-fr-white"
            >
              {isPaused ? (
                <LuPlay aria-hidden="true" className="size-4" />
              ) : (
                <LuPause aria-hidden="true" className="size-4" />
              )}
            </button>
          )}
        </div>
      </div>

      <ul
        role="list"
        className="sr-only motion-reduce:not-sr-only motion-reduce:grid motion-reduce:mx-auto motion-reduce:w-fit grid-cols-2 gap-x-4 gap-y-3 md:not-sr-only md:flex md:items-center md:justify-center md:gap-12 lg:gap-16 xl:gap-24"
      >
        {items.map(({ label, iconKey }) => {
          const Icon = iconKey ? ICONS[iconKey] : null;

          return (
            <li
              key={label}
              className="flex items-center justify-start gap-2 md:justify-center md:whitespace-nowrap"
            >
              {Icon && (
                <Icon
                  aria-hidden="true"
                  className="w-4 h-4 shrink-0 text-fr-white"
                />
              )}
              <span className="text-sm tracking-tight font-bold text-white">
                {label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
