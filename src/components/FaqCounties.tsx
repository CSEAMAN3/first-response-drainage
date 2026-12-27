import Link from "next/link";
import SharedFaqAccordion from "./SharedFaqAccordion";
import { counties } from "@/lib/counties";

interface FaqCountiesProps {
  heading: string;
  paragraph: string;
  location: string;
}

export default function FaqCounties({
  heading,
  paragraph,
  location,
}: FaqCountiesProps) {
  const faqs = counties.find((c) => c.name === location)?.Faqs ?? [];
  return (
    <section aria-labelledby="county-faq-heading" className="py-8 md:py-16">
      <div className="px-8">
        <h2
          id="county-faq-heading"
          className="text-center font-bold text-xl md:text-2xl text-fr-primary text-balance mb-2 tracking-tight"
        >
          {heading} <span className="block">Questions, Answered</span>
        </h2>
        <p className="font-light text-center text-balance max-w-[80ch] mx-auto mb-12">
          {paragraph}
        </p>
        <SharedFaqAccordion key={location} faqs={faqs} className="px-8" />
        <Link
          href="/faq"
          className="font-bold bg-fr-accent-one text-fr-white hover:bg-fr-accent-one-mid px-8 py-4 mt-16 block mx-auto w-fit rounded-sm tracking-tight"
        >
          View More FAQs
        </Link>
      </div>
    </section>
  );
}
