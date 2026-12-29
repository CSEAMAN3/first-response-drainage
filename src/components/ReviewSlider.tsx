"use client";

import { FcGoogle } from "react-icons/fc";
import { MdStarRate, MdStarOutline, MdStarHalf } from "react-icons/md";
import { LuChevronRight, LuChevronLeft } from "react-icons/lu";

import { useId, useState } from "react";
import { GoogleReview } from "@/lib/googleReviews";

interface ReviewSliderProps {
  reviews: GoogleReview[];
}

export default function ReviewSlider({ reviews }: ReviewSliderProps) {
  const [expanded, setExpanded] = useState(false);
  const [review, setReview] = useState(0);

  const reviewTextId = useId();

  function nextReview() {
    if (review === reviews.length - 1) {
      setReview(0);
    } else {
      setReview((prev) => prev + 1);
    }
  }

  function previousReview() {
    if (review === 0) {
      setReview(reviews.length - 1);
    } else {
      setReview((prev) => prev - 1);
    }
  }

  function getInitials(name: string) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    const first = parts[0]?.[0] ?? "";
    const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
    return (first + last).toUpperCase() || "?";
  }

  const current = reviews?.[review];

  if (!current) {
    return (
      <div className="bg-fr-light-grey rounded-sm p-8 shadow-xl">
        <p className="font-bold text-fr-primary">Reviews</p>
        <p className="font-light text-sm">No reviews available right now.</p>
      </div>
    );
  }

  const rating = current.rating ?? 0;
  const roundedRating = Math.round(rating * 2) / 2;

  const fullStars = Math.floor(roundedRating);
  const hasHalfStar = roundedRating % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="bg-fr-light-grey rounded-sm p-8 shadow-xl">
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        Review {review + 1} of {reviews.length}, by {current.author_name}. Rated{" "}
        {rating} out of 5 stars.
      </div>
      <div className="flex gap-4 items-center mb-4">
        <div
          aria-hidden="true"
          className="w-12 h-12 shrink-0 rounded-full overflow-hidden bg-fr-accent-one grid place-content-center"
        >
          {current.author_photo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={current.author_photo_url}
              alt=""
              width={48}
              height={48}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <span className="text-fr-white font-bold text-lg">
              {getInitials(current.author_name)}
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold wrap-anywhere">{current.author_name}</p>
          <p className="font-light text-xs">
            {current.relative_time_description}
          </p>
        </div>
        <FcGoogle
          role="img"
          aria-label="Google"
          className="shrink-0"
          size={32}
        />
      </div>
      <div
        key={review}
        role="img"
        aria-label={`Rated ${rating} out of 5 stars`}
        className="flex text-xl mb-4 transition-opacity duration-300"
      >
        {Array.from({ length: fullStars }).map((_, i) => (
          <MdStarRate
            key={`full-${i}`}
            className="text-fr-accent-two drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)] "
          />
        ))}

        {hasHalfStar && <MdStarHalf className="text-fr-accent-two" />}

        {Array.from({ length: emptyStars }).map((_, i) => (
          <MdStarOutline key={`empty-${i}`} className="text-gray-400" />
        ))}
      </div>
      <p
        id={reviewTextId}
        className={`font-light mb-4 text-sm transition-all duration-300 ${expanded ? "" : "line-clamp-2"}`}
      >
        {reviews[review].text}
      </p>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={reviewTextId}
        onClick={() => setExpanded((prev) => !prev)}
        className="font-bold text-sm cursor-pointer hover:text-fr-accent-one transition-colors duration-300 mb-8 tracking-tight min-h-6 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
      >
        {expanded ? "Read Less" : "Read More"}
      </button>
      <div className="flex justify-between font-bold text-sm">
        <button
          type="button"
          onClick={previousReview}
          aria-label="Previous review"
          className="inline-flex items-center gap-1 min-h-6 rounded-sm hover:text-fr-accent-one cursor-pointer tracking-tight transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
        >
          <LuChevronLeft aria-hidden="true" className="size-4" />
          Previous
        </button>

        <button
          type="button"
          onClick={nextReview}
          aria-label="Next review"
          className="inline-flex items-center gap-1 min-h-6 rounded-sm hover:text-fr-accent-one cursor-pointer tracking-tight transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
        >
          Next
          <LuChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  );
}
