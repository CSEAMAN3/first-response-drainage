import Link from "next/link";
import SharedFaqAccordion from "./SharedFaqAccordion";
import { faQuestions } from "@/lib/faQuestion";
import type { FaqItem } from "../../types";

interface FaqProps {
  heading: string;
  paragraph?: string;
  questionCat: string;
  faqs?: FaqItem[];
  showViewMoreLink: boolean;
  classes: boolean;
}

export default function Faq({
  questionCat,
  heading,
  paragraph,
  faqs,
  showViewMoreLink,
  classes,
}: FaqProps) {
  const resolvedFaqs =
    faqs ?? faQuestions.filter((q) => q.category === questionCat);
  const headingId = `faq-heading-${questionCat
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <section
      aria-labelledby={headingId}
      className={`${classes ? "py-8 md:py-16" : "py-0"}`}
    >
      <div>
        <h2
          id={headingId}
          className={`text-center tracking-tight font-bold text-xl md:text-2xl text-balance ${
            classes ? "mb-2 text-fr-primary" : "mb-4 text-fr-accent-one"
          }`}
        >
          {heading} Questions, Answered
        </h2>
        {paragraph && (
          <p className="font-light text-center text-balance max-w-[80ch] mx-auto mb-12">
            {paragraph}
          </p>
        )}
        <SharedFaqAccordion
          key={questionCat}
          faqs={resolvedFaqs}
          className="px-8"
        />
        {showViewMoreLink && (
          <Link
            href="/faq"
            className="font-bold bg-fr-accent-one text-fr-white hover:bg-fr-accent-one-mid px-8 py-4 mt-16 block mx-auto w-fit rounded-sm tracking-tight"
          >
            View More FAQs
          </Link>
        )}
      </div>
    </section>
  );
}
