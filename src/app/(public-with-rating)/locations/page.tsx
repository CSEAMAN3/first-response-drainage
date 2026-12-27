import CoverageChecker from "@/components/CoverageChecker";
import Cta from "@/components/Cta";
import DirectoryMain from "@/components/DirectoryMain";
import Scrollbar from "@/components/Scrollbar";
import ServicesArea from "@/components/ServicesArea";
import { Metadata } from "next";
import StructuredData from "@/components/StructuredData";
import { buildBreadcrumbSchema } from "@/lib/schema/breadcrumbSchema";
import ReviewCount from "@/components/ReviewCount";
import { getGoogleReviews } from "@/lib/googleReviews";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.1stresponsedrainage.co.uk";

export const metadata: Metadata = {
  title: "Drainage Service Areas | Norfolk, Suffolk & Cambridgeshire",
  description:
    "ind drainage services near you. We cover towns and villages across Norfolk, Suffolk and Cambridgeshire with fast local response.",
  alternates: { canonical: `${SITE_URL}/locations` },
};

export default async function LocationHubPage() {
  const reviewsData = await getGoogleReviews();

  const items = [
    { label: "No callout fees", iconKey: "badge" },
    { label: "Local engineers", iconKey: "building" },
    { label: "Fast response", iconKey: "clock" },
    { label: "Domestic & commercial", iconKey: "phone" },
  ] as const;

  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData
        id="breadcrumbs-locations"
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
        ])}
      />
      {/* Hero Section */}
      <div className="px-8 py-16 bg-fr-primary">
        <h1 className="font-bold text-2xl text-fr-white text-balance max-w-[30ch] text-center mx-auto mb-2">
          Drainage Services Throughout Norfolk, Suffolk & Cambridgeshire
        </h1>
        <ReviewCount reviewsData={reviewsData} addAltClasses={true} />
        <p className="font-light text-fr-white text-balance sm:mx-auto text-center max-w-[60ch] mb-8">
          Check your postal area code below to see if we have drainage engineers
          operating local to you.
        </p>
        <CoverageChecker classes={false} />
      </div>
      <Scrollbar items={items} className="bg-fr-primary-mid py-2" />
      {/* directory section */}
      <DirectoryMain />
      {/* service availabilty section */}
      <ServicesArea />
      {/* cta section */}
      <Cta
        heading="Need Drainage Help Today?"
        paragraph="Whether it's a blocked drain, CCTV survey or urgent repair, our local engineers are on standby to help across East Anglia. Fast, reliable service, whenever you need it."
        classes={false}
      />
    </main>
  );
}
