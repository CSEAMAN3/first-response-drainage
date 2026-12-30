// import Link from "next/link";
// import GoogleMapsAttribution from "./GoogleMapsAttribution";
// // import { MdStarRate, MdStarHalf, MdStarOutline } from "react-icons/md";
// import { LuExternalLink } from "react-icons/lu";
// import ReviewSlider from "./ReviewSlider";
// import { GoogleReviewsPayload } from "@/lib/googleReviews";
// // import { getStarRating } from "@/utils/starRating";

// type ReviewsProps = {
//   reviewsData: GoogleReviewsPayload;
// };

// export default function Reviews({ reviewsData }: ReviewsProps) {
//   const rating = reviewsData.rating ?? 0;
//   const total = reviewsData.user_ratings_total;
//   const reviews = reviewsData.reviews;

//   // const { fullStars, hasHalfStar, emptyStars } = getStarRating(rating);

//   const hasRating = rating > 0 && typeof total === "number" && total > 0;
//   const isExcellent = rating >= 4.5;

//   const googleReviewsUrl = `https://search.google.com/local/reviews?placeid=${process.env.GOOGLE_PLACE_ID}`;

//   return (
//     <section className="bg-fr-white py-12" aria-labelledby="reviews-heading">
//       <div className="max-w-280 mx-auto px-4 sm:px-8 md:px-4 lg:px-8">
//         <div className="bg-linear-to-br from-fr-primary via-fr-primary via-45% to-fr-primary-mid px-8 py-8 text-fr-white rounded-xl shadow-lg shadow-fr-primary/50">
//           <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-center gap-8">
//             <div className="place-content-center">
//               {hasRating && (
//                 <div className="flex flex-col items-start gap-1 mb-5 tracking-tight">
//                   <div className="flex items-center gap-1">
//                     <p className="mt-1 text-xs font-bold text-fr-white">
//                       Powered by
//                     </p>
//                     <GoogleMapsAttribution variant="white" size="sm" />
//                   </div>

//                   <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
//                     <div className="flex items-center gap-1.5">
//                       {isExcellent && (
//                         <span className="font-bold text-base">Excellent</span>
//                       )}

//                       {/* <span aria-hidden="true" className="flex shrink-0">
//                         {Array.from({ length: fullStars }).map((_, i) => (
//                           <MdStarRate
//                             key={`full-${i}`}
//                             className="text-fr-accent-two text-lg"
//                           />
//                         ))}

//                         {hasHalfStar && (
//                           <MdStarHalf className="text-fr-accent-two text-lg" />
//                         )}

//                         {Array.from({ length: emptyStars }).map((_, i) => (
//                           <MdStarOutline
//                             key={`empty-${i}`}
//                             className="text-gray-400 text-lg"
//                           />
//                         ))}
//                       </span> */}
//                     </div>

//                     <p className="font-light text-sm">
//                       <span className="font-bold whitespace-nowrap">
//                         {rating} / 5
//                       </span>{" "}
//                       based on{" "}
//                       <span className="font-bold whitespace-nowrap">
//                         {total} {total === 1 ? "review" : "reviews"}
//                       </span>
//                     </p>
//                   </div>
//                 </div>
//               )}

//               <h2
//                 id="reviews-heading"
//                 className="font-bold text-fr-white text-2xl lg:text-3xl text-pretty mb-2 tracking-tight leading tight max-w-[30ch]"
//               >
//                 Trusted by Homeowners & Businesses Across East Anglia
//               </h2>

//               <p className="font-light text-pretty max-w-[54ch] mb-6 leading-relaxed">
//                 We take pride in the quality of our work and the service we
//                 provide, from the first phone call to the completion of each
//                 job. Read what our customers have to say about 1st Response
//                 Drainage.
//               </p>

//               <Link
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 href={googleReviewsUrl}
//                 className="inline-flex items-center gap-2 font-semibold text-sm text-fr-white hover:text-fr-accent-two motion-safe:transition-colors duration-300 tracking-tight rounded-sm min-h-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
//               >
//                 Read All Our Google Reviews
//                 <LuExternalLink
//                   aria-hidden="true"
//                   className="size-4 shrink-0"
//                 />
//                 <span className="sr-only">(opens in a new tab)</span>
//               </Link>
//             </div>

//             <ReviewSlider reviews={reviews} />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import Link from "next/link";
import GoogleMapsAttribution from "./GoogleMapsAttribution";
import { MdStarRate, MdStarHalf, MdStarOutline } from "react-icons/md";
import { LuExternalLink } from "react-icons/lu";
import ReviewSlider from "./ReviewSlider";
import { GoogleReviewsPayload } from "@/lib/googleReviews";
import { getStarRating } from "@/utils/starRating";

type ReviewsProps = {
  reviewsData: GoogleReviewsPayload;
};

export default function Reviews({ reviewsData }: ReviewsProps) {
  const rating = reviewsData.rating ?? 0;
  const total = reviewsData.user_ratings_total;
  const reviews = reviewsData.reviews;

  const { fullStars, hasHalfStar, emptyStars } = getStarRating(rating);

  const hasRating = rating > 0 && typeof total === "number" && total > 0;

  const googleReviewsUrl = `https://search.google.com/local/reviews?placeid=${process.env.GOOGLE_PLACE_ID}`;

  return (
    <section className="bg-fr-white py-12" aria-labelledby="reviews-heading">
      <div className="max-w-280 mx-auto px-4 sm:px-8 md:px-4 lg:px-8">
        <div className="bg-linear-to-br from-fr-primary via-fr-primary via-45% to-fr-primary-mid px-8 py-8 text-fr-white rounded-xl shadow-lg shadow-fr-primary/50">
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-center gap-8">
            <div className="place-content-center">
              {hasRating && (
                <div className="flex flex-col items-start gap-2 mb-5">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-semibold tracking-tight mt-1">
                      Reviews from
                    </span>
                    <GoogleMapsAttribution variant="white" size="sm" />
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="text-5xl lg:text-6xl font-bold leading-none tracking-tight tabular-nums">
                      {rating.toFixed(1)}
                      <span className="sr-only"> out of 5 stars</span>
                    </span>

                    <div className="flex flex-col items-start gap-1">
                      <span
                        aria-hidden="true"
                        className="flex shrink-0 text-2xl"
                      >
                        {Array.from({ length: fullStars }).map((_, i) => (
                          <MdStarRate
                            key={`full-${i}`}
                            className="text-fr-accent-two"
                          />
                        ))}

                        {hasHalfStar && (
                          <MdStarHalf className="text-fr-accent-two" />
                        )}

                        {Array.from({ length: emptyStars }).map((_, i) => (
                          <MdStarOutline
                            key={`empty-${i}`}
                            className="text-fr-white/70"
                          />
                        ))}
                      </span>

                      <p className="text-sm font-normal tracking-tight">
                        Based on{" "}
                        <span className="font-semibold">
                          {total} {total === 1 ? "review" : "reviews"}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <h2
                id="reviews-heading"
                className="font-bold text-fr-white text-2xl lg:text-3xl text-pretty mb-2 tracking-tight leading-tight max-w-[30ch]"
              >
                Trusted by Homeowners & Businesses Across East Anglia
              </h2>

              <p className="font-light text-pretty max-w-[54ch] mb-6 leading-relaxed">
                We take pride in the quality of our work and the service we
                provide, from the first phone call to the completion of each
                job. Read what our customers have to say about 1st Response
                Drainage.
              </p>

              <Link
                target="_blank"
                rel="noopener noreferrer"
                href={googleReviewsUrl}
                className="inline-flex items-center gap-2 font-semibold text-sm text-fr-white hover:text-fr-accent-two motion-safe:transition-colors duration-300 tracking-tight rounded-sm min-h-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-white"
              >
                Read All Our Google Reviews
                <LuExternalLink
                  aria-hidden="true"
                  className="size-4 shrink-0"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </Link>
            </div>

            <ReviewSlider reviews={reviews} />
          </div>
        </div>
      </div>
    </section>
  );
}
