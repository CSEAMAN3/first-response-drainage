// needs to feed in actual reviews

import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { MdStarRate, MdStarHalf, MdStarOutline } from "react-icons/md";
import { LuExternalLink } from "react-icons/lu";
import ReviewSlider from "./ReviewSlider";
import { GoogleReviewsPayload } from "@/lib/googleReviews";

type ReviewsProps = {
  reviewsData: GoogleReviewsPayload;
};

export default function Reviews({ reviewsData }: ReviewsProps) {
  const rating = reviewsData.rating ?? 0;
  const total = reviewsData.user_ratings_total;
  const reviews = reviewsData.reviews;

  const roundedRating = Math.round(rating * 2) / 2;

  const fullStars = Math.floor(roundedRating);
  const hasHalfStar = roundedRating % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  const hasRating = rating > 0 && typeof total === "number" && total > 0;

  const googleReviewsUrl = `https://search.google.com/local/reviews?placeid=${process.env.GOOGLE_PLACE_ID}`;

  return (
    <section
      className="pt-8 pb-16 px-8 max-w-280 mx-auto"
      aria-labelledby="reviews-heading"
    >
      {hasRating && (
        <p className="text-center font-light mb-8 text-balance tracking-tight">
          Rated <span className="font-bold text-lg">Excellent</span>{" "}
          <span aria-hidden="true" className="inline-block">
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
          <span className="font-bold">{rating.toFixed(1)}</span> out of 5 based
          on <span className="font-bold">{total} reviews</span>{" "}
          <FcGoogle
            role="img"
            aria-label="Google"
            className="inline-block mb-1"
            size={32}
          />
        </p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-4">
        <div className="place-content-center">
          <h2
            id="reviews-heading"
            className="font-bold text-fr-primary text-xl text-balance max-w-[40ch] mb-2 tracking-tight"
          >
            Trusted by Homeowners & Businesses Across East Anglia
          </h2>
          <p className="font-light text-balance max-w-[60ch] mb-4">
            We take pride in the quality of our work and the service we provide,
            from the first phone call to the completion of each job. Read what
            our customers have to say about 1st Response Drainage.
          </p>
          <Link
            target="_blank"
            rel="noopener noreferrer"
            href={googleReviewsUrl}
            className="inline-flex items-center gap-2 font-bold text-fr-primary hover:text-fr-accent-one transition-colors duration-300 tracking-tight rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
          >
            Read All Our Google Reviews
            <LuExternalLink aria-hidden="true" className="size-4 shrink-0" />
            <span className="sr-only">(opens in a new tab)</span>
          </Link>
        </div>
        <ReviewSlider reviews={reviews} />
      </div>
    </section>
  );
}
