// needs to feed in actual reviews

import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { MdStarRate, MdStarHalf, MdStarOutline } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";
import ReviewSlider from "./ReviewSlider";
import { GoogleReviewsPayload } from "@/lib/googleReviews";

type ReviewsProps = {
  reviewsData: GoogleReviewsPayload;
};

export default function Reviews({ reviewsData }: ReviewsProps) {
  const rating = reviewsData.rating ?? 0;
  const total = reviewsData.user_ratings_total;
  const reviews = reviewsData.reviews;

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.25 && rating % 1 < 0.75;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <section
      className="pt-8 pb-16 px-8 max-w-280 mx-auto"
      aria-labelledby="reviews-heading"
    >
      <p className="text-center font-light mb-8 text-balance tracking-tight">
        Rated <span className="font-bold text-lg">Excellent</span>{" "}
        <span className="inline-block">
          <span className="text-fr-accent-two text-xl flex">
            {Array.from({ length: fullStars }).map((_, i) => (
              <MdStarRate
                key={`full-${i}`}
                className="text-fr-accent-two text-lg"
              />
            ))}

            {hasHalfStar && (
              <MdStarHalf className="text-fr-accent-two text-lg" />
            )}

            {Array.from({ length: emptyStars }).map((_, i) => (
              <MdStarOutline
                key={`empty-${i}`}
                className="text-gray-400 text-lg"
              />
            ))}
          </span>
        </span>{" "}
        <span className="font-bold">{rating.toFixed(1)}</span> out of 5 based on{" "}
        <span className="font-bold">{total} reviews</span>{" "}
        <FcGoogle className="inline-block mb-1" size={32} />
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-4">
        <div className="place-content-center">
          <h2
            id="reviews-heading"
            className="font-bold text-fr-primary text-xl text-balance max-w-[40ch] mb-2 tracking-tight"
          >
            Trusted by Homeowners & Businesses Across East Anglia
          </h2>
          <p className="font-light text-balance max-w-[60ch] mb-4">
            Our reputation is built on quality workmanship and a positive
            customer experience. Read what our customers across East Anglia have
            to say about 1st Response Drainage.
          </p>
          <Link
            target="_blank"
            href="https://www.google.com/search?q=first+response+drainage&oq=first+response+drainage&gs_lcrp=EgZjaHJvbWUyCQgAEEUYORiABDIHCAEQABiABDIICAIQABgWGB4yCAgDEAAYFhgeMggIBBAAGBYYHjIGCAUQRRg8MgYIBhBFGDwyBggHEEUYPNIBCTEwOTIzajBqN6gCCLACAfEFvvbssswiqDjxBb727LLMIqg4&sourceid=chrome&ie=UTF-8&zx=1767615264294&no_sw_cr=1&lqi=ChdmaXJzdCByZXNwb25zZSBkcmFpbmFnZUiqqvvUrbOAgAhaJRAAEAEQAhgAGAEYAiIXZmlyc3QgcmVzcG9uc2UgZHJhaW5hZ2WSARBkcmFpbmFnZV9zZXJ2aWNlmgFEQ2k5RFFVbFJRVU52WkVOb2RIbGpSamx2VDJreFdWcHFSblJrYlhBMldURktkR1JXU25kUmJHaFdXV3QwUWxSc1JSQUL6AQQIHRBG#lkt=LocalPoiReviews&rlimm=14279126173369784989&lrd=0x47d831309e4c57b9:0xc629a599c2b05a9d,3,,,,"
            className="font-bold text-fr-primary hover:text-fr-accent-one transition-colors duration-300 tracking-tight"
          >
            Read All Our Google Reviews{" "}
            <FaArrowRight className="inline-block mb-0.5" />
          </Link>
        </div>
        <ReviewSlider reviews={reviews} />
      </div>
    </section>
  );
}
