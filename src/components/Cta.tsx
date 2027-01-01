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

      <div className="flex flex-col gap-4 w-fit mx-auto">
        <a
          href="tel:+447537149523"
          aria-label="Call First Response Drainage on 07537 149523"
          className="inline-flex items-center justify-center gap-3 w-full max-w-80 min-h-14 rounded-sm px-6 py-4 bg-fr-accent-one text-fr-white text-lg font-bold tracking-tight ring-1 ring-inset ring-fr-white hover:bg-fr-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-white motion-safe:transition-colors duration-300"
        >
          <LuPhoneCall className="mt-1 shrink-0" size={16} aria-hidden="true" />
          Call 07537 149523
        </a>
        <p
          className={`text-center max-w-80 text-sm w-full ${classes ? "text-fr-white" : "text-fr-primary"}`}
        >
          Available 24/7 &#183; No call out fees
        </p>
      </div>
    </section>
  );
}
