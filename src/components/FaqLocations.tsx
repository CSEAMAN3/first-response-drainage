import Link from "next/link";
import SharedFaqAccordion from "./SharedFaqAccordion";
import type { LocationFaq } from "../../types";

interface FaqLocationsProps {
  heading: string;
  paragraph: string;
  faqs: LocationFaq[];
}

export default function FaqLocations({
  heading,
  paragraph,
  faqs,
}: FaqLocationsProps) {
  return (
    <section aria-labelledby="location-faq-heading" className="py-8 md:py-16">
      <div className="px-8">
        <h2
          id="location-faq-heading"
          className="text-center font-bold text-xl md:text-2xl text-fr-primary text-balance mb-4 tracking-tight"
        >
          {heading} <span className="block">Questions, Answered</span>
        </h2>

        <p className="font-light text-center text-pretty max-w-[65ch] mx-auto mb-12">
          {paragraph}
        </p>

        <SharedFaqAccordion faqs={faqs} />

        <Link
          href="/faq"
          className="font-bold bg-fr-accent-one text-fr-white hover:bg-fr-accent-one-mid px-8 py-4 mt-16 block mx-auto w-fit rounded-sm tracking-tight text-center transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
        >
          View All Drainage FAQs
        </Link>
      </div>
    </section>
  );
}
