"use client";

import { useState, useEffect, useRef, useId } from "react";
import { usePathname } from "next/navigation";
import { LuPhoneCall, LuMenu, LuX } from "react-icons/lu";

import DesktopHeaderNav from "./DesktopHeaderNav";
import MobileHeaderNav from "./MobileHeaderNav";

export default function HeaderNav() {
  const pathname = usePathname();
  const menuId = useId();

  const [isOpen, setIsOpen] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close mobile navigation when the route changes.
  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setIsOpen(false);
  }

  // Close mobile navigation at the desktop breakpoint.
  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 64rem)");

    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    breakpoint.addEventListener("change", handleBreakpointChange);

    return () => {
      breakpoint.removeEventListener("change", handleBreakpointChange);
    };
  }, []);

  const closeMenu = () => {
    menuButtonRef.current?.focus();
    setIsOpen(false);
  };

  return (
    <>
      <DesktopHeaderNav pathname={pathname} />

      {/* Telephone CTA and mobile menu toggle */}
      <div
        className="flex items-center gap-2 sm:gap-4"
        onKeyDown={(event) => {
          if (event.key === "Escape" && isOpen) {
            event.preventDefault();
            closeMenu();
          }
        }}
      >
        <a
          href="tel:+447537149523"
          aria-label="Call 07537 149523"
          className="
            inline-flex min-h-11 shrink-0 items-center
            justify-center gap-2 rounded-sm
            bg-fr-accent-one px-3 py-2
            text-sm font-bold text-fr-white
            hover:bg-fr-accent-one-dark
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-fr-primary
            motion-safe:transition-colors
            sm:min-h-12 sm:px-4 sm:text-base
          "
        >
          <LuPhoneCall size={18} aria-hidden="true" />

          <span className="sm:hidden">Call</span>

          <span className="hidden sm:inline">07537 149523</span>
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsOpen((previous) => !previous)}
          className="
            flex min-h-11 min-w-11 cursor-pointer
            flex-col items-center justify-center
            gap-0.5 rounded-sm text-fr-primary
            hover:bg-fr-primary/10
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-fr-primary
            motion-safe:transition-colors
            lg:hidden
          "
        >
          {isOpen ? (
            <LuX size={24} aria-hidden="true" />
          ) : (
            <LuMenu size={24} aria-hidden="true" />
          )}

          <span className="text-xs font-semibold">
            {isOpen ? "Close" : "Menu"}
          </span>
        </button>
      </div>

      <MobileHeaderNav
        id={menuId}
        pathname={pathname}
        isOpen={isOpen}
        onClose={closeMenu}
        onDismiss={() => setIsOpen(false)}
      />
    </>
  );
}
