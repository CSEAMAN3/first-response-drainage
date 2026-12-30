const PLACE_ID = process.env.GOOGLE_PLACE_ID;
const API_KEY = process.env.GOOGLE_MAPS_API_KEY;

if (!PLACE_ID) throw new Error("Missing GOOGLE_PLACE_ID in env");
if (!API_KEY) throw new Error("Missing GOOGLE_MAPS_API_KEY in env");

const SAFE_PLACE_ID = PLACE_ID as string;
const SAFE_API_KEY = API_KEY as string;

/**
 * Places API (New) - Place Details (v1)
 * https://developers.google.com/maps/documentation/places/web-service/place-details
 */
const endpoint = `https://places.googleapis.com/v1/places/${SAFE_PLACE_ID}`;

export type GoogleReview = {
  author_name: string;
  author_photo_url?: string;
  author_profile_url?: string;
  google_maps_url?: string;
  rating: number;
  relative_time_description?: string;
  text?: string;
};

export type GoogleReviewsPayload = {
  name: string;
  rating?: number;
  user_ratings_total?: number;
  reviews: GoogleReview[];
  fetchedAt: string;
};

function mapReview(r: unknown): GoogleReview | null {
  if (typeof r !== "object" || r === null) {
    return null;
  }

  const review = r as {
    authorAttribution?: {
      displayName?: string;
      photoUri?: string;
      uri?: string;
    };
    googleMapsUri?: string;
    rating?: number;
    relativePublishTimeDescription?: string;
    text?: { text?: string };
  };

  // Exclude reviews with missing or invalid ratings
  if (
    typeof review.rating !== "number" ||
    !Number.isInteger(review.rating) ||
    review.rating < 1 ||
    review.rating > 5
  ) {
    return null;
  }

  return {
    author_name: review.authorAttribution?.displayName ?? "Google User",
    author_photo_url: review.authorAttribution?.photoUri,
    author_profile_url: review.authorAttribution?.uri,
    google_maps_url: review.googleMapsUri,
    rating: review.rating,
    relative_time_description: review.relativePublishTimeDescription,
    text: review.text?.text ?? "",
  };
}

export async function getGoogleReviews(): Promise<GoogleReviewsPayload> {
  const fieldMask = [
    "displayName",
    "rating",
    "userRatingCount",
    "reviews",
  ].join(",");

  const res = await fetch(endpoint, {
    method: "GET",
    headers: {
      "X-Goog-Api-Key": SAFE_API_KEY,
      "X-Goog-FieldMask": fieldMask,
    },
    // Cache for 24 hours
    next: { revalidate: 86400 },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(
      `Places API error (${res.status} ${res.statusText}): ${text}`,
    );
  }

  const data = await res.json();

  const rating = data?.rating;
  const total = data?.userRatingCount;

  return {
    name: data?.displayName?.text ?? "1st Response Drainage",
    rating:
      typeof rating === "number" &&
      Number.isFinite(rating) &&
      rating >= 1 &&
      rating <= 5
        ? rating
        : undefined,
    user_ratings_total:
      typeof total === "number" && Number.isInteger(total) && total >= 0
        ? total
        : undefined,
    reviews: Array.isArray(data?.reviews)
      ? data.reviews
          .map(mapReview)
          .filter(
            (review: GoogleReview | null): review is GoogleReview =>
              review !== null,
          )
      : [],
    fetchedAt: new Date().toISOString(),
  };
}
