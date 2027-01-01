// import ServicesCards from "./ServicesCards";

// interface ServicesSliderProps {
//   headingOpening?: string;
//   heading: string;
//   paragraph: string;
// }

// export default function ServicesSlider({
//   headingOpening,
//   heading,
//   paragraph,
// }: ServicesSliderProps) {
//   return (
//     <section className="" aria-labelledby="drainage-services-heading">
//       <div className="px-8 py-8 md:py-16 max-w-300 mx-auto">
//         <h2
//           id="drainage-services-heading"
//           className="font-bold text-2xl md:text-3xl md:max-w-[30ch] text-fr-primary text-balance mb-2 tracking-tight"
//         >
//           {headingOpening && (
//             <span className="block text-xl">{headingOpening}</span>
//           )}
//           {heading}
//         </h2>
//         <p className="font-light text-pretty mb-4 max-w-[60ch]">{paragraph}</p>
//         <ServicesCards />
//       </div>
//     </section>
//   );
// }

// import ServicesCards from "./ServicesCards";

// interface ServicesSliderProps {
//   headingOpening?: string;
//   heading: string;
//   paragraph: string;
// }

// export default function ServicesSlider({
//   headingOpening,
//   heading,
//   paragraph,
// }: ServicesSliderProps) {
//   return (
//     <section
//       className="bg-fr-white py-12 md:py-16"
//       aria-labelledby="drainage-services-heading"
//     >
//       <div className="px-8 max-w-300 mx-auto">
//         <div className="mb-6">
//           <h2
//             id="drainage-services-heading"
//             className="font-bold text-2xl md:text-3xl text-fr-primary text-balance mb-3 tracking-tight leading-tight max-w-[40ch]"
//           >
//             {headingOpening && (
//               <span className="block text-xl">{headingOpening}</span>
//             )}
//             {heading}
//           </h2>

//           <p className="font-light text-pretty leading-relaxed max-w-[65ch]">
//             {paragraph}
//           </p>
//         </div>

//         <ServicesCards />
//       </div>
//     </section>
//   );
// }

import ServicesCards from "./ServicesCards";

interface ServicesSliderProps {
  headingOpening?: string;
  heading: string;
  paragraph: string;
}

export default function ServicesSlider({
  headingOpening,
  heading,
  paragraph,
}: ServicesSliderProps) {
  return (
    <section
      className="bg-fr-white py-8"
      aria-labelledby="drainage-services-heading"
    >
      <div className="px-8 max-w-300 mx-auto">
        <ServicesCards>
          <h2
            id="drainage-services-heading"
            className="font-bold text-2xl md:text-3xl text-fr-primary text-balance mb-3 tracking-tight leading-tight max-w-[40ch]"
          >
            {headingOpening && (
              <span className="block text-xl">{headingOpening}</span>
            )}
            {heading}
          </h2>

          <p className="font-light text-pretty leading-relaxed max-w-[65ch]">
            {paragraph}
          </p>
        </ServicesCards>
      </div>
    </section>
  );
}
