// "use client";

// import Link from "next/link";
// import { useEffect, useRef, useState } from "react";
// import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
// import { services } from "@/lib/services";
// import { LuArrowRight } from "react-icons/lu";

// import CloudinaryOptImage from "./CloudinaryOptImage";
// import { firstResponseImages as Images } from "@/lib/firstResponseImages";

// export default function ServicesCards() {
//   const scrollerRef = useRef<HTMLDivElement | null>(null);
//   const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const rafId = useRef<number | null>(null);

//   const count = services.length;

//   const updateActiveFromScroll = () => {
//     const root = scrollerRef.current;
//     if (!root) return;

//     const left = root.scrollLeft;

//     let bestIndex = 0;
//     let bestDistance = Number.POSITIVE_INFINITY;

//     cardRefs.current.forEach((node, i) => {
//       if (!node) return;
//       const dist = Math.abs(left - node.offsetLeft);
//       if (dist < bestDistance) {
//         bestDistance = dist;
//         bestIndex = i;
//       }
//     });

//     setActiveIndex((prev) => (prev === bestIndex ? prev : bestIndex));
//   };

//   const onScroll = () => {
//     if (rafId.current) cancelAnimationFrame(rafId.current);
//     rafId.current = requestAnimationFrame(updateActiveFromScroll);
//   };

//   const scrollToIndex = (index: number) => {
//     const el = cardRefs.current[index];
//     if (!el) return;

//     el.scrollIntoView({
//       behavior: "smooth",
//       inline: "start",
//       block: "nearest",
//     });
//   };

//   const goPrev = () => scrollToIndex(Math.max(0, activeIndex - 1));
//   const goNext = () => scrollToIndex(Math.min(count - 1, activeIndex + 1));

//   useEffect(() => {
//     // ✅ schedule initial sync, not synchronous setState in effect body
//     rafId.current = requestAnimationFrame(updateActiveFromScroll);

//     return () => {
//       if (rafId.current) cancelAnimationFrame(rafId.current);
//     };
//   }, []);

//   useEffect(() => {
//     const root = scrollerRef.current;
//     if (!root) return;

//     const setEndPadding = () => {
//       const first = cardRefs.current[0];
//       if (!first) return;

//       // padding so the last card can align to left edge
//       const padRight = Math.max(0, root.clientWidth - first.offsetWidth);
//       root.style.paddingRight = `${padRight}px`;
//     };

//     const id = requestAnimationFrame(setEndPadding);
//     window.addEventListener("resize", setEndPadding);

//     return () => {
//       cancelAnimationFrame(id);
//       window.removeEventListener("resize", setEndPadding);
//     };
//   }, []);

//   return (
//     <div className="relative">
//       {/* buttons */}
//       <div className="w-fit grid grid-cols-2 gap-2 mb-4 md:mb-8 ml-auto">
//         <button
//           type="button"
//           onClick={goPrev}
//           disabled={activeIndex === 0}
//           className="font-bold border border-fr-primary text-fr-primary px-4 py-2 rounded-sm hover:bg-fr-primary hover:text-fr-white transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
//           aria-label="Previous Service"
//         >
//           <IoIosArrowBack />
//         </button>

//         <button
//           type="button"
//           onClick={goNext}
//           disabled={activeIndex === count - 1}
//           className="font-bold border border-fr-primary text-fr-primary px-4 py-2 rounded-sm hover:bg-fr-primary hover:text-fr-white transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
//           aria-label="Next Service"
//         >
//           <IoIosArrowForward />
//         </button>
//       </div>

//       {/* scroller */}
//       <div
//         ref={scrollerRef}
//         onScroll={onScroll}
//         className="flex gap-8 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] scrollbar-none mb-8 md:mb-12"
//       >
//         {services.map((s, i) => (
//           <div
//             key={s.slug}
//             ref={(node) => {
//               cardRefs.current[i] = node;
//             }}
//             className="snap-start shrink-0 w-[70vw] sm:w-[50vw] md:w-[38vw] lg:w-[34vw] max-w-96 bg-fr-primary/5 rounded-sm overflow-hidden relative group"
//           >
//             <Link
//               href={`/drainage-services/${s.slug}`}
//               aria-labelledby={`service-card-${s.slug}`}
//             >
//               <div className="relative h-50 w-full overflow-hidden">
//                 <CloudinaryOptImage
//                   {...Images[s.carousel.photo]}
//                   alt={s.hero.photo.alt}
//                   fill
//                   quality={60}
//                   // sizes="(max-width: 639px) 70vw, (max-width: 767px) 50vw, (max-width: 1023px) 38vw, (max-width: 1129px) 34vw, 384px"
//                   sizes="(max-width: 639px) 288px, (max-width: 767px) 50vw, (max-width: 1023px) 38vw, (max-width: 1129px) 34vw, 384px"
//                   className="object-cover transition-transform duration-1000 group-hover:scale-110"
//                 />
//               </div>

//               <div className="px-4 pt-8 pb-32">
//                 <h3
//                   className="font-bold text-lg text-fr-primary mb-2 tracking-tight min-h-[2lh] leading-6"
//                   id={`service-card-${s.slug}`}
//                 >
//                   {s.service}
//                 </h3>
//                 <p className="mb-8">{s.carousel.paragraph}</p>

//                 <div className="absolute bottom-20">
//                   <p className="font-bold text-fr-accent-one-dark text-sm">
//                     {s.carousel.price}
//                   </p>
//                   <p className="text-xs">{s.carousel.terms}</p>
//                 </div>
//               </div>

//               <div className="absolute bottom-0 bg-fr-primary w-full p-4 group-hover:bg-fr-accent-one transition duration-300">
//                 <p className="text-center text-fr-white font-bold">
//                   Learn More
//                 </p>
//               </div>
//             </Link>
//           </div>
//         ))}
//       </div>

//       {/* dots */}
//       <div
//         className="mt-4 flex justify-center gap-2"
//         aria-label="Service carousel pagination"
//       >
//         {services.map((s, i) => (
//           <button
//             key={s.slug}
//             type="button"
//             onClick={() => scrollToIndex(i)}
//             aria-label={`Go to ${s.service} (${i + 1} of ${count})`}
//             aria-current={i === activeIndex ? "true" : undefined}
//             className={[
//               "h-3.5 w-3.5 rounded-full transition cursor-pointer border-2 border-fr-primary-dark",
//               i === activeIndex ? "bg-fr-primary-dark" : "bg-fr-transparent",
//             ].join(" ")}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// "use client";

// import Link from "next/link";
// import { useEffect, useRef, useState } from "react";
// import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
// import { LuArrowRight } from "react-icons/lu";
// import { services } from "@/lib/services";

// import CloudinaryOptImage from "./CloudinaryOptImage";
// import { firstResponseImages as Images } from "@/lib/firstResponseImages";

// export default function ServicesCards() {
//   const scrollerRef = useRef<HTMLDivElement | null>(null);
//   const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const rafId = useRef<number | null>(null);

//   const count = services.length;

//   const updateActiveFromScroll = () => {
//     const root = scrollerRef.current;
//     if (!root) return;

//     const left = root.scrollLeft;

//     let bestIndex = 0;
//     let bestDistance = Number.POSITIVE_INFINITY;

//     cardRefs.current.forEach((node, i) => {
//       if (!node) return;

//       const dist = Math.abs(left - node.offsetLeft);

//       if (dist < bestDistance) {
//         bestDistance = dist;
//         bestIndex = i;
//       }
//     });

//     setActiveIndex((prev) => (prev === bestIndex ? prev : bestIndex));
//   };

//   const onScroll = () => {
//     if (rafId.current) cancelAnimationFrame(rafId.current);

//     rafId.current = requestAnimationFrame(updateActiveFromScroll);
//   };

//   const scrollToIndex = (index: number) => {
//     const el = cardRefs.current[index];
//     if (!el) return;

//     el.scrollIntoView({
//       behavior: "smooth",
//       inline: "start",
//       block: "nearest",
//     });
//   };

//   const goPrev = () => scrollToIndex(Math.max(0, activeIndex - 1));

//   const goNext = () => scrollToIndex(Math.min(count - 1, activeIndex + 1));

//   useEffect(() => {
//     rafId.current = requestAnimationFrame(updateActiveFromScroll);

//     return () => {
//       if (rafId.current) cancelAnimationFrame(rafId.current);
//     };
//   }, []);

//   useEffect(() => {
//     const root = scrollerRef.current;
//     if (!root) return;

//     const setEndPadding = () => {
//       const first = cardRefs.current[0];
//       if (!first) return;

//       const padRight = Math.max(0, root.clientWidth - first.offsetWidth);

//       root.style.paddingRight = `${padRight}px`;
//     };

//     const id = requestAnimationFrame(setEndPadding);
//     window.addEventListener("resize", setEndPadding);

//     return () => {
//       cancelAnimationFrame(id);
//       window.removeEventListener("resize", setEndPadding);
//     };
//   }, []);

//   return (
//     <div className="relative">
//       {/* Navigation buttons */}
//       <div className="w-fit grid grid-cols-2 gap-2 mb-4 md:mb-8 ml-auto">
//         <button
//           type="button"
//           onClick={goPrev}
//           disabled={activeIndex === 0}
//           className="font-bold border border-fr-primary text-fr-primary px-4 py-2 rounded-sm hover:bg-fr-primary hover:text-fr-white transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
//           aria-label="Previous Service"
//         >
//           <IoIosArrowBack aria-hidden="true" />
//         </button>

//         <button
//           type="button"
//           onClick={goNext}
//           disabled={activeIndex === count - 1}
//           className="font-bold border border-fr-primary text-fr-primary px-4 py-2 rounded-sm hover:bg-fr-primary hover:text-fr-white transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
//           aria-label="Next Service"
//         >
//           <IoIosArrowForward aria-hidden="true" />
//         </button>
//       </div>

//       {/* Services scroller */}
//       <div
//         ref={scrollerRef}
//         onScroll={onScroll}
//         className="flex gap-8 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] scrollbar-none mb-8 md:mb-12"
//       >
//         {services.map((s, i) => (
//           <div
//             key={s.slug}
//             ref={(node) => {
//               cardRefs.current[i] = node;
//             }}
//             className="flex snap-start shrink-0 w-[70vw] sm:w-[50vw] md:w-[38vw] lg:w-[34vw] max-w-96 bg-fr-light-grey rounded-xl border border-fr-primary/10 overflow-hidden group"
//           >
//             <Link
//               href={`/drainage-services/${s.slug}`}
//               aria-labelledby={`service-card-${s.slug}`}
//               className="flex flex-col w-full rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-fr-primary"
//             >
//               {/* Service image */}
//               <div className="relative aspect-video w-full overflow-hidden">
//                 <CloudinaryOptImage
//                   {...Images[s.carousel.photo]}
//                   alt={s.hero.photo.alt}
//                   fill
//                   quality={60}
//                   sizes="(max-width: 639px) 70vw, (max-width: 767px) 50vw, (max-width: 1023px) 38vw, 384px"
//                   className="object-cover motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-105"
//                 />
//               </div>

//               {/* Service content */}
//               <div className="flex flex-col flex-1 p-5 lg:p-6">
//                 <h3
//                   id={`service-card-${s.slug}`}
//                   className="font-bold text-lg text-fr-primary mb-3 tracking-tight leading-tight"
//                 >
//                   {s.service}
//                 </h3>

//                 <p className="text-sm leading-relaxed text-fr-primary-dark mb-6">
//                   {s.carousel.paragraph}
//                 </p>

//                 {/* Pricing */}
//                 <div className="mt-auto mb-4">
//                   <p className="font-bold text-lg text-fr-accent-one-dark tracking-tight">
//                     {s.carousel.price}
//                   </p>

//                   <p className="text-xs text-fr-black/70 mt-1">
//                     {s.carousel.terms}
//                   </p>
//                 </div>

//                 {/* Service link */}
//                 <div className="flex items-center justify-between gap-4 border-t border-fr-primary/10 pt-4 text-fr-primary group-hover:text-fr-accent-one-dark motion-safe:transition-colors duration-300">
//                   <span className="font-semibold text-sm tracking-tight">
//                     Explore service
//                   </span>

//                   <LuArrowRight
//                     aria-hidden="true"
//                     className="size-5 shrink-0"
//                   />
//                 </div>
//               </div>
//             </Link>
//           </div>
//         ))}
//       </div>

//       {/* Pagination dots */}
//       <div
//         className="mt-4 flex justify-center gap-2"
//         aria-label="Service carousel pagination"
//       >
//         {services.map((s, i) => (
//           <button
//             key={s.slug}
//             type="button"
//             onClick={() => scrollToIndex(i)}
//             aria-label={`Go to ${s.service} (${i + 1} of ${count})`}
//             aria-current={i === activeIndex ? "true" : undefined}
//             className={[
//               "h-3.5 w-3.5 rounded-full transition cursor-pointer border-2 border-fr-primary-dark",
//               i === activeIndex ? "bg-fr-primary-dark" : "bg-transparent",
//             ].join(" ")}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { LuArrowRight, LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { services } from "@/lib/services";
import type { ReactNode } from "react";

import CloudinaryOptImage from "./CloudinaryOptImage";
import { firstResponseImages as Images } from "@/lib/firstResponseImages";

function getScrollPositions(
  root: HTMLDivElement,
  cards: (HTMLDivElement | null)[],
) {
  const maxScroll = Math.max(0, root.scrollWidth - root.clientWidth);
  const rootLeft = root.getBoundingClientRect().left + root.clientLeft;

  const positions: number[] = [];

  cards.forEach((card) => {
    if (!card) return;

    const cardLeft =
      card.getBoundingClientRect().left - rootLeft + root.scrollLeft;

    const position = Math.max(0, Math.min(cardLeft, maxScroll));

    const previous = positions[positions.length - 1];

    if (previous === undefined || position - previous > 1) {
      positions.push(position);
    }
  });

  return positions;
}
interface ServicesCardsProps {
  children?: ReactNode;
}

export default function ServicesCards({ children }: ServicesCardsProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rafId = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [positionCount, setPositionCount] = useState(services.length);

  const lastIndex = Math.max(0, positionCount - 1);

  const updateCarousel = useCallback(() => {
    const root = scrollerRef.current;
    if (!root) return;

    const positions = getScrollPositions(root, cardRefs.current);

    let bestIndex = 0;
    let bestDistance = Number.POSITIVE_INFINITY;

    positions.forEach((position, index) => {
      const distance = Math.abs(root.scrollLeft - position);

      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = index;
      }
    });

    setActiveIndex(bestIndex);
    setPositionCount(positions.length);
  }, []);

  const scheduleUpdate = useCallback(() => {
    if (rafId.current !== null) {
      cancelAnimationFrame(rafId.current);
    }

    rafId.current = requestAnimationFrame(() => {
      rafId.current = null;
      updateCarousel();
    });
  }, [updateCarousel]);

  const scrollToIndex = (index: number) => {
    const root = scrollerRef.current;
    if (!root) return;

    const positions = getScrollPositions(root, cardRefs.current);
    const position = positions[index];

    if (position === undefined) return;

    const shouldReduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    root.scrollTo({
      left: position,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  const goPrev = () => scrollToIndex(Math.max(0, activeIndex - 1));

  const goNext = () => scrollToIndex(Math.min(lastIndex, activeIndex + 1));

  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;

    const observer = new ResizeObserver(scheduleUpdate);

    observer.observe(root);

    scheduleUpdate();

    return () => {
      observer.disconnect();

      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
    };
  }, [scheduleUpdate]);

  return (
    <div className="relative">
      {/* Section introduction and navigation */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-8 mb-4 md:mb-6">
        {children && <div className="min-w-0">{children}</div>}

        <div className="flex shrink-0 gap-2 ml-auto">
          <button
            type="button"
            onClick={goPrev}
            disabled={activeIndex === 0}
            aria-label="Previous service"
            className="grid size-11 place-content-center rounded-full border border-fr-primary/30 bg-fr-white text-fr-primary cursor-pointer enabled:hover:bg-fr-primary enabled:hover:text-fr-white disabled:opacity-40 disabled:cursor-not-allowed motion-safe:transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
          >
            <LuChevronLeft aria-hidden="true" className="size-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            disabled={activeIndex >= lastIndex}
            aria-label="Next service"
            className="grid size-11 place-content-center rounded-full border border-fr-primary/30 bg-fr-white text-fr-primary cursor-pointer enabled:hover:bg-fr-primary enabled:hover:text-fr-white disabled:opacity-40 disabled:cursor-not-allowed motion-safe:transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
          >
            <LuChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      {/* Services scroller */}
      <div
        ref={scrollerRef}
        onScroll={scheduleUpdate}
        className="flex gap-4 md:gap-6 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scrollbar-none mb-3 md:mb-4 py-1"
      >
        {services.map((s, i) => (
          <div
            key={s.slug}
            ref={(node) => {
              cardRefs.current[i] = node;
            }}
            className="flex snap-start shrink-0 w-[85%] sm:w-[calc((100%-2rem)/2.2)] md:w-[calc((100%-3rem)/2.2)] lg:w-[calc((100%-4.5rem)/3.2)] bg-fr-light-grey rounded-xl border border-fr-primary/10 overflow-hidden group shadow-xs"
          >
            <Link
              href={`/drainage-services/${s.slug}`}
              aria-labelledby={`service-card-${s.slug}`}
              className="flex flex-col w-full rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-fr-primary"
            >
              {/* Service image */}
              <div className="relative aspect-video w-full overflow-hidden">
                <CloudinaryOptImage
                  {...Images[s.carousel.photo]}
                  alt={s.hero.photo.alt}
                  fill
                  quality={60}
                  sizes="(min-width: 1200px) 333px, (min-width: 1024px) calc(31.25vw - 42.5px), (min-width: 768px) calc(45.45vw - 50.91px), (min-width: 640px) calc(45.45vw - 43.64px), calc(85vw - 54.4px)"
                  className="object-cover motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
              </div>

              {/* Service content */}
              <div className="flex flex-col flex-1 mt-4 px-4">
                <h3
                  id={`service-card-${s.slug}`}
                  className="font-bold text-lg text-fr-primary mb-2 tracking-tight leading-tight"
                >
                  {s.cardHeading}
                </h3>

                <p className="text-sm leading-relaxed text-fr-primary-dark mb-6">
                  {s.carousel.paragraph}
                </p>

                {/* Pricing */}
                <div className="mt-auto mb-4">
                  <p className="font-bold text-sm text-fr-accent-one-dark tracking-tight">
                    {s.carousel.price}
                  </p>

                  <p className="text-xs text-fr-black/70 mt-1">
                    {s.carousel.terms}
                  </p>
                </div>

                {/* Service link */}
                <div className="flex items-center justify-between gap-4 border-t border-fr-primary/10 py-4 text-fr-primary group-hover:text-fr-accent-one-dark motion-safe:transition-colors duration-300">
                  <span className="font-semibold text-sm tracking-tight">
                    Explore service
                  </span>

                  <LuArrowRight
                    aria-hidden="true"
                    className="size-5 shrink-0"
                  />
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Pagination indicators */}
      <div
        role="group"
        className="flex justify-center gap-1"
        aria-label="Service carousel pagination"
      >
        {services.slice(0, positionCount).map((s, i) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => scrollToIndex(i)}
            aria-label={`Show ${s.service}, position ${i + 1} of ${positionCount}`}
            aria-current={i === activeIndex ? "true" : undefined}
            className="group grid size-7 place-content-center rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fr-primary"
          >
            <span
              aria-hidden="true"
              className={`h-2 rounded-full motion-safe:transition-all duration-300 ${
                i === activeIndex
                  ? "w-5 bg-fr-primary"
                  : "w-2 bg-fr-primary/70 group-hover:bg-fr-primary"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
