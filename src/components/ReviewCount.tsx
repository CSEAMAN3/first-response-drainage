// import { GoogleReviewsPayload } from "@/lib/googleReviews";
// import { MdStarRate, MdStarHalf, MdStarOutline } from "react-icons/md";
// import GoogleMapsAttribution from "./GoogleMapsAttribution";
// import { getStarRating } from "@/utils/starRating";

// interface ReviewCountProps {
//   reviewsData: GoogleReviewsPayload;
//   classes?: boolean;
//   altClasses?: boolean;
//   addAltClasses?: boolean;
// }

// export default function ReviewCount({
//   reviewsData,
//   classes,
//   altClasses,
//   addAltClasses,
// }: ReviewCountProps) {
//   const rating = reviewsData.rating;
//   const total = reviewsData.user_ratings_total;

//   if (rating == null || total == null || total <= 0) {
//     return null;
//   }

//   const { fullStars, hasHalfStar, emptyStars } = getStarRating(rating);

//   return (
//     <div
//       className={`flex flex-wrap items-center gap-x-2 gap-y-1 mb-2 mt-2 ${
//         classes ? "w-fit mx-auto justify-center lg:mx-0 lg:justify-start" : ""
//       } ${altClasses ? "sm:w-fit mx-auto justify-center" : ""} ${
//         addAltClasses ? "w-fit mx-auto justify-center" : ""
//       }`}
//     >
//       <div
//         className={`flex flex-wrap items-center gap-2 ${
//           classes ? "justify-center lg:justify-start" : ""
//         } ${altClasses || addAltClasses ? "justify-center" : ""}`}
//       >
//         <div className="flex shrink-0" aria-hidden="true">
//           {Array.from({ length: fullStars }).map((_, i) => (
//             <MdStarRate
//               key={`full-${i}`}
//               className="text-fr-accent-two text-base"
//             />
//           ))}

//           {hasHalfStar && (
//             <MdStarHalf className="text-fr-accent-two text-base" />
//           )}

//           {Array.from({ length: emptyStars }).map((_, i) => (
//             <MdStarOutline
//               key={`empty-${i}`}
//               className="text-gray-400 text-base"
//             />
//           ))}
//         </div>

//         <p className="text-sm text-fr-white font-semibold whitespace-nowrap">
//           {rating.toFixed(1)}
//           <span className="sr-only"> out of 5 stars</span>
//           {" · "}
//           {total} {total === 1 ? "review" : "reviews"}
//         </p>
//       </div>

//       <GoogleMapsAttribution variant="white" size="sm" />
//     </div>
//   );
// }

import { GoogleReviewsPayload } from "@/lib/googleReviews";
import { MdStarRate, MdStarHalf, MdStarOutline } from "react-icons/md";
import { getStarRating } from "@/utils/starRating";

interface ReviewCountProps {
  reviewsData: GoogleReviewsPayload;
  classes?: boolean;
  altClasses?: boolean;
  addAltClasses?: boolean;
  newAltClasses?: boolean;
}

export default function ReviewCount({
  reviewsData,
  classes,
  altClasses,
  addAltClasses,
  newAltClasses,
}: ReviewCountProps) {
  const rating = reviewsData.rating;
  const total = reviewsData.user_ratings_total;

  if (rating == null || total == null || total <= 0) {
    return null;
  }

  const { fullStars, hasHalfStar, emptyStars } = getStarRating(rating);

  return (
    <div
      className={`flex flex-wrap items-center gap-1 mb-4 mt-4 ${
        classes ? "w-fit mx-auto justify-center lg:mx-0 lg:justify-start" : ""
      } ${altClasses ? "sm:w-fit mx-auto justify-center" : ""} ${
        addAltClasses ? "w-fit mx-auto justify-center" : ""
      } ${newAltClasses ? "sm:w-fit sm:mx-auto" : ""}`}
    >
      <div className="flex shrink-0" aria-hidden="true">
        {Array.from({ length: fullStars }).map((_, i) => (
          <MdStarRate
            key={`full-${i}`}
            className="text-fr-accent-two text-sm"
          />
        ))}

        {hasHalfStar && <MdStarHalf className="text-fr-accent-two text-sm" />}

        {Array.from({ length: emptyStars }).map((_, i) => (
          <MdStarOutline key={`empty-${i}`} className="text-gray-400 text-sm" />
        ))}
      </div>

      <p className="text-sm text-fr-white font-semibold whitespace-nowrap mt-0.5">
        {rating.toFixed(1)} Google Rating
        <span className="sr-only"> out of 5 stars</span>
        {" · "}
        {total} {total === 1 ? "review" : "reviews"}
      </p>
    </div>
  );
}
