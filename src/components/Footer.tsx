import Link from "next/link";
import { FaFacebookF, FaHeart } from "react-icons/fa";
import { LuPhoneCall, LuMail } from "react-icons/lu";
import CookieSettingsButton from "./CookieSettingsButton";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Drainage Services", href: "/drainage-services" },
  { label: "Locations", href: "/locations" },
  { label: "FAQs", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  {
    label: "Blocked Drains & Drain Unblocking",
    href: "/drainage-services/blocked-drains",
  },
  {
    label: "CCTV Drainage Surveys",
    href: "/drainage-services/cctv-drainage-surveys",
  },
  {
    label: "High Pressure Drain Jetting",
    href: "/drainage-services/high-pressure-water-jetting",
  },
  {
    label: "Drain Repairs & No-Dig Relining",
    href: "/drainage-services/patch-liners-and-no-dig-repairs",
  },
  {
    label: "Tree Root Removal",
    href: "/drainage-services/root-intrusion-removal",
  },
  {
    label: "Commercial Drainage Services",
    href: "/drainage-services/commercial-drainage",
  },
  {
    label: "Drain Tracing & Location",
    href: "/drainage-services/sonde-and-tracing",
  },
];

export default function Footer() {
  return (
    <footer className="bg-fr-primary-dark [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-fr-white [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-4 [&_button:focus-visible]:outline-fr-white">
      <div className="px-8 py-8 max-w-300 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_0.75fr_1.05fr] gap-x-8 gap-y-8 md:gap-y-12 lg:gap-y-16 items-start">
          {/* company info */}
          <div className="grid grid-cols-1 gap-6 md:col-span-2 lg:col-span-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/horizontal-logo-white.svg"
              alt="1st Response Drainage logo"
              width={1000}
              height={355}
              loading="lazy"
              decoding="async"
              className="w-40 md:w-44 h-auto"
            />
            <address className="not-italic text-fr-white/90 text-sm leading-relaxed">
              <span className="font-bold text-fr-white block">
                1st Response Drainage
              </span>
              18 Riverside Way, Brandon, Suffolk, IP27 0AN
              <span className="block text-fr-accent-two mt-1">
                Serving{" "}
                <Link
                  href="/locations/norfolk"
                  className="font-semibold hover:text-fr-white hover:underline focus-visible:underline underline-offset-4 transition-colors duration-150"
                >
                  Norfolk
                </Link>
                {", "}
                <Link
                  href="/locations/suffolk"
                  className="font-semibold hover:text-fr-white hover:underline focus-visible:underline underline-offset-4 transition-colors duration-150"
                >
                  Suffolk
                </Link>
                {" & "}
                <Link
                  href="/locations/cambridgeshire"
                  className="font-semibold hover:text-fr-white hover:underline focus-visible:underline underline-offset-4 transition-colors duration-150"
                >
                  Cambridgeshire
                </Link>
              </span>
            </address>
            {/* Contact details */}
            <div className="grid grid-cols-1 gap-2">
              <a
                href="tel:+447537149523"
                className="flex items-center gap-2 w-fit text-fr-white font-medium text-sm hover:text-fr-accent-two transition-colors duration-150 tracking-tight"
              >
                <LuPhoneCall
                  aria-hidden="true"
                  size={16}
                  className="shrink-0"
                />
                <span>
                  24/7 callout:{" "}
                  <span className="whitespace-nowrap tracking-normal">
                    07537 149523
                  </span>
                </span>
              </a>
              <a
                href="mailto:info@1stresponsedrainage.co.uk"
                className="flex items-center gap-2 w-fit max-w-full text-fr-white font-medium text-sm hover:text-fr-accent-two transition-colors duration-150 tracking-tight"
              >
                <LuMail aria-hidden="true" size={16} className="shrink-0" />
                <span className="min-w-0 wrap-anywhere">
                  info@1stresponsedrainage.co.uk
                </span>
              </a>
            </div>
            <Link
              href="/contact"
              className="font-bold bg-fr-accent-one w-fit px-8 py-4 text-fr-white rounded-sm hover:bg-fr-accent-one-dark transition-colors duration-300 tracking-tight"
            >
              Contact Us Online
            </Link>
            <div>
              <Link
                href="https://www.facebook.com/p/1st-response-drainage-61575122397737/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 w-fit min-h-8 text-fr-white hover:text-fr-accent-two transition-colors duration-150"
              >
                <FaFacebookF
                  aria-hidden="true"
                  size={24}
                  className="shrink-0"
                />
                <span className="text-sm font-medium tracking-tight mt-1">
                  Follow us on Facebook
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </Link>
            </div>
          </div>
          {/* Navigation */}
          <nav
            aria-labelledby="footer-navigation-heading"
            className="grid grid-cols-1 gap-2 lg:mt-21"
          >
            <h2
              id="footer-navigation-heading"
              className="text-fr-accent-two font-bold tracking-tight"
            >
              Navigation
            </h2>

            <ul className="grid grid-cols-1 gap-2">
              {navigationLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-fr-white hover:text-fr-accent-two transition-colors duration-150 w-fit tracking-tight"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {/* Services */}
          <nav
            aria-labelledby="footer-services-heading"
            className="grid grid-cols-1 gap-2 lg:mt-21"
          >
            <h2
              id="footer-services-heading"
              className="font-bold text-fr-accent-two tracking-tight"
            >
              Drainage Services
            </h2>

            <ul className="grid grid-cols-1 gap-2">
              {serviceLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-fr-white hover:text-fr-accent-two transition-colors duration-150 w-fit tracking-tight"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {/* small print */}
        <div className="grid grid-cols-1 gap-y-4 mt-8 md:mt-12 lg:mt-16 border-t border-fr-white/15 pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:mx-auto max-w-200 w-fit">
            <p className="font-light text-sm text-fr-white">
              &#169; 1st Response Drainage. All Rights Reserved
            </p>
            <Link
              href="/website-terms-and-conditions"
              className="font-light text-sm text-fr-white hover:text-fr-accent-two transition-colors duration-150 tracking-tight"
            >
              Website Terms & Conditions
            </Link>
            <Link
              href="/privacy-policy"
              className="font-light text-sm text-fr-white hover:text-fr-accent-two transition-colors duration-150 tracking-tight"
            >
              Privacy Policy
            </Link>
            <CookieSettingsButton />
          </div>
          <a
            href="https://www.betterknownas.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="font-light text-sm text-fr-white hover:text-fr-accent-two sm:mx-auto tracking-tight transition-colors duration-150"
          >
            Website designed, built and maintained with{" "}
            <FaHeart aria-hidden="true" className="inline-block" /> by Better
            Known As
          </a>
        </div>
      </div>
    </footer>
  );
}
