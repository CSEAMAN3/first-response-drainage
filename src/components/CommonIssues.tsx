import {
  firstResponseImages as Images,
  ResponseImageKey,
} from "@/lib/firstResponseImages";
import CloudinaryOptImage from "./CloudinaryOptImage";

interface CommonIssuesProps {
  heading: string;
  openingParagraph: string;
  secondParagraph?: string;
  closingParagraph?: string;
  bullets: string[];
  photo: ResponseImageKey;
}

export default function CommonIssues({
  heading,
  openingParagraph,
  secondParagraph,
  closingParagraph,
  bullets,
  photo,
}: CommonIssuesProps) {
  return (
    <section
      aria-labelledby="common-drainage-issues"
      className="bg-fr-primary mb-40 relative"
    >
      <div className="max-w-140 lg:max-w-300 mx-auto px-8 pt-16 pb-40">
        <div className="mx-auto w-fit lg:flex lg:items-start lg:gap-8">
          <div>
            <h2
              id="common-drainage-issues"
              className="font-bold text-3xl md:text-4xl text-fr-white tracking-tight leading-8 text-balance mb-4"
            >
              <span className="block text-xl text-fr-accent-two mb-1">
                Common Drainage Issues
              </span>{" "}
              {heading}
            </h2>
            <div className="space-y-4 font-light text-fr-white max-w-[65ch] lg:max-w-[48ch] mb-4">
              <p>{openingParagraph}</p>
              {secondParagraph && <p>{secondParagraph}</p>}
            </div>
          </div>
          <ul className="bg-white/5 border border-white/10 rounded-lg p-6 space-y-4 max-w-140 lg:max-w-none">
            {bullets.map((bullet, id) => (
              <li key={id} className="flex items-start gap-3 text-fr-white">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-fr-accent-two shrink-0 mt-[0.6em]"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6">
          <p className="text-fr-white font-bold max-w-[80ch] text-balance text-center mx-auto text-sm">
            {closingParagraph ||
              "Our engineers investigate the underlying cause of drainage problems, helping prevent recurring blockages and identify where specialist repairs may be needed."}
          </p>
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[85%]">
          <CloudinaryOptImage
            {...Images[photo]}
            quality={75}
            sizes="(max-width: 767px) calc(100vw - 64px), 800px"
            className="w-full max-w-200 h-60 object-cover mx-auto rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}
