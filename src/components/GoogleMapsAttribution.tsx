import Image from "next/image";

interface GoogleMapsAttributionProps {
  variant?: "dark" | "white";
  href?: string;
  linkLabel?: string;
  size?: "sm" | "default";
}

export default function GoogleMapsAttribution({
  variant = "dark",
  href,
  linkLabel = "View on Google Maps",
  size = "default",
}: GoogleMapsAttributionProps) {
  const logo = (
    <Image
      src={`/images/google-maps-logo-${variant}.svg`}
      alt={href ? "" : "Google Maps"}
      width={98}
      height={18}
      className={`${size === "sm" ? "h-4" : "h-4.5"} w-auto`}
      unoptimized
    />
  );

  return (
    <span className="inline-flex shrink-0 items-center pt-2.5 pb-1.25">
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${linkLabel} (opens in a new tab)`}
          title={linkLabel}
          className={`inline-flex items-center min-h-6 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 ${
            variant === "white"
              ? "focus-visible:outline-fr-white"
              : "focus-visible:outline-fr-primary"
          }`}
        >
          {logo}
        </a>
      ) : (
        logo
      )}
    </span>
  );
}
