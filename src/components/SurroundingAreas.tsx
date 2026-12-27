import { FaLocationDot } from "react-icons/fa6";

interface SurroundingAreasProps {
  location: string;
  nearByLocations: string[];
  openingParagraph: string;
  closingParagraph: string;
}

export default function SurroundingAreas({
  location,
  nearByLocations,
  openingParagraph,
  closingParagraph,
}: SurroundingAreasProps) {
  return (
    <section
      aria-label={`Drain unblocking in ${location} and surrounding areas`}
      className="px-4 sm:px-8 pb-8 md:pb-16"
    >
      <div className="max-w-5xl mx-auto rounded-2xl bg-fr-primary/5 px-5 py-8 sm:px-8 md:px-12 md:py-12">
        <header className="mb-8 md:mb-10">
          <p className="mb-3 text-xs sm:text-sm font-semibold uppercase tracking-widest text-fr-primary text-left md:text-center">
            Local Service Coverage
          </p>

          <h2 className="mb-4 font-bold text-2xl md:text-3xl text-balance text-left md:text-center text-fr-primary tracking-tight">
            Drain Unblocking in {location} &amp; Surrounding Areas
          </h2>

          <p className="max-w-[74ch] mx-auto text-base font-normal leading-relaxed text-left md:text-center text-pretty">
            {openingParagraph}
          </p>
        </header>

        <ul
          role="list"
          className="grid grid-cols-1 sm:grid-cols-3 max-w-3xl sm:mx-auto gap-x-2 sm:gap-x-3 mb-8 md:mb-10 w-fit"
        >
          {nearByLocations.map((nearbyLocation) => (
            <li
              key={nearbyLocation}
              className="flex items-start gap-2 px-3 py-3 sm:px-4 font-medium text-fr-primary"
            >
              <FaLocationDot
                aria-hidden="true"
                focusable="false"
                className="size-4 shrink-0 mt-1"
              />

              <span>{nearbyLocation}</span>
            </li>
          ))}
        </ul>

        <p className="max-w-[74ch] mx-auto border-t border-fr-primary/10 pt-6 text-base font-normal leading-relaxed text-left md:text-center text-pretty">
          {closingParagraph}
        </p>
      </div>
    </section>
  );
}
