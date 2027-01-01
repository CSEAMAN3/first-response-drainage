import Link from "next/link";
import CloudinaryOptImage from "./CloudinaryOptImage";
import {
  firstResponseImages as Images,
  ResponseImageKey,
} from "@/lib/firstResponseImages";
import ReviewCount from "./ReviewCount";
import { GoogleReviewsPayload } from "@/lib/googleReviews";
import { LuPhoneCall } from "react-icons/lu";

interface HeroProps {
  heading: string;
  paraOne: string;
  photo: ResponseImageKey;
  alt: string;
  reviewsData: GoogleReviewsPayload;
}

export default function Hero({
  heading,
  paraOne,
  photo,
  alt,
  reviewsData,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="relative z-10 grid items-center w-full overflow-hidden bg-fr-primary px-8 py-16 md:h-[50vw] md:min-h-120 md:w-2/3 md:max-w-130 md:rounded-r-full lg:h-125 lg:max-h-125 lg:min-h-125 lg:w-1/2 lg:max-w-200">
        <div>
          <h1 className="mb-2 max-w-[36ch] text-balance tracking-tight text-3xl leading-tight font-bold text-fr-white md:max-w-[26ch] lg:max-w-[26ch]">
            {heading}
          </h1>

          <ReviewCount reviewsData={reviewsData} classes={false} />

          <p className="mb-8 max-w-[80ch] text-pretty font-light text-fr-white md:max-w-[46ch] lg:max-w-[50ch]">
            {paraOne}
          </p>
          {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:max-w-100">
            <a
              href="tel:+447537149523"
              aria-label="Call First Response Drainage on 07537 149523"
              className="flex gap-x-2 place-content-center w-full font-bold text-fr-white transition-colors duration-300 bg-fr-accent-one px-6 py-4 rounded-sm h-fit hover:bg-fr-accent-one-dark ring-1 ring-inset ring-fr-white"
            >
              <LuPhoneCall
                className="mt-1 shrink-0"
                size={16}
                aria-hidden="true"
              />
              07537 149523
            </a>

            <Link
              href="/contact"
              className="mb-6 block w-full text-center cursor-pointer rounded-sm px-6 py-4 font-bold text-fr-white ring-1 ring-inset ring-fr-white transition-all duration-300 hover:ring-fr-accent-two hover:text-fr-accent-two"
            >
              Request a Callout
            </Link>
          </div> */}
          <div className="flex flex-col gap-2 mb-8 items-start">
            <a
              href="tel:+447537149523"
              aria-label="Call First Response Drainage on 07537 149523"
              // className="flex gap-x-2 place-content-center w-full font-bold text-fr-white transition-colors duration-300 bg-fr-accent-one px-6 py-4 rounded-sm h-fit hover:bg-fr-accent-one-dark ring-1 ring-inset ring-fr-white max-w-80 tracking-tight"
              className="
  inline-flex items-center justify-center gap-3
  w-full max-w-80 min-h-14
  rounded-sm px-6 py-4
  bg-fr-accent-one text-fr-white
  text-lg font-bold tracking-tight
  ring-1 ring-inset ring-fr-white
  hover:bg-fr-primary-dark
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-fr-white
  motion-safe:transition-colors duration-300
"
            >
              <LuPhoneCall
                className="mt-1 shrink-0"
                size={16}
                aria-hidden="true"
              />
              Call 07537 149523
            </a>
            <p className="text-fr-white text-center max-w-80 text-sm w-full">
              Available 24/7 &#183; No call out fees
            </p>
          </div>
        </div>
      </div>

      <div className="relative h-64 w-full md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[80vw] lg:h-125">
        <CloudinaryOptImage
          {...Images[photo]}
          alt={alt}
          fill
          quality={75}
          preload
          fetchPriority="high"
          sizes="(max-width: 767px) 100vw, 80vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
