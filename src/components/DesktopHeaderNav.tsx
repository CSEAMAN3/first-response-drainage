"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useId } from "react";
import { motion, LayoutGroup, useReducedMotion } from "framer-motion";
import { LuChevronDown, LuArrowRight } from "react-icons/lu";

import { headerNav, headerDropdowns } from "../lib/navigations";

type NavItem = (typeof headerNav)[number];

const navLinkClasses = `
  relative inline-flex min-h-11 items-center
  gap-1.5 rounded-sm text-base font-semibold
  tracking-tight text-fr-primary
  hover:text-fr-accent-one
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-fr-primary
  motion-safe:transition-colors
`;

function dropdownLinkClasses(isCurrent: boolean, isOverview = false) {
  return `
    flex min-h-11 items-center
    rounded-sm border-l-2 px-3 py-2
    text-sm text-fr-primary
    focus-visible:outline-2
    focus-visible:-outline-offset-2
    focus-visible:outline-fr-primary
    motion-safe:transition-colors
    ${
      isCurrent
        ? "border-l-fr-accent-one bg-fr-primary/15 font-bold hover:bg-fr-primary/20"
        : `border-l-transparent hover:bg-fr-primary/10 ${
            isOverview ? "font-bold" : "font-medium"
          }`
    }
  `;
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/* Animated active navigation indicator */
function ActiveNavIndicator() {
  const shouldReduceMotion = useReducedMotion();

  const className = `
    pointer-events-none absolute inset-x-0 bottom-0
    mx-auto h-0.5 w-6 rounded-full bg-fr-accent-one
  `;

  if (shouldReduceMotion) {
    return <span aria-hidden="true" className={className} />;
  }

  return (
    <motion.span
      aria-hidden="true"
      layoutId="desktop-nav-indicator"
      initial={false}
      className={className}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 38,
      }}
    />
  );
}

interface DropdownProps {
  link: NavItem;
  pathname: string;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

/* Individual navigation dropdown */
function NavDropdown({
  link,
  pathname,
  isOpen,
  onToggle,
  onClose,
}: DropdownProps) {
  const dropdownId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdown = headerDropdowns[link.href];

  if (!dropdown) return null;

  const closeAndRestoreFocus = () => {
    buttonRef.current?.focus();
    onClose();
  };

  return (
    <li
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          onClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.preventDefault();
          closeAndRestoreFocus();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={dropdownId}
        onClick={onToggle}
        className={`${navLinkClasses} cursor-pointer`}
      >
        {link.title}

        <LuChevronDown
          size={16}
          aria-hidden="true"
          className={`
            shrink-0 motion-safe:transition-transform
            ${isOpen ? "rotate-180" : ""}
          `}
        />

        {isActive(pathname, link.href) && <ActiveNavIndicator />}
      </button>

      {/* Dropdown navigation links */}
      <ul
        id={dropdownId}
        hidden={!isOpen}
        className="
          absolute left-0 top-full z-50 mt-2
          w-64 max-h-[calc(100dvh-7rem)]
          overflow-y-auto overscroll-contain
          rounded-md border border-fr-mid-grey
          bg-fr-white p-2 shadow-lg
        "
      >
        {dropdown.items.map((item) => {
          const isCurrent = pathname === item.href;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={closeAndRestoreFocus}
                aria-current={isCurrent ? "page" : undefined}
                className={dropdownLinkClasses(isCurrent)}
              >
                {item.title}
              </Link>
            </li>
          );
        })}

        {/* Overview page link */}
        <li className="mt-2 border-t border-fr-mid-grey pt-2">
          <Link
            href={link.href}
            onClick={closeAndRestoreFocus}
            aria-current={pathname === link.href ? "page" : undefined}
            className={`
              ${dropdownLinkClasses(pathname === link.href, true)}
              justify-between gap-2
            `}
          >
            {dropdown.overviewTitle}

            <LuArrowRight size={16} aria-hidden="true" className="shrink-0" />
          </Link>
        </li>
      </ul>
    </li>
  );
}

/* Main desktop navigation */
export default function DesktopHeaderNav({ pathname }: { pathname: string }) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [previousPathname, setPreviousPathname] = useState(pathname);

  const navRef = useRef<HTMLElement>(null);

  // Close dropdowns when the route changes.
  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setOpenDropdown(null);
  }

  useEffect(() => {
    if (!openDropdown) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navRef.current?.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    };

    const breakpoint = window.matchMedia("(min-width: 64rem)");

    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (!event.matches) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    breakpoint.addEventListener("change", handleBreakpointChange);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      breakpoint.removeEventListener("change", handleBreakpointChange);
    };
  }, [openDropdown]);

  return (
    <LayoutGroup id="desktop-navigation">
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className="hidden justify-self-center lg:block"
      >
        <ul className="flex items-center gap-5 xl:gap-6">
          {headerNav
            .filter((link) => link.href !== "/")
            .map((link) =>
              headerDropdowns[link.href] ? (
                <NavDropdown
                  key={link.href}
                  link={link}
                  pathname={pathname}
                  isOpen={openDropdown === link.href}
                  onToggle={() =>
                    setOpenDropdown((current) =>
                      current === link.href ? null : link.href,
                    )
                  }
                  onClose={() =>
                    setOpenDropdown((current) =>
                      current === link.href ? null : current,
                    )
                  }
                />
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={navLinkClasses}
                  >
                    {link.title}

                    {isActive(pathname, link.href) && <ActiveNavIndicator />}
                  </Link>
                </li>
              ),
            )}
        </ul>
      </nav>
    </LayoutGroup>
  );
}
