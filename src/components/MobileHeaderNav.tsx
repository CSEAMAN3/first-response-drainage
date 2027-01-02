"use client";

import Link from "next/link";
import { useState, useId, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LuChevronDown, LuArrowRight } from "react-icons/lu";

import { headerNav, headerDropdowns } from "../lib/navigations";

type NavItem = (typeof headerNav)[number];

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

function mobileLinkClasses(active: boolean, nested = false, bold = false) {
  return `
    flex w-full items-center gap-2 rounded-sm
    border-l-2 px-3 py-2 text-fr-primary
    focus-visible:outline-2
    focus-visible:-outline-offset-2
    focus-visible:outline-fr-primary
    motion-safe:transition-colors
    ${nested ? "min-h-11 text-sm" : "min-h-12 text-base"}
    ${
      active
        ? "border-l-fr-accent-one bg-fr-primary/15 font-bold hover:bg-fr-primary/20"
        : `border-l-transparent hover:bg-fr-primary/10 ${
            bold ? "font-bold" : "font-medium"
          }`
    }
  `;
}

interface MobileDropdownProps {
  link: NavItem;
  pathname: string;
  isExpanded: boolean;
  onToggle: () => void;
  onCollapse: () => void;
  onNavigate: () => void;
}

/* Individual expandable navigation section */
function MobileNavDropdown({
  link,
  pathname,
  isExpanded,
  onToggle,
  onCollapse,
  onNavigate,
}: MobileDropdownProps) {
  const dropdownId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const dropdown = headerDropdowns[link.href];

  if (!dropdown) return null;

  return (
    <li
      onKeyDown={(event) => {
        if (event.key === "Escape" && isExpanded) {
          event.preventDefault();
          event.stopPropagation();

          buttonRef.current?.focus();
          onCollapse();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isExpanded}
        aria-controls={dropdownId}
        onClick={onToggle}
        className={`
          ${mobileLinkClasses(isActive(pathname, link.href))}
          justify-between cursor-pointer text-left font-semibold
        `}
      >
        <span>{link.title}</span>

        <LuChevronDown
          size={20}
          aria-hidden="true"
          className={`
            shrink-0 motion-safe:transition-transform
            ${isExpanded ? "rotate-180" : ""}
          `}
        />
      </button>

      <motion.div
        id={dropdownId}
        initial={false}
        animate={{
          height: isExpanded ? "auto" : 0,
          opacity: isExpanded ? 1 : 0,
        }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.22, ease: "easeOut" }
        }
        inert={!isExpanded}
        aria-hidden={!isExpanded}
        className="overflow-hidden"
      >
        <ul
          className="
            ml-4 space-y-1 border-l
            border-fr-mid-grey py-2 pl-3 pr-1
          "
        >
          {dropdown.items.map((item) => {
            const isCurrent = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isCurrent ? "page" : undefined}
                  className={mobileLinkClasses(isCurrent, true)}
                >
                  {item.title}
                </Link>
              </li>
            );
          })}

          <li className="mt-2 border-t border-fr-mid-grey pt-2">
            <Link
              href={link.href}
              onClick={onNavigate}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`
                ${mobileLinkClasses(pathname === link.href, true, true)}
                justify-between
              `}
            >
              {dropdown.overviewTitle}

              <LuArrowRight size={16} aria-hidden="true" className="shrink-0" />
            </Link>
          </li>
        </ul>
      </motion.div>
    </li>
  );
}

interface MobileNavLinksProps {
  pathname: string;
  onNavigate: () => void;
}

/* Mobile navigation list */
function MobileNavLinks({ pathname, onNavigate }: MobileNavLinksProps) {
  const [expandedDropdown, setExpandedDropdown] = useState<string | null>(null);

  return (
    <ul className="divide-y divide-fr-mid-grey">
      {headerNav.map((link) =>
        headerDropdowns[link.href] ? (
          <MobileNavDropdown
            key={link.href}
            link={link}
            pathname={pathname}
            isExpanded={expandedDropdown === link.href}
            onToggle={() =>
              setExpandedDropdown((current) =>
                current === link.href ? null : link.href,
              )
            }
            onCollapse={() => setExpandedDropdown(null)}
            onNavigate={onNavigate}
          />
        ) : (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              aria-current={pathname === link.href ? "page" : undefined}
              className={mobileLinkClasses(isActive(pathname, link.href))}
            >
              {link.title}
            </Link>
          </li>
        ),
      )}
    </ul>
  );
}

interface MobileHeaderNavProps {
  id: string;
  pathname: string;
  isOpen: boolean;
  onClose: () => void;
  onDismiss: () => void;
}

/* Main mobile navigation component */
export default function MobileHeaderNav({
  id,
  pathname,
  isOpen,
  onClose,
  onDismiss,
}: MobileHeaderNavProps) {
  return (
    <nav
      id={id}
      data-mobile-nav-open={isOpen ? "true" : undefined}
      aria-label="Primary navigation"
      hidden={!isOpen}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.preventDefault();
          onClose();
        }
      }}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.closest("header")?.contains(event.relatedTarget)
        ) {
          onDismiss();
        }
      }}
      className="
        col-span-full mt-3 max-h-[60dvh]
        overflow-y-auto overscroll-contain
        border-t border-fr-mid-grey pt-2
        lg:hidden
      "
    >
      {isOpen && (
        <MobileNavLinks
          key={pathname}
          pathname={pathname}
          onNavigate={onClose}
        />
      )}
    </nav>
  );
}
