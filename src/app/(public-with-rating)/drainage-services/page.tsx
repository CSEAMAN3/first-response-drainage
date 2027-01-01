import Cta from "@/components/Cta";
import Reasons from "@/components/Reasons";
import Scrollbar from "@/components/Scrollbar";
import WhatWeHelpWith from "@/components/WhatWeHelpWith";
import HomeCoverage from "@/components/HomeCoverage";
import ServicesSlider from "@/components/ServicesSlider";
import { Metadata } from "next";
import StructuredData from "@/components/StructuredData";
import { buildServicesListSchema } from "@/lib/schema/servicesListSchema";
import { buildBreadcrumbSchema } from "@/lib/schema/breadcrumbSchema";
import { services } from "@/lib/services";
import ReviewCount from "@/components/ReviewCount";
import { getGoogleReviews } from "@/lib/googleReviews";
import { serviceBenefits } from "@/lib/serviceBenefits";
import { LuPhoneCall } from "react-icons/lu";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.1stresponsedrainage.co.uk";

export const metadata: Metadata = {
  title: "Expert Drainage Services in Cambridgeshire, Norfolk & Suffolk",
  description:
    "Explore our full range of drainage services including blocked drains, CCTV surveys and repairs. Local engineers covering East Anglia 24/7.",
  alternates: { canonical: `${SITE_URL}/drainage-services` },
};

export default async function DrainageServicesPage() {
  const reviewsData = await getGoogleReviews();

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen">
      <StructuredData
        id="drainage-services-schema"
        data={buildServicesListSchema(services)}
      />
      <StructuredData
        id="breadcrumbs-drainage-services"
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Drainage Services", path: "drainage-services" },
        ])}
      />
      <section className="bg-fr-primary px-8 py-16">
        <h1 className="font-bold text-fr-white text-2xl text-balance sm:text-center max-w-[30ch] sm:max-w-[40ch] sm:mx-auto mb-2">
          Drainage Services for Homes & Businesses Across Norfolk, Suffolk &
          Cambridgeshire
        </h1>
        <ReviewCount reviewsData={reviewsData} newAltClasses={true} />
        <p className="font-light text-fr-white max-w-[80ch] text-balance sm:text-center sm:mx-auto mb-4">
          We support homeowners and businesses across East Anglia with a wide
          range of drainage services, providing honest advice, rapid assistance
          and dependable results.
        </p>
        <div className="flex flex-col gap-2 mb-8 items-start sm:items-center">
          <a
            href="tel:+447537149523"
            aria-label="Call First Response Drainage on 07537 149523"
            className=" inline-flex items-center justify-center gap-3 w-full max-w-80 min-h-14 rounded-sm px-6 py-4 bg-fr-accent-one text-fr-white text-lg font-bold tracking-tight ring-1 ring-inset ring-fr-white hover:bg-fr-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-white motion-safe:transition-colors duration-300"
          >
            <LuPhoneCall
              className="mt-1 shrink-0"
              size={16}
              aria-hidden="true"
            />
            Call 07537 149523
          </a>
          <p className="text-fr-white text-center max-w-80 text-sm w-full">
            Available 24/7 &#183; No call out fees
          </p>
        </div>
      </section>
      <Scrollbar items={serviceBenefits} className="bg-fr-primary-dark py-2" />
      <ServicesSlider
        heading="1st Response Drainage Services"
        paragraph="Explore our full range of professional drainage services, designed to resolve problems quickly and keep drainage systems working reliably."
      />
      <WhatWeHelpWith />
      <Reasons />
      <Cta
        heading="Need Drainage Help Today?"
        paragraph="Whether it's a blocked drain, CCTV survey or urgent repair, our local engineers are on standby to help across East Anglia. Fast, reliable service, whenever you need it."
        classes={true}
      />
      <HomeCoverage classes={true} />
    </main>
  );
}
