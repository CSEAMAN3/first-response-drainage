"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion, motion } from "framer-motion";
import { headerNav } from "../lib/navigations";

export default function HeaderNav() {
  const [toggleNav, setToggleNav] = useState(false);
  const [navWidth, setNavWidth] = useState("80vw");

  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  const filteredNav = headerNav.filter((link) => link.title !== "Home");

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktopBreakpoint = window.matchMedia("(min-width: 48rem)");

    const updateNavWidth = () => {
      if (desktopBreakpoint.matches) {
        setToggleNav(false);
      }

      if (window.innerWidth < 550) {
        setNavWidth("80vw");
      } else if (window.innerWidth < 650) {
        setNavWidth("60vw");
      } else {
        setNavWidth("50vw");
      }
    };

    updateNavWidth();

    window.addEventListener("resize", updateNavWidth);
    desktopBreakpoint.addEventListener("change", updateNavWidth);

    return () => {
      window.removeEventListener("resize", updateNavWidth);
      desktopBreakpoint.removeEventListener("change", updateNavWidth);
    };
  }, []);

  useEffect(() => {
    if (!toggleNav) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        menuButtonRef.current?.focus();
        setToggleNav(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [toggleNav]);

  return (
    <div>
      {/* nav bars */}
      <motion.button
        ref={menuButtonRef}
        className={`w-8 h-8 ${
          toggleNav ? "fixed" : "absolute"
        } top-7.5 right-6 cursor-pointer md:hidden group z-60 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 ${
          toggleNav
            ? "focus-visible:outline-white"
            : "focus-visible:outline-fr-primary"
        }`}
        onClick={() => setToggleNav((previous) => !previous)}
        initial={false}
        type="button"
        aria-label={
          toggleNav ? "Close navigation menu" : "Open navigation menu"
        }
        aria-expanded={toggleNav}
        aria-controls="mobile-navigation"
        animate={toggleNav ? "open" : "close"}
      >
        {/* top bar */}
        <motion.div
          className={`w-full h-1.5 rounded-xs ${
            toggleNav ? "bg-fr-white" : "bg-fr-primary"
          } group-hover:bg-fr-accent-two group-hover:shadow-xl transition-colors duration-150 absolute motion-reduce:transition-none`}
          style={{
            top: "0%",
            y: "0%",
            rotate: "0deg",
          }}
          variants={{
            open: {
              top: ["0%", "50%", "50%"],
              y: ["0%", "-50%", "-50%"],
              rotate: ["0deg", "0deg", "45deg"],
            },
            close: {
              top: ["50%", "50%", "0%"],
              y: ["-50%", "-50%", "0%"],
              rotate: ["45deg", "0deg", "0deg"],
            },
          }}
          transition={shouldReduceMotion ? { duration: 0 } : undefined}
        />
        {/* middle bar */}
        <motion.div
          className={`w-full h-1.5 rounded-xs ${
            toggleNav ? "bg-fr-white" : "bg-fr-primary"
          } group-hover:bg-fr-accent-two group-hover:shadow-xl transition-colors duration-150 absolute motion-reduce:transition-none`}
          style={{
            top: "50%",
            y: "-50%",
            rotate: "0deg",
          }}
          variants={{
            open: {
              rotate: ["0deg", "0deg", "45deg"],
            },
            close: {
              rotate: ["45deg", "0deg", "0deg"],
            },
          }}
          transition={shouldReduceMotion ? { duration: 0 } : undefined}
        />
        {/* bottom bar */}
        <motion.div
          className={`w-full h-1.5 rounded-xs ${
            toggleNav ? "bg-fr-white" : "bg-fr-primary"
          } group-hover:bg-fr-accent-two group-hover:shadow-xl transition-colors duration-150 absolute motion-reduce:transition-none`}
          style={{
            top: "100%",
            y: "-100%",
            rotate: "0deg",
          }}
          variants={{
            open: {
              top: ["100%", "50%", "50%"],
              y: ["-100%", "-50%", "-50%"],
              rotate: ["0deg", "0deg", "-45deg"],
            },
            close: {
              top: ["50%", "50%", "100%"],
              y: ["-50%", "-50%", "-100%"],
              rotate: ["-45deg", "0deg", "0deg"],
            },
          }}
          transition={shouldReduceMotion ? { duration: 0 } : undefined}
        />
      </motion.button>
      {/* mobile nav */}
      <motion.div
        className="md:hidden"
        animate={toggleNav ? "open" : "close"}
        initial="close"
        inert={!toggleNav}
        aria-hidden={!toggleNav}
      >
        <motion.div
          className="bg-fr-primary h-dvh fixed top-0 right-0 overflow-x-hidden overflow-y-auto overscroll-contain z-50 flex flex-col"
          style={{ width: "0vw" }}
          variants={{
            open: {
              width: navWidth,
              transition: {
                duration: shouldReduceMotion ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
                when: "beforeChildren", // wait for panel to finish, then reveal items
              },
            },
            close: {
              width: "0vw",
              transition: {
                duration: shouldReduceMotion ? 0 : 0.3,
                ease: [0.4, 0, 0.2, 1],
                when: "afterChildren", // close after links animate out
              },
            },
          }}
        >
          {/* Nav Links */}
          <nav
            id="mobile-navigation"
            aria-label="Primary"
            className="mt-32 shrink-0"
          >
            {/* UL controls the stagger timing for children */}
            <motion.ul
              className="px-8 grid gap-6"
              variants={{
                open: {
                  transition: {
                    delayChildren: 0, //slight pause after panel opens
                    staggerChildren: shouldReduceMotion ? 0 : 0.12, // each link one after the other
                  },
                },
                close: {
                  transition: {
                    staggerChildren: shouldReduceMotion ? 0 : 0.01,
                    staggerDirection: -1,
                  },
                },
              }}
            >
              {headerNav.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <motion.li
                    key={link.href}
                    variants={{
                      open: {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: {
                          duration: shouldReduceMotion ? 0 : 0.32,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                      close: {
                        opacity: 0,
                        y: 10,
                        filter: "blur(6px)",
                        transition: {
                          duration: shouldReduceMotion ? 0 : 0.2,
                          ease: [0.4, 0, 0.2, 1],
                        },
                      },
                    }}
                  >
                    <Link
                      href={link.href}
                      // onClick={() => setToggleNav(!toggleNav)}
                      onClick={() => setToggleNav(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`inline-block rounded-sm font-bold text-xl tracking-tight ${
                        isActive ? "text-fr-accent-two" : "text-fr-white"
                      } hover:text-fr-accent-two transition-colors duration-150
focus-visible:outline-2
focus-visible:outline-offset-4
focus-visible:outline-white motion-reduce:transition-none`}
                    >
                      {link.title}
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>
          </nav>
          <motion.p
            className="text-fr-white mobile-nav-message font-bold text-xl mt-auto px-8 pt-12 pb-16 shrink-0"
            variants={{
              open: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: {
                  duration: shouldReduceMotion ? 0 : 0.32,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
              close: {
                opacity: 0,
                y: 10,
                filter: "blur(6px)",
                transition: {
                  duration: shouldReduceMotion ? 0 : 0.2,
                  ease: [0.4, 0, 0.2, 1],
                },
              },
            }}
          >
            Need Drainage Help Today?{" "}
            <span className="block text-fr-accent-two">
              We&#39;re Ready to Respond
            </span>
          </motion.p>
        </motion.div>
      </motion.div>
      {/* desktop nav */}
      <nav
        aria-label="Primary"
        className="hidden md:block w-fit absolute top-11.5 right-8 lg:left-[50%] lg:-translate-x-1/2"
      >
        <ul className="flex gap-8">
          {filteredNav.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li
                key={link.href}
                className={`font-bold hover:text-fr-accent-one cursor-pointer tracking-tight ${
                  isActive ? "text-fr-accent-one" : "text-fr-primary"
                } transition-colors duration-150 motion-reduce:transition-none`}
              >
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className="inline-block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
                >
                  {link.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <Link
        href="/contact"
        className="hidden lg:block absolute top-5 right-8 bg-fr-accent-one hover:bg-fr-accent-one-dark text-fr-white font-bold rounded-sm px-8 py-4 transition-all duration-300 focus-visible:outline-2
focus-visible:outline-offset-4
focus-visible:outline-fr-primary motion-reduce:transition-none"
      >
        Request Callout
      </Link>
    </div>
  );
}
