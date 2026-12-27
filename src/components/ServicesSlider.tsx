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
      className="bg-fr-light-grey"
      aria-labelledby="drainage-services-heading"
    >
      <div className="px-8 py-8 md:py-16 max-w-300 mx-auto">
        <h2
          id="drainage-services-heading"
          className="font-bold text-2xl md:text-3xl md:max-w-[30ch] text-fr-primary text-balance mb-2 tracking-tight"
        >
          {headingOpening && (
            <span className="block text-xl">{headingOpening}</span>
          )}
          {heading}
        </h2>
        <p className="font-light text-pretty mb-4 max-w-[60ch]">{paragraph}</p>
        <ServicesCards />
      </div>
    </section>
  );
}
