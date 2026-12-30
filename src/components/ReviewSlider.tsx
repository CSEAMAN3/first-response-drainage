"use client";

import GoogleMapsAttribution from "./GoogleMapsAttribution";
import { MdStarRate, MdStarOutline, MdStarHalf } from "react-icons/md";
import { LuChevronRight, LuChevronLeft } from "react-icons/lu";
import { getStarRating } from "@/utils/starRating";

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
      <div className="bg-fr-light-grey rounded-xl border border-fr-primary/5 p-5 lg:p-6 shadow-sm">
        <p className="font-bold text-fr-primary">Reviews</p>
        <p className="font-light text-sm">No reviews available right now.</p>
      </div>
    );
  }

  const rating = current.rating ?? 0;

  const { fullStars, hasHalfStar, emptyStars } = getStarRating(rating);

  return (
    <div className="bg-fr-light-grey rounded-xl border border-fr-primary/5 p-5 lg:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.18),0_4px_8px_rgba(0,0,0,0.08)] text-fr-primary-dark">
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        Review {review + 1} of {reviews.length}, by {current.author_name}. Rated{" "}
        {rating} out of 5 stars.
      </div>
      <div className="flex gap-3 items-center mb-3">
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
          <p className="font-bold wrap-anywhere">
            {current.author_profile_url ? (
              <a
                href={current.author_profile_url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm hover:text-fr-primary hover:underline underline-offset-4 motion-safe:transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
              >
                {current.author_name}
                <span className="sr-only">
                  {" "}
                  (Google Maps profile, opens in a new tab)
                </span>
              </a>
            ) : (
              current.author_name
            )}
          </p>
          <p className="text-xs text-fr-black/70 mt-0.5">
            {current.relative_time_description}
          </p>
        </div>
      </div>
      <div
        key={review}
        role="img"
        aria-label={`Rated ${rating} out of 5 stars`}
        className="flex text-lg mb-3"
      >
        {Array.from({ length: fullStars }).map((_, i) => (
          <MdStarRate key={`full-${i}`} className="text-fr-accent-two" />
        ))}

        {hasHalfStar && <MdStarHalf className="text-fr-accent-two" />}

        {Array.from({ length: emptyStars }).map((_, i) => (
          <MdStarOutline key={`empty-${i}`} className="text-gray-400" />
        ))}
      </div>
      <p
        id={reviewTextId}
        className={`font-normal text-sm leading-relaxed mb-2 wrap-anywhere ${
          expanded ? "" : "line-clamp-4"
        }`}
      >
        {reviews[review].text}
      </p>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={reviewTextId}
        onClick={() => setExpanded((prev) => !prev)}
        className="inline-flex items-center min-h-6 mb-4 text-sm font-semibold text-fr-primary underline underline-offset-4 decoration-fr-primary/40 hover:text-fr-accent-one hover:decoration-current cursor-pointer tracking-tight rounded-sm motion-safe:transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
      >
        {expanded ? "Read less" : "Read more"}
      </button>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-fr-black/10 pt-3">
        <GoogleMapsAttribution
          variant="dark"
          size="sm"
          href={current.google_maps_url}
          linkLabel="Read the original review on Google Maps"
        />

        {reviews.length > 1 && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={previousReview}
              aria-label="Previous review"
              className="grid size-9 shrink-0 place-content-center rounded-full border border-fr-black/15 bg-fr-white text-fr-primary cursor-pointer hover:bg-fr-primary hover:text-fr-white motion-safe:transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
            >
              <LuChevronLeft aria-hidden="true" className="size-5" />
            </button>

            <span
              aria-hidden="true"
              className="text-xs font-medium tabular-nums whitespace-nowrap"
            >
              {review + 1} / {reviews.length}
            </span>

            <button
              type="button"
              onClick={nextReview}
              aria-label="Next review"
              className="grid size-9 shrink-0 place-content-center rounded-full border border-fr-black/15 bg-fr-white text-fr-primary cursor-pointer hover:bg-fr-primary hover:text-fr-white motion-safe:transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
            >
              <LuChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        )}
      </div>
      <p className="mt-4 text-xs text-fr-black/70">
        Reviews ordered by relevance on Google Maps.
      </p>
    </div>
  );
}
