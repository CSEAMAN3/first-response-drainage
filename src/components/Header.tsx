import Link from "next/link";
import HeaderNav from "./HeaderNav";

export default function Header() {
  return (
    <header
      className="
    sticky top-0 z-50 bg-fr-white
    border-b border-transparent
    has-data-mobile-nav-open:border-fr-mid-grey
    lg:static lg:border-b-0
  "
    >
      <div
        className="
          mx-auto grid max-w-300 items-center
          grid-cols-[minmax(0,1fr)_auto]
          gap-x-2 px-4 py-3
          sm:gap-x-6 sm:px-8
          lg:grid-cols-[auto_minmax(0,1fr)_auto]
        "
      >
        <Link
          href="/"
          className="
            block w-fit max-w-full rounded-sm
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-fr-primary
          "
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/horizontal-logo-purple.svg"
            alt="1st Response Drainage — Home"
            width={1000}
            height={355}
            loading="eager"
            className="h-auto w-36 max-w-full sm:w-40 md:w-44"
          />
        </Link>

        <HeaderNav />
      </div>
    </header>
  );
}
