import Link from "next/link";
import { LuPhoneCall } from "react-icons/lu";

interface CtaProps {
  heading: string;
  paragraph: string;
  classes: boolean;
}

export default function Cta({ heading, paragraph, classes }: CtaProps) {
  return (
    <section
      aria-labelledby="cta-heading"
      className={`px-8 py-16 md:py-24 ${
        classes ? "bg-fr-primary" : "bg-fr-white"
      }`}
    >
      <h2
        id="cta-heading"
        className={`text-center text-balance font-bold text-lg md:text-xl lg:text-2xl mb-4 tracking-tight ${
          classes ? "text-fr-white" : "text-fr-primary"
        }`}
      >
        {heading}{" "}
        <span
          className={`block text-2xl md:text-3xl lg:text-4xl ${
            classes ? "text-fr-accent-two" : "text-fr-accent-one"
          }`}
        >
          We&#39;re ready to respond!
        </span>
      </h2>

      <p
        className={`font-light md:text-lg text-center text-pretty max-w-[65ch] mx-auto mb-8 ${
          classes ? "text-fr-white" : "text-fr-primary-dark"
        }`}
      >
        {paragraph}
      </p>

      <div className="flex flex-col sm:flex-row gap-4 sm:w-fit mx-auto">
        <a
          href="tel:+447537149523"
          className={`bg-fr-accent-one text-fr-white font-bold flex items-center justify-center gap-2 w-full sm:w-48 rounded-sm px-6 py-4 transition-colors duration-300 hover:bg-fr-accent-one-dark focus-visible:outline-2 focus-visible:outline-offset-4 ${
            classes
              ? "focus-visible:outline-fr-white"
              : "focus-visible:outline-fr-primary"
          }`}
        >
          <LuPhoneCall aria-hidden="true" className="shrink-0" size={16} />
          07537 149523
        </a>

        <Link
          href="/contact"
          className={`flex items-center justify-center w-full sm:w-48 text-center rounded-sm px-6 py-4 font-bold ring-2 ring-inset transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            classes
              ? "text-fr-white ring-fr-white hover:ring-fr-accent-two hover:text-fr-accent-two focus-visible:outline-fr-white"
              : "text-fr-primary ring-fr-primary hover:bg-fr-primary hover:text-fr-white focus-visible:outline-fr-primary"
          }`}
        >
          Request a Callout
        </Link>
      </div>
    </section>
  );
}
